import React from 'react';

export default function About() {
  return (
    <section className='about-section'>
      <div className='container'>
        <div className='about-header reveal'>
          <div className='about-badge'>
            <span className='pulse-dot'></span> Who We Are
          </div>
          <h2>
            About <span>Logic Mines</span>
          </h2>
          <p className='about-tagline'>
            A joint platform of IT professionals — connecting businesses
            directly with technical experts worldwide.
          </p>
        </div>
        <div className='about-divider reveal delay-1'></div>
        <div className='about-body'>
          <div className='about-text-col'>
            <div className='about-para reveal delay-1'>
              <div className='para-num'>01</div>
              <div className='para-content'>
                <p>
                  <strong>LogicMines Infotech</strong> is a joint platform of IT
                  professionals and technicians having more than
                  <span className='about-highlight'>
                    15+ years of experience
                  </span>{' '}
                  in various domains of the IT world, serving clients worldwide.
                </p>
              </div>
            </div>
            <div className='about-para reveal delay-2'>
              <div className='para-num'>02</div>
              <div className='para-content'>
                <p>
                  The idea behind LogicMines is to connect clients with
                  technical experts directly — cutting down overhead and passing
                  value directly to the <strong>customer and worker</strong>.
                </p>
              </div>
            </div>
          </div>
          <div className='about-highlight-card reveal delay-2'>
            <div className='ch-small'>Our Core Strength</div>
            <div className='ch-big'>
              15<span>+</span> Years
            </div>
            <div className='ch-desc'>
              Proven expertise across web, mobile, cloud, AI and enterprise
              software — delivered by a global team of certified engineers.
            </div>
            <div className='ch-footer'>
              <span>Serving Worldwide</span>
              <span className='flags'>
                <span className='flag'></span>
                <span className='flag'></span>
                <span className='flag'></span>
              </span>
            </div>
          </div>
        </div>
        <div className='about-stats'>
          <div className='about-stat reveal delay-1'>
            <div className='num'>15+</div>
            <div className='lbl'>Years Experience</div>
          </div>
          <div className='about-stat reveal delay-2'>
            <div className='num'>200+</div>
            <div className='lbl'>Global Clients</div>
          </div>
          <div className='about-stat reveal delay-3'>
            <div className='num'>50+</div>
            <div className='lbl'>IT Experts</div>
          </div>
          <div className='about-stat reveal delay-4'>
            <div className='num'>
              24<span className='accent'>/7</span>
            </div>
            <div className='lbl'>Expert Support</div>
          </div>
        </div>
        <div className='about-quote reveal delay-3'>
          <p>
            "Passing value directly to the <span>customer and worker</span> — no
            middlemen, no overhead, just pure expertise."
          </p>
        </div>
      </div>
    </section>
  );
}
