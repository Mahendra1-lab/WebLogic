export interface SupportTicket {
  id: string;
  name?: string | null;
  email?: string | null;
  topic?: string | null;
  message: string;
  reply?: string | null;
  status: string;
  createdAt: string;
}

const globalForSupport = globalThis as unknown as {
  supportTickets: SupportTicket[];
};

export const supportStore =
  globalForSupport.supportTickets || (globalForSupport.supportTickets = []);

export function addTicket(
  ticket: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>,
) {
  const newTicket: SupportTicket = {
    ...ticket,
    id: Math.random().toString(36).substring(2, 8).toUpperCase(),
    status: 'OPEN',
    createdAt: new Date().toISOString(),
  };
  supportStore.unshift(newTicket);
  return newTicket;
}

export function getTickets() {
  return supportStore;
}

export function replyTicket(id: string, reply: string) {
  const ticket = supportStore.find((t) => t.id === id);
  if (ticket) {
    ticket.reply = reply;
    ticket.status = 'REPLIED';
    return ticket;
  }
  return null;
}
