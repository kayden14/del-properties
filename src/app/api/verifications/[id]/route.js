import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function PUT(req, { params }) {
  try {
    const { id } = params;
    const body = await req.json();
    const { status, documentReviewNotes, inspectionReport } = body;

    const verification = await prisma.verification.update({
      where: { id },
      data: {
        status,
        documentReviewNotes: documentReviewNotes || undefined,
        verifiedAt: status === 'VERIFIED' ? new Date() : null,
      },
      include: { property: true },
    });

    // If verified, update the property status and verification badge
    if (status === 'VERIFIED') {
      await prisma.property.update({
        where: { id: verification.propertyId },
        data: {
          isVerified: true,
          verifiedAt: new Date(),
          status: 'ACTIVE',
        },
      });
    }

    return NextResponse.json(verification);
  } catch (error) {
    console.error('Failed updating verification:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
