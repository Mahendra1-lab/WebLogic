import { NextResponse } from 'next/server';
import { replyTicket } from '@/lib/supportStore';

export async function POST(req: Request) {
  try {
    const { id, reply } = await req.json();
    const updated = replyTicket(id, reply);

    if (!updated) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, ticket: updated });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to reply' }, { status: 500 });
  }
}
