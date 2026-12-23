'use client';

import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import GrowSection from './components/GrowSection';
import Accordion from './components/Accordion';
import Everything from './components/Everything';
import FinalCTA from './components/FinalCTA';
import FrontendScripts from './components/FrontendScripts';

export default function FrontendPage() {
  return (
    <main>
      <FrontendScripts />
      <Hero />
      <About />
      <GrowSection />
      <Accordion />
      <Everything />
      <FinalCTA />
    </main>
  );
}
