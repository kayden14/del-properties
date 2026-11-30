import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { generateReference } from '@/lib/utils';

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const ref = searchParams.get('ref');

    if (ref) {
      const escrow = await prisma.escrowTransaction.findUnique({
        where: { reference: ref },
        include: {
          milestones: {
            orderBy: { sortOrder: 'asc' },
          },
          buyer: {
            select: { firstName: true, lastName: true, email: true },
          },
          seller: {
            select: { firstName: true, lastName: true, email: true },
          },
          property: true,
        },
      });

      if (!escrow) {
        return NextResponse.json({ error: 'Escrow deal not found' }, { status: 404 });
      }

      return NextResponse.json({ escrow });
    }

    // List all
    const escrows = await prisma.escrowTransaction.findMany({
      include: {
        milestones: true,
        buyer: { select: { firstName: true, lastName: true, email: true } },
        seller: { select: { firstName: true, lastName: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ escrows });
  } catch (error) {
    console.error('Failed fetching escrows:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();

    const { type, totalAmount, sellerEmail, propertyId, paymentGateway } = body;

    if (!totalAmount || !type) {
      return NextResponse.json({ error: 'Amount and type are required' }, { status: 400 });
    }

    // Default buyer/seller for dev if unauthenticated
    let buyerId = session?.user?.id;
    if (!buyerId) {
      const defaultBuyer = await prisma.user.findFirst({ where: { role: 'USER' } });
      buyerId = defaultBuyer?.id;
    }

    let seller = sellerEmail
      ? await prisma.user.findUnique({ where: { email: sellerEmail } })
      : null;

    if (!seller) {
      seller = await prisma.user.findFirst({ where: { role: 'OWNER' } });
    }

    if (!buyerId || !seller) {
      return NextResponse.json({ error: 'Parties could not be resolved' }, { status: 400 });
    }

    const reference = generateReference(type.substring(0, 3));
    const feePercentage = type === 'RENTAL' ? 5 : 6;
    const platformFee = Math.round(Number(totalAmount) * (feePercentage / 100));

    // Create escrow transaction
    const escrow = await prisma.escrowTransaction.create({
      data: {
        reference,
        type,
        status: 'INITIATED',
        buyerId,
        sellerId: seller.id,
        propertyId: propertyId || null,
        totalAmount: Number(totalAmount),
        platformFee,
        feePercentage,
        paymentGateway: paymentGateway || 'PAYSTACK',
      },
    });

    // Create standard milestones depending on deal type
    if (type === 'RENTAL') {
      await prisma.escrowMilestone.createMany({
        data: [
          {
            escrowId: escrow.id,
            title: 'Physical Key Handover & Walkthrough',
            description: 'Tenant physically receives keys and inspects apartment condition.',
            amount: Number(totalAmount),
            sortOrder: 1,
            status: 'PENDING',
          },
        ],
      });
    } else if (type === 'LAND_PURCHASE') {
      const half = Number(totalAmount) / 2;
      await prisma.escrowMilestone.createMany({
        data: [
          {
            escrowId: escrow.id,
            title: 'Tranche 1: Independent Survey & Beacon Confirmation',
            description: 'Surveyor confirms coordinates and boundary lines match survey plan.',
            amount: half,
            sortOrder: 1,
            status: 'PENDING',
          },
          {
            escrowId: escrow.id,
            title: 'Tranche 2: Deed of Assignment Execution & Handover',
            description: 'Original legal ownership deed signed and surrendered to buyer.',
            amount: half,
            sortOrder: 2,
            status: 'PENDING',
          },
        ],
      });
    } else if (type === 'CONSTRUCTION') {
      const t1 = Number(totalAmount) * 0.25;
      const t2 = Number(totalAmount) * 0.35;
      const t3 = Number(totalAmount) * 0.20;
      const t4 = Number(totalAmount) * 0.20;
      await prisma.escrowMilestone.createMany({
        data: [
          {
            escrowId: escrow.id,
            title: 'Stage 1: Foundation & German Floor Casting',
            amount: t1,
            sortOrder: 1,
            status: 'PENDING',
          },
          {
            escrowId: escrow.id,
            title: 'Stage 2: Superstructure & Lintel Beam Casting',
            amount: t2,
            sortOrder: 2,
            status: 'PENDING',
          },
          {
            escrowId: escrow.id,
            title: 'Stage 3: Roofing & Timber Trusses',
            amount: t3,
            sortOrder: 3,
            status: 'PENDING',
          },
          {
            escrowId: escrow.id,
            title: 'Stage 4: MEP, Plastering & Finishes',
            amount: t4,
            sortOrder: 4,
            status: 'PENDING',
          },
        ],
      });
    }

    const completeEscrow = await prisma.escrowTransaction.findUnique({
      where: { id: escrow.id },
      include: { milestones: true },
    });

    return NextResponse.json({ escrow: completeEscrow }, { status: 201 });
  } catch (error) {
    console.error('Failed initiating escrow:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
