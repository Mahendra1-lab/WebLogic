'use client';

import React, { useState, useEffect } from 'react';

interface ChatMsg {
  sender: 'user' | 'support';
  text: string;
  time: string;
}

export default function ContactSupportPage() {
  const [submitted, setSubmitted] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [sendingChat, setSendingChat] = useState(false);
  const [sendingForm, setSendingForm] = useState(false);

  // ==========================================
  // AUTO-POLL ADMIN REPLY ON PAGE LOAD
  // ==========================================
  useEffect(() => {
    if (!chatOpen) return; // Sirf tab poll karein jab chat open ho

    const poll = setInterval(async () => {
      try {
        const res = await fetch('/api/support-chat');
        if (!res.ok) return;

        const tickets = await res.json();
        if (!Array.isArray(tickets)) return;

        // Jo bhi latest replied ticket hai, uska reply dikhayein
        const latestReplied = tickets.find((t: any) => t.reply);

        if (latestReplied?.reply) {
          setMessages((prev) => {
            const alreadyHas = prev.some(
              (m) => m.sender === 'support' && m.text === latestReplied.reply,
            );
            if (alreadyHas) return prev;

            return [
              ...prev,
              {
                sender: 'support',
                text: latestReplied.reply,
                time: new Date(
                  latestReplied.updatedAt || Date.now(),
                ).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                }),
              },
            ];
          });
        }
      } catch (err) {
        console.error(err);
      }
    }, 2000);

    return () => clearInterval(poll);
  }, [chatOpen]);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const topic = formData.get('topic') as string;
    const message = formData.get('message') as string;

    setSendingForm(true);
    try {
      await fetch('/api/support-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });
      setSubmitted(true);
      form.reset();
    } catch (error) {
      console.error('Failed to send form:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setSendingForm(false);
    }
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatMessage.trim();
    if (!trimmed || sendingChat) return;

    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    // 1. User message turant dikhayein
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed, time: now },
    ]);
    setChatMessage('');
    setSendingChat(true);

    try {
      const res = await fetch('/api/support-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to send');
      }

      const ticketId = data.id;

      // Save ticket ID in localStorage for polling
      localStorage.setItem('active_support_ticket', ticketId);

      // 2. Support ka confirmation bubble dikhayein
      setMessages((prev) => [
        ...prev,
        {
          sender: 'support',
          text: `Thanks! We received your message. Ticket #${ticketId.slice(0, 6)} created.`,
          time: now,
        },
      ]);

      // 3. ADMIN REPLY KE LIYE POLLING START KAREIN (Har 2 sec)
      const pollInterval = setInterval(async () => {
        try {
          const checkRes = await fetch(`/api/support-chat/${ticketId}`);
          if (!checkRes.ok) return;

          const ticket = await checkRes.json();

          if (ticket?.reply) {
            const replyTime = new Date(
              ticket.updatedAt || Date.now(),
            ).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            });

            setMessages((prev) => {
              const alreadyHas = prev.some(
                (m) => m.sender === 'support' && m.text === ticket.reply,
              );
              if (alreadyHas) return prev;
              return [
                ...prev,
                {
                  sender: 'support',
                  text: ticket.reply,
                  time: replyTime,
                },
              ];
            });

            clearInterval(pollInterval);
          }
        } catch (pollErr) {
          console.error('Polling error:', pollErr);
        }
      }, 2000);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'support',
          text: 'Network error. Please email support@logicmines.com',
          time: now,
        },
      ]);
    } finally {
      setSendingChat(false);
    }
  };

  return (
    <div className='contact-page-root'>
      {/* HERO SECTION */}
      <section className='contact-hero'>
        <div className='hero-overlay'></div>
        <div className='hero-content'>
          <div className='hero-badge'>24/7 EXPERT SUPPORT</div>
          <h1>We&apos;re here to help.</h1>
          <p>
            Have a question about building, billing, or scaling? Our team
            responds within a few minutes.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className='contact-content'>
        <div className='container contact-grid'>
          {/* LEFT: Contact Form */}
          <div className='form-card'>
            {submitted ? (
              <div className='success-box'>
                <div className='success-icon'>✓</div>
                <h3>Message Sent Successfully!</h3>
                <p>
                  Thank you for reaching out. Our support team will get back to
                  you at your email within 15 minutes.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className='btn-dark'
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2>Send us a message</h2>
                <p className='form-sub'>
                  Fill out the form and we&apos;ll connect you with the right
                  person.
                </p>
                <form onSubmit={handleSubmit}>
                  <div className='form-row'>
                    <div className='field'>
                      <label>Full Name</label>
                      <input
                        type='text'
                        name='name'
                        placeholder='Jane Doe'
                        required
                      />
                    </div>
                    <div className='field'>
                      <label>Email</label>
                      <input
                        type='email'
                        name='email'
                        placeholder='jane@company.com'
                        required
                      />
                    </div>
                  </div>
                  <div className='field'>
                    <label>Topic</label>
                    <select name='topic' required defaultValue=''>
                      <option value='' disabled>
                        Select a topic...
                      </option>
                      <option>Technical Issue</option>
                      <option>Billing &amp; Plans</option>
                      <option>Domain &amp; Hosting</option>
                      <option>Enterprise Sales</option>
                    </select>
                  </div>
                  <div className='field'>
                    <label>Message</label>
                    <textarea
                      name='message'
                      placeholder='Tell us how we can help...'
                      rows={5}
                      required
                    ></textarea>
                  </div>
                  <button
                    type='submit'
                    className='btn-submit'
                    disabled={sendingForm}
                  >
                    {sendingForm ? 'Sending...' : 'Send Message →'}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* RIGHT: Urgent Help + Info */}
          <div className='contact-info'>
            <div className='urgent-help-card'>
              <div className='urgent-bg-overlay'></div>
              <div className='urgent-content'>
                <div className='urgent-status'>
                  <span className='pulse-dot'></span>
                  Support Online · 24/7
                </div>
                <h3>Need urgent help?</h3>
                <p>
                  Our live support team is online right now. Average response
                  time under 2 minutes.
                </p>
                <div className='urgent-actions'>
                  <button
                    className='btn-white-solid'
                    onClick={() => setChatOpen(!chatOpen)}
                  >
                    {chatOpen ? 'Close Live Chat' : 'Start Live Chat →'}
                  </button>
                  <a href='tel:+15551234567' className='btn-glass-outline'>
                    Call Us
                  </a>
                </div>

                {/* LIVE CHAT BOX */}
                {chatOpen && (
                  <div className='live-chat-box'>
                    {messages.length > 0 && (
                      <div className='chat-messages'>
                        {messages.map((m, idx) => (
                          <div
                            key={idx}
                            className={`chat-bubble ${
                              m.sender === 'user' ? 'user' : 'support'
                            }`}
                          >
                            <span>{m.text}</span>
                            <small>{m.time}</small>
                          </div>
                        ))}
                      </div>
                    )}

                    <form onSubmit={handleSendChat} className='chat-input-row'>
                      <textarea
                        placeholder='Type your message here...'
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        rows={2}
                        required
                      />
                      <button
                        type='submit'
                        className='chat-send-btn'
                        disabled={sendingChat}
                      >
                        {sendingChat ? 'Sending...' : 'Send Message'}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>

            <div className='info-list'>
              <div className='info-item'>
                <div className='icon icon-orange'>✉️</div>
                <div className='info-text'>
                  <h4>Email Us</h4>
                  <p>
                    <a href='mailto:support@logicmines.com'>
                      support@logicmines.com
                    </a>
                  </p>
                </div>
                <span className='arrow-link'>↗</span>
              </div>

              <div className='info-item'>
                <div className='icon icon-green'>📞</div>
                <div className='info-text'>
                  <h4>Call Us</h4>
                  <p>
                    <a href='tel:+15551234567'>+1 (555) 123-4567</a>
                  </p>
                </div>
                <span className='arrow-link'>↗</span>
              </div>

              <div className='info-item'>
                <div className='icon icon-yellow'>💬</div>
                <div className='info-text'>
                  <h4>Help Center</h4>
                  <p>Browse guides &amp; tutorials</p>
                </div>
                <span className='arrow-link'>↗</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSS */}
      <style jsx global>{`
        .contact-page-root {
          font-family:
            'Manrope',
            -apple-system,
            sans-serif;
          background: #fafafa;
          min-height: 100vh;
          color: #0a0a0a;
        }

        .contact-page-root .contact-hero {
          position: relative;
          background-color: #0a0a0a;
          background-image: url('https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2000&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          color: #fff;
          padding: 10rem 2rem 8rem;
          text-align: center;
          overflow: hidden;
        }

        .contact-page-root .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.55) 0%,
            rgba(0, 0, 0, 0.82) 100%
          );
          z-index: 1;
        }

        .contact-page-root .hero-content {
          position: relative;
          z-index: 2;
          max-width: 700px;
          margin: 0 auto;
        }

        .contact-page-root .container {
          max-width: 1200px;
          margin: 0 auto;
          padding-inline: 2rem;
        }

        .contact-page-root .hero-badge {
          display: inline-block;
          padding: 0.45rem 1.1rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          margin-bottom: 1.5rem;
          color: #ffc800;
          backdrop-filter: blur(6px);
        }

        .contact-page-root .contact-hero h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -0.03em;
          color: #fff;
        }

        .contact-page-root .contact-hero p {
          color: rgba(255, 255, 255, 0.78);
          font-size: 1.15rem;
          max-width: 500px;
          margin: 0 auto;
        }

        .contact-page-root .contact-content {
          padding: 4rem 0 7rem;
          margin-top: -3rem;
          position: relative;
          z-index: 3;
        }

        .contact-page-root .contact-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 2.5rem;
          align-items: start;
        }

        .contact-page-root .form-card {
          background: #fff;
          border: 1px solid #e5e5e5;
          border-radius: 20px;
          padding: 3rem;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);
        }

        .contact-page-root .form-card h2 {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }

        .contact-page-root .form-sub {
          color: #666;
          margin-bottom: 2rem;
          font-size: 0.95rem;
        }

        .contact-page-root .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.2rem;
        }

        .contact-page-root .field {
          margin-bottom: 1.2rem;
        }

        .contact-page-root .field label {
          display: block;
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 0.5rem;
        }

        .contact-page-root .field input,
        .contact-page-root .field select,
        .contact-page-root .field textarea {
          width: 100%;
          padding: 0.9rem 1rem;
          border: 1px solid #e0e0e0;
          border-radius: 10px;
          font-family: inherit;
          font-size: 0.95rem;
          background: #fcfcfc;
        }

        .contact-page-root .field input:focus,
        .contact-page-root .field select:focus,
        .contact-page-root .field textarea:focus {
          outline: none;
          border-color: #ff5a00;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(255, 90, 0, 0.12);
        }

        .contact-page-root .btn-submit {
          width: 100%;
          padding: 1rem;
          background: #000;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          transition:
            background 0.2s,
            transform 0.2s;
        }

        .contact-page-root .btn-submit:hover {
          background: #ff5a00;
          transform: translateY(-2px);
        }

        .contact-page-root .btn-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .contact-page-root .success-box {
          text-align: center;
          padding: 2.5rem 1rem;
        }

        .contact-page-root .success-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(0, 200, 83, 0.12);
          color: #00c853;
          font-size: 1.8rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.2rem;
        }

        .contact-page-root .success-box h3 {
          font-size: 1.8rem;
          margin-bottom: 0.7rem;
        }

        .contact-page-root .success-box p {
          color: #666;
          margin-bottom: 2rem;
          max-width: 40ch;
          margin-inline: auto;
        }

        .contact-page-root .btn-dark {
          padding: 0.9rem 1.8rem;
          background: #000;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-weight: 700;
          cursor: pointer;
        }

        .contact-page-root .contact-info {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-page-root .urgent-help-card {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          color: #fff;
          background-color: #0a0a0a;
          background-image: url('https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          box-shadow: 0 24px 50px -12px rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .contact-page-root .urgent-bg-overlay {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(
              circle at 90% 10%,
              rgba(255, 90, 0, 0.28),
              transparent 50%
            ),
            linear-gradient(
              135deg,
              rgba(8, 8, 8, 0.92) 0%,
              rgba(15, 15, 15, 0.78) 100%
            );
          z-index: 1;
        }

        .contact-page-root .urgent-content {
          position: relative;
          z-index: 2;
          padding: 2.5rem;
        }

        .contact-page-root .urgent-status {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.35rem 0.85rem;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #d4d4d4;
          margin-bottom: 1.25rem;
          backdrop-filter: blur(8px);
        }

        .contact-page-root .pulse-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #00c853;
          box-shadow: 0 0 0 0 rgba(0, 200, 83, 0.7);
          animation: pulseGreen 2s infinite;
        }

        @keyframes pulseGreen {
          0% {
            box-shadow: 0 0 0 0 rgba(0, 200, 83, 0.7);
          }
          70% {
            box-shadow: 0 0 0 8px rgba(0, 200, 83, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(0, 200, 83, 0);
          }
        }

        .contact-page-root .urgent-help-card h3 {
          font-size: 1.65rem;
          font-weight: 800;
          margin-bottom: 0.6rem;
          color: #fff;
        }

        .contact-page-root .urgent-help-card p {
          color: rgba(255, 255, 255, 0.72);
          font-size: 0.95rem;
          line-height: 1.55;
          margin-bottom: 1.75rem;
          max-width: 36ch;
        }

        .contact-page-root .urgent-actions {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          flex-wrap: wrap;
        }

        .contact-page-root .btn-white-solid {
          background: #fff;
          color: #000;
          padding: 0.9rem 1.6rem;
          border-radius: 10px;
          font-weight: 800;
          font-size: 0.92rem;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .contact-page-root .btn-white-solid:hover {
          background: #ff5a00;
          color: #fff;
          transform: translateY(-2px);
        }

        .contact-page-root .btn-glass-outline {
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          padding: 0.9rem 1.4rem;
          border-radius: 10px;
          font-weight: 700;
          font-size: 0.92rem;
          text-decoration: none;
          border: 1px solid rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(8px);
          transition: all 0.2s ease;
        }

        .contact-page-root .btn-glass-outline:hover {
          background: rgba(255, 255, 255, 0.18);
          border-color: #fff;
        }

        .contact-page-root .live-chat-box {
          margin-top: 1.25rem;
          background: rgba(0, 0, 0, 0.65);
          backdrop-filter: blur(12px);
          padding: 1rem;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .contact-page-root .chat-messages {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          max-height: 150px;
          overflow-y: auto;
        }

        .contact-page-root .chat-bubble {
          padding: 0.6rem 0.85rem;
          border-radius: 10px;
          font-size: 0.82rem;
          line-height: 1.4;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 0.5rem;
        }

        .contact-page-root .chat-bubble.user {
          background: #ff5a00;
          color: #fff;
          align-self: flex-end;
        }

        .contact-page-root .chat-bubble.support {
          background: rgba(255, 255, 255, 0.12);
          color: #eee;
          align-self: flex-start;
        }

        .contact-page-root .chat-bubble small {
          font-size: 0.65rem;
          opacity: 0.75;
          white-space: nowrap;
        }

        .contact-page-root .chat-input-row {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .contact-page-root .live-chat-box textarea {
          width: 100%;
          padding: 0.85rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: #111;
          color: #fff;
          font-family: inherit;
          font-size: 0.9rem;
          resize: vertical;
        }

        .contact-page-root .chat-send-btn {
          background: #ff5a00;
          color: #fff;
          border: none;
          padding: 0.75rem 1.2rem;
          border-radius: 8px;
          font-weight: 700;
          cursor: pointer;
        }

        .contact-page-root .chat-send-btn:hover {
          background: #e04f00;
        }

        .contact-page-root .chat-send-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .contact-page-root .info-list {
          background: #fff;
          border: 1px solid #e5e5e5;
          border-radius: 24px;
          padding: 0.5rem 1.5rem;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.04);
        }

        .contact-page-root .info-item {
          display: flex;
          align-items: center;
          gap: 1.1rem;
          padding: 1.35rem 0.5rem;
          border-bottom: 1px solid #f0f0f0;
          transition: transform 0.2s ease;
        }

        .contact-page-root .info-item:hover {
          transform: translateX(4px);
        }

        .contact-page-root .info-item:last-child {
          border-bottom: none;
        }

        .contact-page-root .info-item .icon {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          flex-shrink: 0;
        }

        .contact-page-root .icon-orange {
          background: rgba(255, 90, 0, 0.1);
        }

        .contact-page-root .icon-green {
          background: rgba(0, 200, 83, 0.1);
        }

        .contact-page-root .icon-yellow {
          background: rgba(255, 200, 0, 0.18);
        }

        .contact-page-root .info-text {
          flex: 1;
        }

        .contact-page-root .info-item h4 {
          font-size: 0.98rem;
          font-weight: 800;
          margin-bottom: 0.15rem;
        }

        .contact-page-root .info-item p {
          font-size: 0.88rem;
          color: #666;
          margin: 0;
        }

        .contact-page-root .info-item a {
          color: #444;
          text-decoration: none;
        }

        .contact-page-root .info-item a:hover {
          color: #ff5a00;
        }

        .contact-page-root .arrow-link {
          font-size: 1rem;
          color: #999;
          font-weight: 700;
        }

        @media (max-width: 900px) {
          .contact-page-root .contact-grid {
            grid-template-columns: 1fr;
          }
          .contact-page-root .form-row {
            grid-template-columns: 1fr;
          }
          .contact-page-root .form-card {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  );
}
