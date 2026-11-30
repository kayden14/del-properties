import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function PUT(req, { params }) {
  try {
    const { id } = params;
    const body = await req.json();
    const { action, milestoneId, disputeReason } = body;

    if (action === 'RELEASE_MILESTONE' && milestoneId) {
      // Mark milestone released
      await prisma.escrowMilestone.update({
        where: { id: milestoneId },
        data: {
          status: 'RELEASED',
          releasedAt: new Date(),
          approvedAt: new Date(),
        },
      });

      // Check if all milestones released
      const allMilestones = await prisma.escrowMilestone.findMany({
        where: { escrowId: id },
      });

      const allReleased = allMilestones.every((m) => m.status === 'RELEASED');
      if (allReleased) {
        await prisma.escrowTransaction.update({
          where: { id },
          data: { status: 'RELEASED' },
        });
      } else {
        await prisma.escrowTransaction.update({
          where: { id },
          data: { status: 'IN_PROGRESS' },
        });
      }

      return NextResponse.json({ success: true, message: 'Milestone funds released' });
    }

    if (action === 'RAISE_DISPUTE') {
      await prisma.escrowTransaction.update({
        where: { id },
        data: {
          status: 'DISPUTED',
          disputeReason: disputeReason || 'Inspection dissatisfaction',
          disputeStatus: 'OPEN',
        },
      });
      return NextResponse.json({ success: true, message: 'Dispute recorded for mediation' });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Failed updating escrow:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
