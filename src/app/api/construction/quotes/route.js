import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET() {
  try {
    const quotes = await prisma.constructionQuote.findMany({
      include: {
        user: {
          select: { firstName: true, lastName: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ quotes });
  } catch (error) {
    console.error('Failed fetching construction quotes:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();

    const {
      projectType,
      landSize,
      location,
      budget,
      timeline,
      description,
      estimatedCost,
      guestName,
      guestPhone,
      guestEmail,
    } = body;

    const quote = await prisma.constructionQuote.create({
      data: {
        userId: session?.user?.id || null,
        projectType,
        landSize,
        location,
        budget: budget ? Number(budget) : null,
        timeline,
        description,
        estimatedCost: estimatedCost ? Number(estimatedCost) : null,
        guestName,
        guestPhone,
        guestEmail,
        status: 'PENDING',
      },
    });

    return NextResponse.json(quote, { status: 201 });
  } catch (error) {
    console.error('Failed creating construction quote:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
