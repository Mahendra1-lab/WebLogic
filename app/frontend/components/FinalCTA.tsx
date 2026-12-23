'use client';

import React, { useEffect, useRef } from 'react';

export default function FinalCTA() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let rafId: number;

    function resize() {
      canvas!.width = canvas!.offsetWidth;
      canvas!.height = canvas!.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const particles: any[] = [];
    const count = 2000;
    let time = 0;

    function init() {
      particles.length = 0;
      const cx = canvas!.width / 2,
        cy = canvas!.height / 2;
      const maxR = Math.min(canvas!.width, canvas!.height) * 0.42;
      for (let i = 0; i < count; i++) {
        particles.push({
          angle: Math.random() * Math.PI * 2,
          distance: Math.sqrt(Math.random()) * maxR,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.6 + 0.4,
          phase: Math.random() * Math.PI * 2,
          rotationSpeed: 0.001 + Math.random() * 0.002,
          isColor: Math.random() < 0.3,
        });
      }
    }
    init();
    window.addEventListener('resize', init);

    function animate() {
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);
      time += 0.02;
      const cx = canvas!.width / 2,
        cy = canvas!.height / 2;
      particles.forEach((p) => {
        p.angle += p.rotationSpeed;
        const d = p.distance + Math.sin(time) * 8;
        const x = cx + Math.cos(p.angle) * d;
        const y = cy + Math.sin(p.angle) * d;
        const tw = Math.sin(time * 2 + p.phase) * 0.4 + 0.6;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        if (p.isColor) {
          const colors = [
            'rgba(255,90,0,',
            'rgba(255,200,0,',
            'rgba(0,200,83,',
          ];
          ctx.fillStyle = `${colors[Math.floor(Math.random() * colors.length)]}${tw * p.opacity})`;
        } else {
          ctx.fillStyle = `rgba(255,255,255,${tw * p.opacity})`;
        }
        ctx.fill();
      });
      rafId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('resize', init);
    };
  }, []);

  return (
    <section className='final'>
      <canvas id='particle-canvas' ref={canvasRef}></canvas>
      <div className='final-inner'>
        <h2>Ready to build something logical?</h2>
        <p>Join thousands of businesses growing with LogicMines.</p>
        <a href='/sign-up' className='btn btn-accent'>
          Get started free
        </a>
      </div>
    </section>
  );
}
