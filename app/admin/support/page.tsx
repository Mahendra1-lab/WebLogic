'use client';

import React, { useEffect, useState } from 'react';

interface Ticket {
  id: string;
  name?: string | null;
  email?: string | null;
  topic?: string | null;
  message: string;
  reply?: string | null;
  status: string;
  createdAt: string;
}

export default function AdminSupportInbox() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(true);

  const fetchTickets = async () => {
    try {
      const res = await fetch('/api/support-chat');
      const data = await res.json();
      if (Array.isArray(data)) setTickets(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
    const interval = setInterval(fetchTickets, 3000);
    return () => clearInterval(interval);
  }, []);

  const sendReply = async (id: string) => {
    const text = replyText[id];
    if (!text?.trim()) return;

    await fetch('/api/support-chat/reply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, reply: text }),
    });

    setReplyText((prev) => ({ ...prev, [id]: '' }));
    fetchTickets();
  };

  // DELETE TICKET FUNCTION
  const deleteTicket = async (id: string) => {
    const confirmDelete = window.confirm(
      'Kya aap sach me yeh ticket delete karna chahte hain?',
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/support-chat/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        // UI se turant hata dein
        setTickets((prev) => prev.filter((t) => t.id !== id));
      } else {
        alert('Failed to delete ticket.');
      }
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Network error while deleting.');
    }
  };

  return (
    <div
      style={{
        padding: '2.5rem',
        fontFamily: 'Manrope, sans-serif',
        maxWidth: '960px',
        margin: '0 auto',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
        }}
      >
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Support Inbox</h1>
        <button
          onClick={fetchTickets}
          style={{
            background: '#000',
            color: '#fff',
            border: 'none',
            padding: '0.7rem 1.2rem',
            borderRadius: 8,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : tickets.length === 0 ? (
        <p style={{ color: '#666' }}>No tickets yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {tickets.map((t) => (
            <div
              key={t.id}
              style={{
                border: '1px solid #e5e5e5',
                borderRadius: 14,
                padding: '1.5rem',
                background: '#fff',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '.5rem',
                }}
              >
                <strong>
                  #{t.id.slice(0, 6)} — {t.name || 'Anonymous'} (
                  {t.email || 'No Email'})
                </strong>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '.5rem',
                  }}
                >
                  <span
                    style={{
                      padding: '.2rem .6rem',
                      borderRadius: 999,
                      fontSize: '.72rem',
                      fontWeight: 800,
                      background:
                        t.status === 'REPLIED' ? '#dcfce7' : '#fef3c7',
                    }}
                  >
                    {t.status}
                  </span>

                  {/* DELETE BUTTON */}
                  <button
                    onClick={() => deleteTicket(t.id)}
                    title='Delete Ticket'
                    style={{
                      background: '#fee2e2',
                      color: '#b91c1c',
                      border: 'none',
                      padding: '.3rem .65rem',
                      borderRadius: 8,
                      fontSize: '.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div
                style={{
                  fontSize: '.85rem',
                  color: '#666',
                  marginBottom: '.8rem',
                }}
              >
                Topic: {t.topic || 'General'} ·{' '}
                {new Date(t.createdAt).toLocaleString()}
              </div>

              <div
                style={{
                  background: '#f7f7f7',
                  padding: '1rem',
                  borderRadius: 10,
                  marginBottom: '1rem',
                }}
              >
                {t.message}
              </div>

              {t.reply ? (
                <div
                  style={{
                    background: '#ecfdf5',
                    border: '1px solid #bbf7d0',
                    padding: '0.9rem 1rem',
                    borderRadius: 10,
                    color: '#065f46',
                  }}
                >
                  <strong>Your Reply:</strong> {t.reply}
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '.5rem' }}>
                  <input
                    type='text'
                    placeholder='Type reply...'
                    value={replyText[t.id] || ''}
                    onChange={(e) =>
                      setReplyText({ ...replyText, [t.id]: e.target.value })
                    }
                    style={{
                      flex: 1,
                      padding: '0.8rem',
                      border: '1px solid #ccc',
                      borderRadius: 8,
                    }}
                  />
                  <button
                    onClick={() => sendReply(t.id)}
                    style={{
                      background: '#000',
                      color: '#fff',
                      border: 'none',
                      padding: '0.8rem 1.4rem',
                      borderRadius: 8,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Reply
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
