import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET(req) {
  try {
    const requests = await prisma.propertyRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ requests });
  } catch (error) {
    console.error('Failed fetching requests:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();

    const {
      transactionType,
      category,
      targetZone,
      budgetMax,
      budgetMin,
      bedrooms,
      timeline,
      additionalNotes,
      guestName,
      guestPhone,
      guestEmail,
    } = body;

    if (!transactionType || !category || !targetZone || !budgetMax) {
      return NextResponse.json(
        { error: 'Missing required request parameters' },
        { status: 400 }
      );
    }

    const created = await prisma.propertyRequest.create({
      data: {
        userId: session?.user?.id || null,
        transactionType,
        category,
        targetZone,
        budgetMax: Number(budgetMax),
        budgetMin: budgetMin ? Number(budgetMin) : null,
        bedrooms: bedrooms ? Number(bedrooms) : null,
        timeline: timeline || 'IMMEDIATE',
        additionalNotes: additionalNotes || null,
        guestName: guestName || null,
        guestPhone: guestPhone || null,
        guestEmail: guestEmail || null,
        status: 'OPEN',
      },
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error('Failed creating request:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
