import React from 'react';

export default function Everything() {
  return (
    <section className='everything-section'>
      <div className='container'>
        <div className='everything-header'>
          <div className='everything-title'>
            <h2>
              Everything you need
              <br />
              on one platform
            </h2>
          </div>
          <div className='everything-desc'>
            <p>
              Power your day-to-day with all the tools and guidance you need to
              manage your business.
            </p>
          </div>
        </div>
        <div className='everything-grid'>
          <div className='everything-card'>
            <h3>Website Editing</h3>
            <p>Easily customize every aspect of your site.</p>
            <div className='everything-card-img img-1'></div>
          </div>
          <div className='everything-card'>
            <h3>
              Design
              <br />
              Intelligence
            </h3>
            <p>Use our exclusive AI-powered technology.</p>
            <div className='everything-card-img img-2'></div>
          </div>
          <div className='everything-card everything-card-dark'>
            <div className='gmail-icon'>
              <svg viewBox='0 0 24 24'>
                <path
                  fill='#EA4335'
                  d='M22.56 7.16v9.68c0 .97-.79 1.76-1.76 1.76h-3.12V12l-5.68 4.26L6.32 12v6.6H3.2c-.97 0-1.76-.79-1.76-1.76V7.16c0-1.13.64-2.13 1.65-2.56.4-.17.87-.12 1.25.11L12 9.75l7.66-5.04c.38-.23.85-.28 1.25-.11 1.01.43 1.65 1.43 1.65 2.56z'
                />
              </svg>
            </div>
            <h3>Business Email</h3>
            <p>Make a lasting impression with a custom email address.</p>
          </div>
          <div className='everything-card'>
            <h3>Domains</h3>
            <p>Get a unique domain name.</p>
            <div className='everything-card-img img-4'></div>
          </div>
        </div>
      </div>
    </section>
  );
}
