// app/frontend/components/Header.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { navItems } from '../data/menuData';

/* ================= THEME CONFIG ================= */
type ThemeConfig = {
  accent: string;
  accentHover: string;
  heroBg: string;
  lightBg: string;
  textDark: string;
  textMuted: string;
  fontFamily: string;
  headingFont: string;
  baseFontSize: number;
  headingWeight: number;
  lineHeight: number;
  radius: number;
};

const DEFAULT_THEME: ThemeConfig = {
  accent: '#ff6b00',
  accentHover: '#ff7b1a',
  heroBg: '#070b19',
  lightBg: '#ffffff',
  textDark: '#0f172a',
  textMuted: '#475569',
  fontFamily: "'Inter', system-ui, sans-serif",
  headingFont: "'Plus Jakarta Sans', sans-serif",
  baseFontSize: 15,
  headingWeight: 800,
  lineHeight: 1.6,
  radius: 10,
};

const FONT_PRESETS = [
  {
    label: 'Plus Jakarta Sans / Inter',
    heading: "'Plus Jakarta Sans', sans-serif",
    body: "'Inter', sans-serif",
  },
  {
    label: 'Poppins / Inter',
    heading: "'Poppins', sans-serif",
    body: "'Inter', sans-serif",
  },
  {
    label: 'Montserrat / Roboto',
    heading: "'Montserrat', sans-serif",
    body: "'Roboto', sans-serif",
  },
  {
    label: 'System UI',
    heading: 'system-ui, -apple-system, sans-serif',
    body: 'system-ui, -apple-system, sans-serif',
  },
];

const COLOR_SWATCHES = [
  { name: 'Orange (Default)', accent: '#ff6b00', hover: '#ff7b1a' },
  { name: 'Royal Blue', accent: '#2563eb', hover: '#3b82f6' },
  { name: 'Emerald', accent: '#059669', hover: '#10b981' },
  { name: 'Violet', accent: '#7c3aed', hover: '#8b5cf6' },
  { name: 'Rose', accent: '#e11d48', hover: '#f43f5e' },
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeConfig>(DEFAULT_THEME);

  /* Load saved theme on mount */
  useEffect(() => {
    try {
      const saved = localStorage.getItem('logicmines-theme');
      if (saved) {
        setTheme({ ...DEFAULT_THEME, ...JSON.parse(saved) });
      }
    } catch {}
  }, []);

  /* Apply theme CSS variables to :root */
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-accent', theme.accent);
    root.style.setProperty('--theme-accent-hover', theme.accentHover);
    root.style.setProperty('--theme-hero-bg', theme.heroBg);
    root.style.setProperty('--theme-light-bg', theme.lightBg);
    root.style.setProperty('--theme-text-dark', theme.textDark);
    root.style.setProperty('--theme-text-muted', theme.textMuted);
    root.style.setProperty('--theme-font-body', theme.fontFamily);
    root.style.setProperty('--theme-font-heading', theme.headingFont);
    root.style.setProperty('--theme-base-size', `${theme.baseFontSize}px`);
    root.style.setProperty(
      '--theme-heading-weight',
      String(theme.headingWeight),
    );
    root.style.setProperty('--theme-line-height', String(theme.lineHeight));
    root.style.setProperty('--theme-radius', `${theme.radius}px`);

    try {
      localStorage.setItem('logicmines-theme', JSON.stringify(theme));
    } catch {}
  }, [theme]);

  const updateTheme = <K extends keyof ThemeConfig>(
    key: K,
    value: ThemeConfig[K],
  ) => {
    setTheme((prev) => ({ ...prev, [key]: value }));
  };

  const applyFontPreset = (idx: number) => {
    const preset = FONT_PRESETS[idx];
    if (!preset) return;
    setTheme((prev) => ({
      ...prev,
      headingFont: preset.heading,
      fontFamily: preset.body,
    }));
  };

  return (
    <>
      <header className='site-header'>
        {/* ================= PRIMARY TOP UTILITY BAR ================= */}
        <div className='top-utility-bar'>
          <div className='utility-container'>
            <div className='utility-left'>
              <Link href='/frontend/about' className='utility-link'>
                About Us
              </Link>
              <span className='utility-sep'>|</span>
              <Link href='/frontend/support' className='utility-link'>
                Support
              </Link>
              <span className='utility-sep'>|</span>

              <div className='utility-socials'>
                {/* WhatsApp */}
                <a href='#' aria-label='WhatsApp' className='utility-icon'>
                  <svg viewBox='0 0 24 24' fill='currentColor'>
                    <path d='M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.04c-.24.68-1.4 1.3-1.94 1.35-.54.05-1.05.24-3.55-.74-2.5-.98-4.09-3.55-4.21-3.72-.12-.17-.99-1.32-.99-2.52 0-1.2.63-1.79.85-2.03.22-.24.48-.3.64-.3.16 0 .32 0 .46.01.15.01.35-.06.54.41.2.48.68 1.66.74 1.78.06.12.1.26.02.42-.08.16-.36.52-.52.7-.16.18-.34.37-.15.71.19.34.85 1.4 1.83 2.27 1.26 1.12 2.32 1.47 2.65 1.63.33.16.52.14.71-.08.19-.22.82-.96 1.04-1.29.22-.33.44-.27.74-.16.3.11 1.9.9 2.23 1.06.33.16.55.24.63.38.08.14.08.8-.16 1.48z' />
                  </svg>
                </a>
                {/* Facebook */}
                <a href='#' aria-label='Facebook' className='utility-icon'>
                  <svg viewBox='0 0 24 24' fill='currentColor'>
                    <path d='M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z' />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a href='#' aria-label='LinkedIn' className='utility-icon'>
                  <svg viewBox='0 0 24 24' fill='currentColor'>
                    <path d='M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z' />
                  </svg>
                </a>
                {/* Instagram */}
                <a href='#' aria-label='Instagram' className='utility-icon'>
                  <svg viewBox='0 0 24 24' fill='currentColor'>
                    <path d='M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z' />
                  </svg>
                </a>
              </div>
            </div>

            <div className='utility-right'>
              <span className='utility-contact'>
                <svg viewBox='0 0 24 24' fill='currentColor'>
                  <path d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z' />
                </svg>
                2nd Floor, Om Honda Care, Anokha Gav, Harmada Jaipur,
                Raj.(302013)
              </span>
              <span className='utility-sep'>|</span>
              <a
                href='mailto:info@hypersoftware.in'
                className='utility-contact'
              >
                <svg viewBox='0 0 24 24' fill='currentColor'>
                  <path d='M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z' />
                </svg>
                info@hypersoftware.in
              </a>
            </div>
          </div>
        </div>

        {/* ================= MAIN NAVIGATION ================= */}
        <div className='container nav'>
          <Link href='/frontend' className='brand-logo'>
            <img
              src='/logi_mines.png'
              alt='Logicmines Logo'
              style={{ height: '55px', width: 'auto' }}
            />
          </Link>

          <nav className='nav-menu'>
            {navItems.map((item) => (
              <div
                key={item.slug}
                className='nav-item'
                onMouseEnter={() => setOpenMenu(item.slug)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link href={`/frontend/${item.slug}`} className='nav-link'>
                  {item.label}
                  {item.megaMenu && (
                    <svg
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='3'
                    >
                      <path d='M6 9l6 6 6-6' />
                    </svg>
                  )}
                </Link>

                {/* Mega Dropdown */}
                {item.megaMenu && openMenu === item.slug && (
                  <div
                    className='mega-dropdown'
                    style={{
                      opacity: 1,
                      visibility: 'visible',
                      transform: 'translateY(0)',
                      pointerEvents: 'auto',
                    }}
                  >
                    <div className='mega-inner'>
                      {item.megaMenu.columns.map((col) => (
                        <div className='mega-col' key={col.title}>
                          <h4>{col.title}</h4>
                          <ul>
                            {col.links.map((l) => (
                              <li key={l.slug}>
                                <Link href={`/frontend/${l.slug}`}>
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <div className='mega-promos'>
                        {item.megaMenu.promos.map((p) => (
                          <Link href='#' className='promo-card' key={p.title}>
                            <img src={p.img} alt={p.title} />
                            <div className='promo-content'>
                              <h5>{p.title}</h5>
                              <p>{p.desc}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className='nav-actions'>
            {/* Theme Customizer Trigger in Nav */}
            <button
              type='button'
              className='theme-nav-btn'
              onClick={() => setCustomizerOpen((v) => !v)}
              title='Customize Theme'
            >
              <svg
                viewBox='0 0 24 24'
                width='15'
                height='15'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
              >
                <circle cx='12' cy='12' r='3' />
                <path d='M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42' />
              </svg>
              Theme
            </button>

            <Link href='/sign-in'>Log in</Link>
            <Link href='/sign-up' className='btn btn-accent'>
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* ================= FLOATING THEME CUSTOMIZER PANEL ================= */}
      <button
        type='button'
        className='tc-trigger'
        onClick={() => setCustomizerOpen((v) => !v)}
        aria-label='Open Theme Customizer'
      >
        <svg
          viewBox='0 0 24 24'
          width='19'
          height='19'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
        >
          <circle cx='12' cy='12' r='3' />
          <path d='M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' />
        </svg>
      </button>

      {customizerOpen && (
        <aside className='tc-panel' aria-label='Theme Customizer'>
          <div className='tc-head'>
            <div>
              <h3>Theme Customizer</h3>
              <p>Colors, fonts &amp; typography</p>
            </div>
            <button
              className='tc-close'
              onClick={() => setCustomizerOpen(false)}
              aria-label='Close'
            >
              ✕
            </button>
          </div>

          <div className='tc-body'>
            {/* COLORS */}
            <div className='tc-group'>
              <div className='tc-group-title'>Colors</div>

              <div className='tc-swatches'>
                {COLOR_SWATCHES.map((sw) => (
                  <button
                    key={sw.name}
                    type='button'
                    className='tc-swatch'
                    style={{ background: sw.accent }}
                    title={sw.name}
                    onClick={() =>
                      setTheme((prev) => ({
                        ...prev,
                        accent: sw.accent,
                        accentHover: sw.hover,
                      }))
                    }
                  />
                ))}
              </div>

              <label className='tc-row'>
                <span>Primary Accent</span>
                <input
                  type='color'
                  value={theme.accent}
                  onChange={(e) => updateTheme('accent', e.target.value)}
                />
              </label>

              <label className='tc-row'>
                <span>Accent Hover</span>
                <input
                  type='color'
                  value={theme.accentHover}
                  onChange={(e) => updateTheme('accentHover', e.target.value)}
                />
              </label>

              <label className='tc-row'>
                <span>Hero Background</span>
                <input
                  type='color'
                  value={theme.heroBg}
                  onChange={(e) => updateTheme('heroBg', e.target.value)}
                />
              </label>

              <label className='tc-row'>
                <span>Light Section BG</span>
                <input
                  type='color'
                  value={theme.lightBg}
                  onChange={(e) => updateTheme('lightBg', e.target.value)}
                />
              </label>

              <label className='tc-row'>
                <span>Text Dark</span>
                <input
                  type='color'
                  value={theme.textDark}
                  onChange={(e) => updateTheme('textDark', e.target.value)}
                />
              </label>

              <label className='tc-row'>
                <span>Text Muted</span>
                <input
                  type='color'
                  value={theme.textMuted}
                  onChange={(e) => updateTheme('textMuted', e.target.value)}
                />
              </label>
            </div>

            {/* FONTS & TYPOGRAPHY */}
            <div className='tc-group'>
              <div className='tc-group-title'>Fonts &amp; Typography</div>

              <label className='tc-col'>
                <span>Font Pair Preset</span>
                <select
                  onChange={(e) => applyFontPreset(Number(e.target.value))}
                  defaultValue={0}
                >
                  {FONT_PRESETS.map((f, i) => (
                    <option key={f.label} value={i}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className='tc-col'>
                <span>Base Font Size ({theme.baseFontSize}px)</span>
                <input
                  type='range'
                  min={13}
                  max={19}
                  step={0.5}
                  value={theme.baseFontSize}
                  onChange={(e) =>
                    updateTheme('baseFontSize', Number(e.target.value))
                  }
                />
              </label>

              <label className='tc-col'>
                <span>Heading Weight ({theme.headingWeight})</span>
                <input
                  type='range'
                  min={600}
                  max={900}
                  step={100}
                  value={theme.headingWeight}
                  onChange={(e) =>
                    updateTheme('headingWeight', Number(e.target.value))
                  }
                />
              </label>

              <label className='tc-col'>
                <span>Line Height ({theme.lineHeight})</span>
                <input
                  type='range'
                  min={1.3}
                  max={1.9}
                  step={0.05}
                  value={theme.lineHeight}
                  onChange={(e) =>
                    updateTheme('lineHeight', Number(e.target.value))
                  }
                />
              </label>

              <label className='tc-col'>
                <span>Corner Radius ({theme.radius}px)</span>
                <input
                  type='range'
                  min={0}
                  max={20}
                  step={1}
                  value={theme.radius}
                  onChange={(e) =>
                    updateTheme('radius', Number(e.target.value))
                  }
                />
              </label>
            </div>
          </div>

          <div className='tc-foot'>
            <button
              type='button'
              className='tc-reset'
              onClick={() => setTheme(DEFAULT_THEME)}
            >
              Reset Default
            </button>
          </div>
        </aside>
      )}

      {/* ================= STYLES FOR TOP BAR + CUSTOMIZER ================= */}
      <style jsx global>{`
        /* Primary Top Bar */
        .top-utility-bar {
          width: 100%;
          background: linear-gradient(
            90deg,
            #061530 0%,
            #0c2b6b 45%,
            #1b56c4 100%
          );
          color: #ffffff;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 0.78rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .utility-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 7px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
        }
        .utility-left,
        .utility-right {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .utility-link {
          color: #ffffff;
          text-decoration: none;
          font-weight: 500;
        }
        .utility-link:hover {
          opacity: 0.8;
        }
        .utility-sep {
          color: rgba(255, 255, 255, 0.45);
        }
        .utility-socials {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-left: 4px;
        }
        .utility-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          opacity: 0.9;
          transition:
            transform 0.2s,
            opacity 0.2s;
        }
        .utility-icon:hover {
          opacity: 1;
          transform: translateY(-1px);
        }
        .utility-icon svg {
          width: 15px;
          height: 15px;
        }
        .utility-contact {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #ffffff;
          text-decoration: none;
          font-weight: 500;
          white-space: nowrap;
        }
        .utility-contact svg {
          width: 14px;
          height: 14px;
          flex-shrink: 0;
        }

        /* Theme nav button */
        .theme-nav-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.18);
          color: #f1f5f9;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .theme-nav-btn:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.32);
        }

        /* Floating trigger */
        .tc-trigger {
          position: fixed;
          right: 18px;
          bottom: 18px;
          z-index: 9999;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: var(--theme-accent, #ff6b00);
          color: #fff;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.45);
          transition:
            transform 0.2s,
            background 0.2s;
        }
        .tc-trigger:hover {
          transform: rotate(30deg) scale(1.05);
          background: var(--theme-accent-hover, #ff7b1a);
        }

        /* Customizer panel */
        .tc-panel {
          position: fixed;
          right: 18px;
          bottom: 74px;
          width: 320px;
          max-height: calc(100vh - 110px);
          overflow-y: auto;
          background: #ffffff;
          color: #0f172a;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 20px 50px -12px rgba(15, 23, 42, 0.35);
          z-index: 9999;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px;
        }
        .tc-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 14px 16px;
          border-bottom: 1px solid #e2e8f0;
          position: sticky;
          top: 0;
          background: #ffffff;
          z-index: 2;
        }
        .tc-head h3 {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }
        .tc-head p {
          margin: 2px 0 0;
          font-size: 11px;
          color: #64748b;
        }
        .tc-close {
          background: transparent;
          border: none;
          font-size: 16px;
          cursor: pointer;
          color: #64748b;
          padding: 2px 6px;
        }
        .tc-body {
          padding: 12px 16px 4px;
        }
        .tc-group {
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 1px dashed #e2e8f0;
        }
        .tc-group:last-child {
          border-bottom: none;
        }
        .tc-group-title {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #64748b;
          margin-bottom: 10px;
        }
        .tc-swatches {
          display: flex;
          gap: 8px;
          margin-bottom: 10px;
        }
        .tc-swatch {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 2px solid #fff;
          box-shadow: 0 0 0 1px #cbd5e1;
          cursor: pointer;
        }
        .tc-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 6px 0;
          cursor: pointer;
        }
        .tc-row span {
          font-size: 12.5px;
          color: #334155;
          font-weight: 500;
        }
        .tc-row input[type='color'] {
          width: 34px;
          height: 26px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          background: transparent;
          cursor: pointer;
          padding: 0;
        }
        .tc-col {
          display: flex;
          flex-direction: column;
          gap: 5px;
          margin-bottom: 10px;
        }
        .tc-col span {
          font-size: 12.5px;
          color: #334155;
          font-weight: 500;
        }
        .tc-col select {
          padding: 7px 10px;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          font-size: 12.5px;
          background: #fff;
          color: #0f172a;
        }
        .tc-col input[type='range'] {
          width: 100%;
          accent-color: var(--theme-accent, #ff6b00);
        }
        .tc-foot {
          padding: 10px 16px 14px;
          border-top: 1px solid #e2e8f0;
          position: sticky;
          bottom: 0;
          background: #ffffff;
        }
        .tc-reset {
          width: 100%;
          padding: 9px 12px;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          background: #f8fafc;
          color: #0f172a;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
        }
        .tc-reset:hover {
          background: #f1f5f9;
        }
      `}</style>
    </>
  );
}
