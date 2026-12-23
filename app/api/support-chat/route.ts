import { NextResponse } from 'next/server';
import { addTicket, getTickets } from '@/lib/supportStore';

export async function GET() {
  return NextResponse.json(getTickets());
}

export async function POST(req: Request) {
  try {
    const { message, email, name, topic } = await req.json();
    const ticket = addTicket({
      message,
      email: email || null,
      name: name || null,
      topic: topic || null,
    });

    return NextResponse.json({
      success: true,
      id: ticket.id,
      reply: `Thanks! We received your message. Ticket #${ticket.id} created.`,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to send' },
      { status: 500 },
    );
  }
}
