import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    const { reply, status } = await req.json();

    const updated = await prisma.supportMessage.update({
      where: { id: params.id },
      data: {
        reply,
        status: status || 'REPLIED',
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update ticket' },
      { status: 500 },
    );
  }
}
