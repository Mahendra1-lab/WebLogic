import React from 'react';
import Link from 'next/link';
import { footerCols } from '../data/menuData';

export default function Footer() {
  return (
    <footer>
      <div className='container' style={{ padding: '50px 0' }}>
        <div className='footer-grid'>
          <div className='footer-brand'>
            <h3>LogicMines</h3>
            <p>
              Perfectly Logical. Build, launch, and scale with expert tools.
            </p>
          </div>
          {footerCols.map((col) => (
            <div className='footer-col' key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={`/frontend/${l.slug}`}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className='footer-bottom'>
          <span>© 2026 LogicMines. All rights reserved.</span>
          <div className='footer-links'>
            <Link href='/frontend/privacy'>Privacy</Link>
            <Link href='/frontend/terms'>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
