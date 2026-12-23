import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// 1. GET: User ke chat polling ke liye single ticket fetch karega
export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    const ticket = await prisma.supportMessage.findUnique({
      where: { id: params.id },
    });

    if (!ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }

    return NextResponse.json(ticket);
  } catch (error) {
    console.error('Ticket GET error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch ticket' },
      { status: 500 },
    );
  }
}

// 2. DELETE: Admin panel se ticket delete karne ke liye
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    await prisma.supportMessage.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete ticket' },
      { status: 500 },
    );
  }
}
