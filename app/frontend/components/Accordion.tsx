'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const faqs = [
  {
    q: 'How to build a website',
    a: 'Start by choosing a template or using our AI Website Builder. Customize your layout, add your content, and publish with one click.',
  },
  {
    q: 'Frequently asked questions',
    a: 'Browse our help center for answers on billing, domains, templates, and more.',
  },
  {
    q: '24/7 Expert Support',
    a: 'Our support team is available around the clock via chat and email.',
  },
  {
    q: 'Can I upgrade or cancel anytime?',
    a: 'Yes! You can upgrade, downgrade, or cancel your plan at any time.',
  },
  {
    q: 'Do you offer custom enterprise solutions?',
    a: 'Absolutely. We provide tailored enterprise solutions including dedicated support.',
  },
];

export default function Accordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className='accordion-section'>
      <div className='container'>
        <div className='accordion-layout'>
          <div className='accordion-left'>
            <div className='accordion-badge'>Support &amp; FAQ</div>
            <h2>Questions? We've got answers.</h2>
            <p>
              Everything you need to know about building, launching, and scaling
              with LogicMines.
            </p>
            <div className='accordion-support-card'>
              <div className='sc-title'>Still have questions?</div>
              <div className='sc-desc'>
                Our team is available round the clock to help you.
              </div>
              {/* YAHAN LINK LAGAYEIN */}
              <Link href='/frontend/contact' className='sc-btn'>
                Talk to Support →
              </Link>
            </div>
          </div>
          <div className='accordion-right'>
            {faqs.map((f, i) => (
              <div
                key={i}
                className={`accordion-item ${open === i ? 'active' : ''}`}
              >
                <button
                  className='accordion-header'
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <div className='accordion-header-left'>
                    <div className='accordion-num'>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className='accordion-title'>{f.q}</div>
                  </div>
                  <div className='accordion-icon'>
                    <svg
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                    >
                      <path d='M12 5v14M5 12h14' />
                    </svg>
                  </div>
                </button>
                <div
                  className='accordion-body'
                  style={{ maxHeight: open === i ? '500px' : '0px' }}
                >
                  <div className='accordion-content'>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
