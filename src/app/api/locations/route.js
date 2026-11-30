import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const cities = await prisma.city.findMany({
      include: {
        state: true,
        districts: {
          orderBy: { name: 'asc' },
        },
      },
      orderBy: { name: 'asc' },
    });

    return NextResponse.json({ cities });
  } catch (error) {
    console.error('Failed to get locations:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
