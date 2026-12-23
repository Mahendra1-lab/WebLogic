'use client';

import React, { useEffect, useRef, useState } from 'react';

const sectors = [
  {
    name: 'E-commerce',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M8 12h4l4 22h22l4-14H16' />
        <circle cx='20' cy='40' r='2.5' />
        <circle cx='34' cy='40' r='2.5' />
        <path d='M20 20h18' />
      </svg>
    ),
  },
  {
    name: 'Transport',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <rect x='6' y='14' width='24' height='18' rx='3' />
        <path d='M30 20h8l4 6v6h-12V20z' />
        <circle cx='14' cy='34' r='3' />
        <circle cx='34' cy='34' r='3' />
        <path d='M10 20h12' />
      </svg>
    ),
  },
  {
    name: 'Tourism',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M24 44s12-10.5 12-22a12 12 0 10-24 0c0 11.5 12 22 12 22z' />
        <circle cx='24' cy='22' r='4' />
      </svg>
    ),
  },
  {
    name: 'Healthcare',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M24 40s-14-8-14-20a8 8 0 0114-5 8 8 0 0114 5c0 12-14 20-14 20z' />
        <path d='M24 18v10M19 23h10' />
      </svg>
    ),
  },
  {
    name: 'Retail',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M10 18h28l-2 22H12L10 18z' />
        <path d='M18 18a6 6 0 0112 0' />
        <circle cx='24' cy='30' r='3' />
      </svg>
    ),
  },
  {
    name: 'Real Estate',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M8 24L24 10l16 14' />
        <path d='M12 24v14h24V24' />
        <rect x='20' y='28' width='8' height='10' />
      </svg>
    ),
  },
  {
    name: 'Metaverse',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <circle cx='24' cy='20' r='10' />
        <path d='M14 20h20M24 10v20' />
        <path d='M18 34c2 3 4 4 6 4s4-1 6-4' />
      </svg>
    ),
  },
  {
    name: 'Oil & Gas',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M10 40h28' />
        <path d='M18 40V24l6-10 6 10v16' />
        <path d='M18 30h12' />
      </svg>
    ),
  },
  {
    name: 'Banking',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M8 18L24 8l16 10' />
        <path d='M12 18v16M20 18v16M28 18v16M36 18v16' />
        <path d='M8 38h32' />
      </svg>
    ),
  },
  {
    name: 'Manufacturing',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <circle cx='20' cy='28' r='7' />
        <circle cx='34' cy='16' r='4' />
        <path d='M20 21v14M13 28h14' />
      </svg>
    ),
  },
  {
    name: 'Logistics',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <rect x='6' y='16' width='22' height='16' rx='2' />
        <path d='M28 20h8l6 6v6H28V20z' />
        <circle cx='14' cy='36' r='3' />
        <circle cx='34' cy='36' r='3' />
      </svg>
    ),
  },
  {
    name: 'FinTech',
    icon: (
      <svg
        viewBox='0 0 48 48'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <rect x='12' y='10' width='20' height='28' rx='3' />
        <circle cx='32' cy='24' r='6' />
        <path d='M32 20v8M29 22h6M29 26h6' />
      </svg>
    ),
  },
];

export default function SectorsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      // Parallax offset based on section position
      setScrollY(rect.top * -0.15);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className='relative py-28 px-6 bg-[#050505] overflow-hidden'
    >
      {/* Parallax background orbs */}
      <div
        className='absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full blur-[120px] pointer-events-none'
        style={{
          background:
            'radial-gradient(circle, rgba(255,90,0,0.25) 0%, transparent 70%)',
          transform: `translate(-50%, ${scrollY * 0.5}px)`,
        }}
      />
      <div
        className='absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none'
        style={{
          background:
            'radial-gradient(circle, rgba(43,86,184,0.18) 0%, transparent 70%)',
          transform: `translateY(${scrollY * -0.4}px)`,
        }}
      />

      {/* Grid pattern */}
      <div
        className='absolute inset-0 opacity-[0.07] pointer-events-none'
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(circle at center, black 20%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(circle at center, black 20%, transparent 75%)',
          transform: `translateY(${scrollY * 0.2}px)`,
        }}
      />

      <div className='relative max-w-7xl mx-auto'>
        {/* Heading */}
        <div className='text-center mb-16'>
          <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FF5A00]/30 bg-[#FF5A00]/10 text-[#FF5A00] text-xs font-bold uppercase tracking-[0.18em] mb-6'>
            <span className='w-1.5 h-1.5 rounded-full bg-[#FF5A00] animate-pulse' />
            Industries We Serve
          </div>

          <h2 className='text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.05]'>
            Web Development{' '}
            <span
              className='bg-clip-text text-transparent'
              style={{
                backgroundImage:
                  'linear-gradient(90deg, #FF5A00, #FFC800, #00C853)',
              }}
            >
              Across Sectors
            </span>
          </h2>

          <p className='mt-6 text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed'>
            Delivering{' '}
            <span className='text-white font-semibold'>
              custom web solutions
            </span>{' '}
            that drive growth and engagement across industries.
          </p>
        </div>

        {/* Cards grid */}
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5'>
          {sectors.map((sector, i) => {
            // Parallax per card based on mouse + index
            const px = (mouse.x - 0.5) * (i % 2 === 0 ? 8 : -8);
            const py = (mouse.y - 0.5) * (i % 3 === 0 ? 8 : -8);

            return (
              <div
                key={sector.name}
                style={{
                  transform: `translate3d(${px}px, ${py}px, 0)`,
                }}
                className='group relative bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-[#FF5A00]/60 hover:bg-white/[0.06] transition-all duration-500 cursor-pointer overflow-hidden'
              >
                {/* Hover glow */}
                <div
                  className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'
                  style={{
                    background:
                      'radial-gradient(circle at 50% 0%, rgba(255,90,0,0.25), transparent 70%)',
                  }}
                />

                {/* Icon */}
                <div className='relative w-14 h-14 mb-4 text-[#FF5A00] group-hover:text-white group-hover:scale-110 transition-all duration-500'>
                  {sector.icon}
                </div>

                {/* Name */}
                <h3 className='relative text-sm md:text-base font-bold text-white group-hover:text-[#FF5A00] transition-colors'>
                  {sector.name}
                </h3>

                {/* Bottom accent line */}
                <div className='absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-[#FF5A00] to-[#FFC800] group-hover:w-1/2 transition-all duration-500' />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
