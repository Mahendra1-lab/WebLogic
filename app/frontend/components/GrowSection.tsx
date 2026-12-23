'use client';

import React, { useState } from 'react';

const tabsData = [
  {
    id: 'services',
    label: 'Web Development',
    cards: [
      {
        img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop',
        title: 'Website Development',
        desc: 'Modern, responsive websites designed to grow your business online.',
      },
      {
        img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
        title: 'Responsive Web Design',
        desc: 'Seamless experiences across desktop, tablet, and mobile.',
      },
      {
        img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
        title: 'Admin Dashboard',
        desc: 'Powerful control panels to manage your entire business.',
      },
    ],
  },
  {
    id: 'online-store',
    label: 'Mobile App Development',
    cards: [
      {
        img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop',
        title: 'Mobile App UI/UX',
        desc: 'Beautiful, intuitive app designs for seamless user experiences.',
      },
      {
        img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1200&auto=format&fit=crop',
        title: 'Custom Mobile Apps',
        desc: 'Smart, feature-rich iOS and Android apps tailored to your business.',
      },
      {
        img: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=1200&auto=format&fit=crop',
        title: 'Mobile Dashboards',
        desc: 'Interactive analytics apps for smarter insights and data tracking.',
      },
    ],
  },
  // Add remaining tabs similarly from HTML...
];

export default function GrowSection() {
  const [active, setActive] = useState('services');

  return (
    <section className='grow'>
      <div className='grow-header reveal'>
        <div className='grow-eyebrow'>Our Expertise</div>
        <h2>
          Solutions that <span>grow</span> your business
        </h2>
        <p>
          From websites to AI automation — every service you need, delivered by
          experts.
        </p>
      </div>
      <div className='container'>
        <div className='tabs reveal'>
          {tabsData.map((t) => (
            <button
              key={t.id}
              className={`tab ${active === t.id ? 'active' : ''}`}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tabsData.map((t) => (
        <div
          key={t.id}
          className={`tab-content ${active === t.id ? 'active' : ''}`}
        >
          <div className='cards-grid'>
            {t.cards.map((c) => (
              <div className='grow-card' key={c.title}>
                <img src={c.img} className='grow-card-img' alt={c.title} />
                <div className='card-arrow'>→</div>
                <div className='grow-card-content'>
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
