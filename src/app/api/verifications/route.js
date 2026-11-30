import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const verifications = await prisma.verification.findMany({
      include: {
        property: true,
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
        inspections: {
          include: {
            inspector: { select: { firstName: true, lastName: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ verifications });
  } catch (error) {
    console.error('Failed fetching verifications:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
