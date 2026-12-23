// app/frontend/components/products/IManage.tsx
'use client';

import React from 'react';

export default function IManage() {
  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap');

        /* ================= HERO SECTION (Dark — matches global header) ================= */
        .imanage-hero {
          position: relative;
          color: #f1f5f9;
          font-family:
            'Inter',
            system-ui,
            -apple-system,
            sans-serif;
          background-color: #070b19;
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.025) 1px,
              transparent 1px
            );
          background-size: 48px 48px;
          min-height: calc(100vh - 72px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px 24px;
          overflow: hidden;
        }

        .imanage-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(
              ellipse 65% 50% at 15% 10%,
              rgba(37, 99, 235, 0.18) 0%,
              transparent 65%
            ),
            radial-gradient(
              ellipse 55% 45% at 88% 20%,
              rgba(56, 189, 248, 0.14) 0%,
              transparent 60%
            );
          pointer-events: none;
        }

        .imanage-hero-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1160px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 48px;
          align-items: center;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(56, 189, 248, 0.08);
          border: 1px solid rgba(56, 189, 248, 0.28);
          color: #7dd3fc;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 16px;
          backdrop-filter: blur(8px);
        }

        .eyebrow .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #34d399;
          box-shadow: 0 0 8px #34d399;
        }

        .imanage-hero-text h1 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(2rem, 3.4vw, 2.95rem);
          font-weight: 800;
          line-height: 1.14;
          letter-spacing: -0.03em;
          margin: 0 0 16px 0;
          color: #ffffff !important;
        }

        .imanage-hero-text h1 span {
          color: #60a5fa !important;
          background: linear-gradient(135deg, #60a5fa 0%, #38bdf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .imanage-hero-text > p {
          font-family: 'Inter', sans-serif;
          font-size: 0.96rem;
          font-weight: 400;
          line-height: 1.62;
          color: #cbd5e1 !important;
          margin: 0 0 24px 0;
          max-width: 490px;
        }

        .imanage-hero-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 26px;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 11px 22px;
          border-radius: 9px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .btn-accent {
          background: #ff6b00;
          color: #ffffff !important;
          box-shadow: 0 8px 20px -6px rgba(255, 107, 0, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.15);
        }

        .btn-accent:hover {
          transform: translateY(-2px);
          background: #ff7b1a;
        }

        .btn-light {
          background: rgba(255, 255, 255, 0.08);
          color: #f1f5f9 !important;
          border: 1px solid rgba(255, 255, 255, 0.22);
          backdrop-filter: blur(8px);
        }

        .btn-light:hover {
          background: rgba(255, 255, 255, 0.14);
          border-color: rgba(255, 255, 255, 0.38);
          transform: translateY(-2px);
        }

        .imanage-hero-meta {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }

        .meta-item {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 10px 12px;
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          transition: all 0.2s ease;
          backdrop-filter: blur(6px);
        }

        .meta-item:hover {
          transform: translateY(-2px);
          border-color: rgba(96, 165, 250, 0.45);
          background: rgba(255, 255, 255, 0.07);
        }

        .meta-item strong {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.78rem !important;
          font-weight: 700;
          color: #ffffff !important;
          white-space: nowrap;
          line-height: 1.2;
        }

        .meta-item span {
          font-family: 'Inter', sans-serif;
          font-size: 0.6rem !important;
          font-weight: 600;
          color: #94a3b8 !important;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          line-height: 1.2;
        }

        .imanage-mockup-wrapper {
          position: relative;
        }

        .imanage-browser-frame {
          background: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 14px;
          overflow: hidden;
          box-shadow:
            0 24px 52px -16px rgba(0, 0, 0, 0.7),
            0 0 0 1px rgba(255, 255, 255, 0.08);
        }

        .browser-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }

        .browser-dots {
          display: flex;
          gap: 6px;
        }

        .browser-dots span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }
        .browser-dots span:nth-child(1) {
          background: #ff5f56;
        }
        .browser-dots span:nth-child(2) {
          background: #ffbd2e;
        }
        .browser-dots span:nth-child(3) {
          background: #27c93f;
        }

        .browser-url {
          background: #ffffff;
          padding: 3px 24px;
          border-radius: 5px;
          font-size: 0.68rem;
          color: #64748b !important;
          font-family: monospace;
          border: 1px solid #e2e8f0;
        }

        .dashboard-preview {
          padding: 16px;
          background: #ffffff;
          color: #0f172a;
        }

        .dash-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          padding-bottom: 10px;
          border-bottom: 1px solid #e2e8f0;
        }

        .dash-title {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 700;
          font-size: 0.72rem;
          color: #0f172a !important;
        }

        .dash-badge {
          background: #ecfdf5;
          color: #047857 !important;
          padding: 2px 8px;
          border-radius: 999px;
          font-size: 0.6rem;
          font-weight: 700;
          border: 1px solid #a7f3d0;
        }

        .dash-grid-top {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 12px;
        }

        .dash-chart-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 11px;
        }

        .dash-chart-label {
          color: #475569 !important;
          font-size: 0.64rem;
          font-weight: 600;
          margin-bottom: 8px;
          display: flex;
          justify-content: space-between;
        }

        .chart-svg-wrap {
          width: 100%;
          height: 68px;
        }

        .chart-svg-wrap svg {
          width: 100%;
          height: 100%;
          display: block;
          overflow: visible;
        }

        .dash-kpis {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }

        .kpi-box {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          padding: 8px 9px;
          border-radius: 8px;
        }

        .kpi-box span {
          display: block;
          font-size: 0.58rem;
          color: #64748b !important;
          margin-bottom: 2px;
        }

        .kpi-box strong {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.82rem;
          color: #0f172a !important;
          font-weight: 700;
        }
        .kpi-box:nth-child(2) strong {
          color: #7c3aed !important;
        }
        .kpi-box:nth-child(3) strong {
          color: #db2777 !important;
        }
        .kpi-box:nth-child(4) strong {
          color: #059669 !important;
        }

        /* ================= DETAILS SECTION — ISOLATED PURE WHITE ================= */
        .im-details-section {
          background: #ffffff !important;
          color: #0f172a !important;
          padding: 64px 24px 88px;
          font-family:
            'Inter',
            system-ui,
            -apple-system,
            sans-serif;
        }

        .im-details-container {
          max-width: 1160px;
          margin: 0 auto;
        }

        /* Explicitly NO background, NO shadow, NO blue box */
        .im-details-head {
          background: transparent !important;
          background-color: transparent !important;
          box-shadow: none !important;
          border: none !important;
          text-align: center;
          max-width: 640px;
          margin: 0 auto 44px;
          padding: 0 !important;
        }

        .im-details-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 5px 12px;
          border-radius: 999px;
          background: #fff7ed !important;
          border: 1px solid #fed7aa !important;
          color: #9a3412 !important;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.7rem;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .im-details-pill span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #ea580c;
        }

        .im-details-h2 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(1.7rem, 2.9vw, 2.25rem);
          font-weight: 800;
          margin: 0 0 10px;
          color: #0f172a !important;
        }

        .im-details-sub {
          font-family: 'Inter', sans-serif;
          font-size: 0.94rem;
          line-height: 1.58;
          color: #475569 !important;
          margin: 0;
        }

        /* 4 Overview Cards */
        .imanage-text-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 44px;
        }

        .imanage-text-card {
          background: #ffffff !important;
          border: 1px solid #e2e8f0 !important;
          border-radius: 12px;
          padding: 22px;
          transition: all 0.2s ease;
          box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
        }

        .imanage-text-card:hover {
          border-color: #fdba74 !important;
          transform: translateY(-2px);
          box-shadow: 0 10px 24px -10px rgba(234, 88, 12, 0.18);
        }

        .imanage-text-card .num {
          display: inline-block;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 0.64rem;
          font-weight: 700;
          color: #c2410c !important;
          letter-spacing: 0.08em;
          margin-bottom: 10px;
          background: #fff7ed !important;
          border: 1px solid #fed7aa !important;
          padding: 3px 9px;
          border-radius: 5px;
        }

        .imanage-text-card p {
          margin: 0;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          line-height: 1.62;
          color: #334155 !important;
        }

        /* Core Capabilities Title */
        .feature-title-wrap {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 22px;
        }

        .feature-title-wrap h3 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 1.25rem;
          font-weight: 700;
          margin: 0;
          white-space: nowrap;
          color: #0f172a !important;
        }

        .feature-title-wrap .line {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, #cbd5e1, transparent);
        }

        /* 3 Feature Cards */
        .imanage-feature-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-bottom: 44px;
        }

        .imanage-feature-card {
          background: #ffffff !important;
          border: 1px solid #e2e8f0 !important;
          border-radius: 14px;
          padding: 22px;
          transition: all 0.2s ease;
          box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
        }

        .imanage-feature-card:hover {
          border-color: #fdba74 !important;
          transform: translateY(-3px);
          box-shadow: 0 12px 24px -10px rgba(234, 88, 12, 0.18);
        }

        .icon-box {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: #fff7ed !important;
          border: 1px solid #fed7aa !important;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 14px;
        }

        .icon-box svg {
          width: 20px;
          height: 20px;
          stroke: #ea580c;
          stroke-width: 2;
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .imanage-feature-card h3 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 1.02rem;
          font-weight: 700;
          margin: 0 0 8px;
          color: #0f172a !important;
        }

        .imanage-feature-card p {
          margin: 0;
          font-family: 'Inter', sans-serif;
          font-size: 0.88rem;
          line-height: 1.6;
          color: #475569 !important;
        }

        /* Bottom CTA Strip */
        .imanage-cta-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 28px 34px;
          border-radius: 16px;
          background: #fff7ed !important;
          border: 1px solid #fed7aa !important;
        }

        .imanage-cta-strip h4 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 1.2rem;
          font-weight: 700;
          margin: 0 0 6px;
          color: #0f172a !important;
        }

        .imanage-cta-strip p {
          margin: 0;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          color: #475569 !important;
        }

        /* ================= RESPONSIVE ================= */
        @media (max-width: 1024px) {
          .imanage-hero-inner {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .imanage-hero-text > p {
            max-width: 100%;
          }
          .imanage-feature-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .imanage-hero {
            min-height: auto;
            padding: 44px 16px 40px;
          }
          .imanage-hero-meta {
            grid-template-columns: 1fr;
          }
          .imanage-text-grid {
            grid-template-columns: 1fr;
          }
          .imanage-cta-strip {
            flex-direction: column;
            text-align: center;
            padding: 24px 20px;
          }
          .dash-kpis {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      {/* ===== HERO SECTION (Dark, matches global header) ===== */}
      <section className='imanage-hero'>
        <div className='imanage-hero-inner'>
          <div className='imanage-hero-text'>
            <div className='eyebrow'>
              <span className='dot'></span> Enterprise KPI &amp; Store
              Management
            </div>
            <h1>
              iManage — <span>Business Intelligence</span> for Modern Stores
            </h1>
            <p>
              Keep an eye on every store&apos;s performance through real-time
              business KPIs, role-based dashboards, and operational compliance
              tracking — built for internal teams and store managers.
            </p>
            <div className='imanage-hero-ctas'>
              <a href='#imanage-details' className='btn btn-accent'>
                Explore iManage →
              </a>
              <a href='#imanage-details' className='btn btn-light'>
                View Details
              </a>
            </div>
            <div className='imanage-hero-meta'>
              <div className='meta-item'>
                <strong>Role-Based</strong>
                <span>Custom Views</span>
              </div>
              <div className='meta-item'>
                <strong>KPI Driven</strong>
                <span>Live Reports</span>
              </div>
              <div className='meta-item'>
                <strong>Store Ready</strong>
                <span>Task &amp; Forms</span>
              </div>
            </div>
          </div>

          {/* Browser Mockup */}
          <div className='imanage-mockup-wrapper'>
            <div className='imanage-browser-frame'>
              <div className='browser-topbar'>
                <div className='browser-dots'>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className='browser-url'>
                  app.imanage.logicmines.in — login
                </div>
                <div style={{ width: 36 }}></div>
              </div>

              <div className='dashboard-preview'>
                <div className='dash-header'>
                  <div className='dash-title'>
                    USERS: LAST 7 DAYS USING MEDIAN
                  </div>
                  <span className='dash-badge'>● LIVE DATA</span>
                </div>

                <div className='dash-grid-top'>
                  <div className='dash-chart-card'>
                    <div className='dash-chart-label'>
                      <span>Daily Active Users</span>
                      <span style={{ color: '#ea580c', fontWeight: 700 }}>
                        +14.2%
                      </span>
                    </div>
                    <div className='chart-svg-wrap'>
                      <svg viewBox='0 0 160 60' preserveAspectRatio='none'>
                        <defs>
                          <linearGradient
                            id='gradOrange'
                            x1='0'
                            y1='0'
                            x2='0'
                            y2='1'
                          >
                            <stop
                              offset='0%'
                              stopColor='#fb923c'
                              stopOpacity='0.38'
                            />
                            <stop
                              offset='100%'
                              stopColor='#fb923c'
                              stopOpacity='0.0'
                            />
                          </linearGradient>
                        </defs>
                        <line
                          x1='0'
                          y1='15'
                          x2='160'
                          y2='15'
                          stroke='#e2e8f0'
                          strokeWidth='0.8'
                        />
                        <line
                          x1='0'
                          y1='35'
                          x2='160'
                          y2='35'
                          stroke='#e2e8f0'
                          strokeWidth='0.8'
                        />
                        <line
                          x1='0'
                          y1='55'
                          x2='160'
                          y2='55'
                          stroke='#cbd5e1'
                          strokeWidth='1'
                        />
                        <path
                          d='M0,50 C20,45 30,30 50,34 C70,38 85,16 105,22 C125,28 140,12 160,18 L160,60 L0,60 Z'
                          fill='url(#gradOrange)'
                        />
                        <path
                          d='M0,50 C20,45 30,30 50,34 C70,38 85,16 105,22 C125,28 140,12 160,18'
                          fill='none'
                          stroke='#ea580c'
                          strokeWidth='2.2'
                          strokeLinecap='round'
                        />
                        <circle
                          cx='105'
                          cy='22'
                          r='3.5'
                          fill='#ffffff'
                          stroke='#ea580c'
                          strokeWidth='2'
                        />
                      </svg>
                    </div>
                  </div>

                  <div className='dash-chart-card'>
                    <div className='dash-chart-label'>
                      <span>Store Conversion Trend</span>
                      <span style={{ color: '#059669', fontWeight: 700 }}>
                        +8.7%
                      </span>
                    </div>
                    <div className='chart-svg-wrap'>
                      <svg viewBox='0 0 160 60' preserveAspectRatio='none'>
                        <defs>
                          <linearGradient
                            id='gradGreen'
                            x1='0'
                            y1='0'
                            x2='0'
                            y2='1'
                          >
                            <stop
                              offset='0%'
                              stopColor='#34d399'
                              stopOpacity='0.38'
                            />
                            <stop
                              offset='100%'
                              stopColor='#34d399'
                              stopOpacity='0.0'
                            />
                          </linearGradient>
                        </defs>
                        <line
                          x1='0'
                          y1='15'
                          x2='160'
                          y2='15'
                          stroke='#e2e8f0'
                          strokeWidth='0.8'
                        />
                        <line
                          x1='0'
                          y1='35'
                          x2='160'
                          y2='35'
                          stroke='#e2e8f0'
                          strokeWidth='0.8'
                        />
                        <line
                          x1='0'
                          y1='55'
                          x2='160'
                          y2='55'
                          stroke='#cbd5e1'
                          strokeWidth='1'
                        />
                        <path
                          d='M0,46 C25,48 40,28 60,30 C80,32 95,14 115,20 C135,26 148,10 160,14 L160,60 L0,60 Z'
                          fill='url(#gradGreen)'
                        />
                        <path
                          d='M0,46 C25,48 40,28 60,30 C80,32 95,14 115,20 C135,26 148,10 160,14'
                          fill='none'
                          stroke='#10b981'
                          strokeWidth='2.2'
                          strokeLinecap='round'
                        />
                        <circle
                          cx='115'
                          cy='20'
                          r='3.5'
                          fill='#ffffff'
                          stroke='#10b981'
                          strokeWidth='2'
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className='dash-kpis'>
                  <div className='kpi-box'>
                    <span>Total Users</span>
                    <strong>479K</strong>
                  </div>
                  <div className='kpi-box'>
                    <span>Avg Session</span>
                    <strong>17min</strong>
                  </div>
                  <div className='kpi-box'>
                    <span>Conversion</span>
                    <strong>40.6%</strong>
                  </div>
                  <div className='kpi-box'>
                    <span>Compliance</span>
                    <strong>98.4%</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DETAILS SECTION — ISOLATED PURE WHITE ===== */}
      <section className='im-details-section' id='imanage-details'>
        <div className='im-details-container'>
          <div className='im-details-head'>
            <div className='im-details-pill'>
              <span></span> Internal Enterprise Platform
            </div>
            <h2 className='im-details-h2'>iManage</h2>
            <p className='im-details-sub'>
              Business KPI tracking, store operations, and role-based insights —
              all in one intelligent platform.
            </p>
          </div>

          <div className='imanage-details-content'>
            <div className='imanage-text-grid'>
              <div className='imanage-text-card'>
                <span className='num'>01 — OVERVIEW</span>
                <p>
                  This app allows organisations to keep eye on performance of
                  their business through business KPI&apos;s.
                </p>
              </div>
              <div className='imanage-text-card'>
                <span className='num'>02 — INSIGHTS</span>
                <p>
                  Data is processed and insights and graphs are generated to
                  show business performance. Users can configure their graphs
                  and reports as per their requirement.
                </p>
              </div>
              <div className='imanage-text-card'>
                <span className='num'>03 — OPERATIONS</span>
                <p>
                  Managers can use it for task management in their stores and
                  see all past and current year data comparison of different
                  stores.
                </p>
              </div>
              <div className='imanage-text-card'>
                <span className='num'>04 — ACCESS &amp; OFFERS</span>
                <p>
                  Different roles give different views to users so a higher
                  level manager can see data of all stores under his
                  supervision.
                </p>
              </div>
            </div>

            <div className='feature-title-wrap'>
              <h3>Core Capabilities</h3>
              <div className='line'></div>
            </div>

            <div className='imanage-feature-grid'>
              <div className='imanage-feature-card'>
                <div className='icon-box'>
                  <svg viewBox='0 0 24 24'>
                    <path d='M3 3v18h18' />
                    <path d='M7 15l4-4 3 3 5-6' />
                  </svg>
                </div>
                <h3>Business KPI Tracking</h3>
                <p>
                  Monitor real-time business performance with configurable
                  graphs, formulas, and custom reports.
                </p>
              </div>

              <div className='imanage-feature-card'>
                <div className='icon-box'>
                  <svg viewBox='0 0 24 24'>
                    <path d='M9 11l3 3L22 4' />
                    <path d='M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11' />
                  </svg>
                </div>
                <h3>Store Task Management</h3>
                <p>
                  Create tasks and operational forms for stores to ensure every
                  guideline is followed.
                </p>
              </div>

              <div className='imanage-feature-card'>
                <div className='icon-box'>
                  <svg viewBox='0 0 24 24'>
                    <path d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' />
                    <circle cx='9' cy='7' r='4' />
                    <path d='M23 21v-2a4 4 0 0 0-3-3.87' />
                    <path d='M16 3.13a4 4 0 0 1 0 7.75' />
                  </svg>
                </div>
                <h3>Role-Based Views</h3>
                <p>
                  Higher-level managers get full oversight of all supervised
                  stores with tailored access.
                </p>
              </div>
            </div>

            <div className='imanage-cta-strip'>
              <div>
                <h4>Ready to bring iManage to your stores?</h4>
                <p>
                  Deploy role-based dashboards, KPI reports, and operational
                  forms across your organization.
                </p>
              </div>
              <a href='#' className='btn btn-accent'>
                Get Started →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
