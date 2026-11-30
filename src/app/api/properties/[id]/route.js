import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function PUT(req, { params }) {
  try {
    const { id } = params;
    const body = await req.json();

    const updated = await prisma.property.update({
      where: { id },
      data: {
        ...(body.status && { status: body.status }),
        ...(body.isFeatured !== undefined && { isFeatured: body.isFeatured }),
        ...(body.price && { price: Number(body.price) }),
        ...(body.title && { title: body.title }),
        ...(body.isVerified !== undefined && {
          isVerified: body.isVerified,
          verifiedAt: body.isVerified ? new Date() : null,
        }),
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Failed updating property:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = params;
    await prisma.property.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed deleting property:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
