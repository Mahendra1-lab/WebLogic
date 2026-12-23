'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(1);
  const autoRef = useRef<any>(null);

  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll('.hero-slider-track .card'),
    ) as HTMLElement[];
    if (!cards.length) return;

    function update() {
      cards.forEach((card, i) => {
        card.classList.remove(
          'active',
          'prev',
          'next',
          'hidden-left',
          'hidden-right',
        );
        let diff = i - indexRef.current;
        if (diff < -2) diff += cards.length;
        if (diff > 2) diff -= cards.length;
        if (diff === 0) card.classList.add('active');
        else if (diff === -1) card.classList.add('prev');
        else if (diff === 1) card.classList.add('next');
        else if (diff === -2) card.classList.add('hidden-left');
        else if (diff === 2) card.classList.add('hidden-right');
      });
    }

    function startAuto() {
      clearInterval(autoRef.current);
      autoRef.current = setInterval(() => {
        indexRef.current = (indexRef.current + 1) % cards.length;
        update();
      }, 4000);
    }

    update();
    startAuto();

    return () => clearInterval(autoRef.current);
  }, []);

  return (
    <section className='hero-section'>
      <video
        ref={videoRef}
        className='hero-video'
        autoPlay
        loop
        muted
        playsInline
        preload='auto'
        poster='https://images.unsplash.com/photo-1508610048659-a06b669e3321?q=80&w=2070&auto=format&fit=crop'
      >
        <source src='/hero.mp4' type='video/mp4' />
      </video>

      <div className='hero-content'>
        <div className='eyebrow reveal'>Perfectly Logical</div>
        <h1 className='reveal delay-1'>
          Build a website
          <br />
          that makes it real
        </h1>
        <p className='hero-sub reveal delay-2'>
          Start for free. No credit card required. Grow your business with the
          most logical tools available.
        </p>
        <div className='hero-ctas reveal delay-3'>
          <Link href='/sign-up' className='btn btn-accent'>
            Start for free
          </Link>
          <a
            href='#'
            className='btn btn-outline'
            style={{ borderColor: '#fff', color: '#fff' }}
          >
            Watch demo
          </a>
        </div>
      </div>

      <div className='hero-slider reveal delay-4'>
        <div className='hero-slider-track' id='carousel' ref={carouselRef}>
          <div className='card prev'>
            <img src='https://www.logicmines.in/wp-content/uploads/2023/03/logic-screen.png' />
          </div>
          <div className='card active'>
            <img src='https://www.logicmines.in/wp-content/uploads/2023/03/home-page.png' />
          </div>
          <div className='card hidden-left'>
            <img src='https://www.logicmines.in/wp-content/uploads/2021/04/bzctrl_02.png' />
          </div>
          <div className='card next'>
            <img src='https://www.logicmines.in/wp-content/uploads/2021/04/bzctrl_03.png' />
          </div>
          <div className='card hidden-right'>
            <img src='https://www.logicmines.in/wp-content/uploads/2021/04/acepnp_02.png' />
          </div>
        </div>
      </div>
    </section>
  );
}
