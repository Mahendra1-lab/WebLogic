// app/frontend/components/ThemeCustomizer.tsx
'use client';

import React, { useEffect, useState } from 'react';

export type ThemeConfig = {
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

export const DEFAULT_THEME: ThemeConfig = {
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

const FONT_OPTIONS = [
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

export default function ThemeCustomizer() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeConfig>(DEFAULT_THEME);

  // Load saved theme
  useEffect(() => {
    try {
      const saved = localStorage.getItem('imanage-theme');
      if (saved) {
        setTheme({ ...DEFAULT_THEME, ...JSON.parse(saved) });
      }
    } catch {}
  }, []);

  // Apply theme as CSS variables on <html>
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
      localStorage.setItem('imanage-theme', JSON.stringify(theme));
    } catch {}
  }, [theme]);

  const update = <K extends keyof ThemeConfig>(
    key: K,
    value: ThemeConfig[K],
  ) => {
    setTheme((prev) => ({ ...prev, [key]: value }));
  };

  const applyFontPreset = (idx: number) => {
    const f = FONT_OPTIONS[idx];
    setTheme((prev) => ({
      ...prev,
      headingFont: f.heading,
      fontFamily: f.body,
    }));
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        type='button'
        className='tc-trigger'
        onClick={() => setOpen((v) => !v)}
        aria-label='Open Theme Customizer'
        title='Theme Customizer'
      >
        <svg
          viewBox='0 0 24 24'
          width='20'
          height='20'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
        >
          <circle cx='12' cy='12' r='3' />
          <path d='M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z' />
        </svg>
      </button>

      {/* Panel */}
      {open && (
        <aside className='tc-panel' aria-label='Theme Customizer Panel'>
          <div className='tc-head'>
            <div>
              <h3>Theme Customizer</h3>
              <p>Colors, fonts & typography</p>
            </div>
            <button
              className='tc-close'
              onClick={() => setOpen(false)}
              aria-label='Close'
            >
              ✕
            </button>
          </div>

          <div className='tc-body'>
            {/* COLORS */}
            <div className='tc-group'>
              <div className='tc-group-title'>Colors</div>

              <label className='tc-row'>
                <span>Primary Accent</span>
                <input
                  type='color'
                  value={theme.accent}
                  onChange={(e) => update('accent', e.target.value)}
                />
              </label>

              <label className='tc-row'>
                <span>Accent Hover</span>
                <input
                  type='color'
                  value={theme.accentHover}
                  onChange={(e) => update('accentHover', e.target.value)}
                />
              </label>

              <label className='tc-row'>
                <span>Hero Background</span>
                <input
                  type='color'
                  value={theme.heroBg}
                  onChange={(e) => update('heroBg', e.target.value)}
                />
              </label>

              <label className='tc-row'>
                <span>Light Section BG</span>
                <input
                  type='color'
                  value={theme.lightBg}
                  onChange={(e) => update('lightBg', e.target.value)}
                />
              </label>

              <label className='tc-row'>
                <span>Text Dark</span>
                <input
                  type='color'
                  value={theme.textDark}
                  onChange={(e) => update('textDark', e.target.value)}
                />
              </label>

              <label className='tc-row'>
                <span>Text Muted</span>
                <input
                  type='color'
                  value={theme.textMuted}
                  onChange={(e) => update('textMuted', e.target.value)}
                />
              </label>
            </div>

            {/* TYPOGRAPHY */}
            <div className='tc-group'>
              <div className='tc-group-title'>Fonts &amp; Typography</div>

              <label className='tc-col'>
                <span>Font Preset</span>
                <select
                  onChange={(e) => applyFontPreset(Number(e.target.value))}
                  defaultValue={0}
                >
                  {FONT_OPTIONS.map((f, i) => (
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
                    update('baseFontSize', Number(e.target.value))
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
                    update('headingWeight', Number(e.target.value))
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
                  onChange={(e) => update('lineHeight', Number(e.target.value))}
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
                  onChange={(e) => update('radius', Number(e.target.value))}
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

      <style jsx global>{`
        .tc-trigger {
          position: fixed;
          right: 20px;
          bottom: 20px;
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
            transform 0.2s ease,
            background 0.2s ease;
        }
        .tc-trigger:hover {
          transform: rotate(30deg) scale(1.05);
          background: var(--theme-accent-hover, #ff7b1a);
        }

        .tc-panel {
          position: fixed;
          right: 20px;
          bottom: 78px;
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
        .tc-close:hover {
          color: #0f172a;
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
