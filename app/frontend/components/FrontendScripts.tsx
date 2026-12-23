'use client';

import { useEffect } from 'react';

export default function FrontendScripts() {
  useEffect(() => {
    // 1. ACCORDION
    const accordionItems = document.querySelectorAll('.accordion-item');
    function setActiveAccordion(item: Element) {
      accordionItems.forEach((el) => {
        el.classList.remove('active');
        const body = el.querySelector('.accordion-body') as HTMLElement;
        if (body) body.style.maxHeight = '0px';
      });
      item.classList.add('active');
      const body = item.querySelector('.accordion-body') as HTMLElement;
      if (body) body.style.maxHeight = body.scrollHeight + 'px';
    }
    const initialActive = document.querySelector('.accordion-item.active');
    if (initialActive) {
      const body = initialActive.querySelector(
        '.accordion-body',
      ) as HTMLElement;
      if (body) body.style.maxHeight = body.scrollHeight + 'px';
    }
    accordionItems.forEach((item) => {
      const header = item.querySelector('.accordion-header');
      if (!header) return;
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        if (isActive) {
          item.classList.remove('active');
          const body = item.querySelector('.accordion-body') as HTMLElement;
          if (body) body.style.maxHeight = '0px';
        } else {
          setActiveAccordion(item);
        }
      });
    });

    // 2. TABS
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-tab');
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        tabContents.forEach((tc) => {
          tc.classList.toggle('active', tc.id === 'tab-' + target);
        });
      });
    });

    // 3. REVEAL ON SCROLL
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealEls.forEach((el) => io.observe(el));

    // 4. VIDEO PLAY
    const video = document.getElementById('bg-video') as HTMLVideoElement;
    if (video) {
      video.muted = true;
      video.play().catch(() => {});
    }

    return () => {
      io.disconnect();
    };
  }, []);

  return null;
}
