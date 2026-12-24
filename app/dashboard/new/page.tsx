'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createSite } from './actions';

type Step = 'choice' | 'details';

export default function NewSiteWizard() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('choice');
  const [siteName, setSiteName] = useState('');
  const [subdomain, setSubdomain] = useState('');
  const [logo, setLogo] = useState<File | null>(null);
  const [navBg, setNavBg] = useState('#111827');
  const [navText, setNavText] = useState('#ffffff');
  const [isPublishing, setIsPublishing] = useState(false);

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteName || !subdomain) {
      return alert('Please fill Website Name and Subdomain');
    }
    setIsPublishing(true);
    const formData = new FormData();
    formData.append('name', siteName);
    formData.append('slug', subdomain.toLowerCase().replace(/[^a-z0-9-]/g, ''));
    if (logo) formData.append('logo', logo);
    formData.append('navBg', navBg);
    formData.append('navText', navText);

    try {
      await createSite(formData);
      router.push('/dashboard');
    } catch (err: any) {
      alert(err.message || 'Something went wrong');
      setIsPublishing(false);
    }
  };

  return (
    <div className='min-h-screen bg-[#F7F8FC] text-slate-900 flex flex-col'>
      {/* Top Bar */}
      <div className='flex justify-between items-center p-6 md:px-10 border-b border-slate-200/70 bg-white/80 backdrop-blur'>
        <div className='font-extrabold text-lg tracking-[0.2em] text-slate-900'>
          MYPLATFORM
        </div>
        <button
          onClick={() => router.push('/dashboard')}
          className='text-xs font-bold text-slate-500 hover:text-slate-900 transition uppercase tracking-wider'
          disabled={isPublishing}
        >
          Cancel
        </button>
      </div>

      <div className='flex-1 flex items-center justify-center p-6'>
        {/* ===== STEP 1: CHOICE ===== */}
        {step === 'choice' && (
          <div className='max-w-4xl w-full'>
            <div className='text-center mb-12'>
              <div className='inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full mb-4 border border-indigo-100'>
                <span className='w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse' />
                Step 1 of 2
              </div>
              <h1 className='text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight'>
                How would you like to get started?
              </h1>
              <p className='text-slate-500 mt-4 text-base max-w-xl mx-auto'>
                Choose a starting point — you can always customize everything
                later.
              </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              {/* Option 1: AI Website Builder */}
              <button
                onClick={() => setStep('details')}
                className='group relative bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-300 transition-all duration-300 text-left'
              >
                <div className='relative h-56 bg-slate-100 overflow-hidden'>
                  <img
                    src='https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800'
                    alt='AI Website Builder'
                    className='absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-85 group-hover:scale-105 transition duration-700'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent' />

                  <div className='absolute top-4 left-4 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 shadow-sm'>
                    <span className='w-1.5 h-1.5 rounded-full bg-indigo-600' />
                    AI Powered
                  </div>

                  <div className='absolute bottom-4 left-4 right-4'>
                    <div className='text-white font-extrabold text-xl tracking-tight'>
                      AI Website Builder
                    </div>
                    <div className='text-white/80 text-xs mt-0.5'>
                      Generate pages with a prompt
                    </div>
                  </div>
                </div>

                <div className='p-5 flex items-center justify-between'>
                  <div>
                    <div className='font-extrabold text-slate-900 text-base group-hover:text-indigo-600 transition'>
                      Build a Website
                    </div>
                    <div className='text-xs text-slate-500 mt-0.5'>
                      Fastest way to launch
                    </div>
                  </div>
                  <div className='w-10 h-10 rounded-full bg-slate-900 group-hover:bg-indigo-600 text-white flex items-center justify-center transition-colors'>
                    <svg
                      className='w-4 h-4 group-hover:translate-x-0.5 transition-transform'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2.5}
                        d='M13 7l5 5m0 0l-5 5m5-5H6'
                      />
                    </svg>
                  </div>
                </div>
              </button>

              {/* Option 2: Professional Templates */}
              <button
                onClick={() => setStep('details')}
                className='group relative bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-300 transition-all duration-300 text-left'
              >
                <div className='relative h-56 bg-slate-100 overflow-hidden'>
                  <img
                    src='https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800'
                    alt='Templates'
                    className='absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-85 group-hover:scale-105 transition duration-700'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent' />

                  <div className='absolute top-4 left-4 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-orange-600 shadow-sm'>
                    <span className='w-1.5 h-1.5 rounded-full bg-orange-500' />
                    Ready to Use
                  </div>

                  <div className='absolute bottom-4 left-4 right-4'>
                    <div className='text-white font-extrabold text-xl tracking-tight'>
                      Professional Templates
                    </div>
                    <div className='text-white/80 text-xs mt-0.5'>
                      Handcrafted by our designers
                    </div>
                  </div>
                </div>

                <div className='p-5 flex items-center justify-between'>
                  <div>
                    <div className='font-extrabold text-slate-900 text-base group-hover:text-orange-600 transition'>
                      Choose a Template
                    </div>
                    <div className='text-xs text-slate-500 mt-0.5'>
                      Start with a beautiful base
                    </div>
                  </div>
                  <div className='w-10 h-10 rounded-full bg-slate-900 group-hover:bg-orange-500 text-white flex items-center justify-center transition-colors'>
                    <svg
                      className='w-4 h-4 group-hover:translate-x-0.5 transition-transform'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2.5}
                        d='M13 7l5 5m0 0l-5 5m5-5H6'
                      />
                    </svg>
                  </div>
                </div>
              </button>
            </div>

            {/* Footer hint */}
            <div className='mt-10 text-center'>
              <p className='text-xs text-slate-400'>
                You can switch between AI and templates anytime in the editor.
              </p>
            </div>
          </div>
        )}

        {/* ===== STEP 2: FINAL DETAILS ===== */}
        {step === 'details' && (
          <div className='w-full max-w-2xl bg-white rounded-3xl shadow-2xl shadow-slate-200/60 border border-slate-200 overflow-hidden'>
            <div className='px-8 md:px-10 pt-8 pb-6 border-b border-slate-100'>
              <div className='inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full mb-3 border border-indigo-100'>
                <span className='w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse' />
                Step 2 of 2
              </div>
              <h1 className='text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900'>
                Final Details
              </h1>
              <p className='text-slate-500 text-sm mt-1'>
                Give your new website a name, URL, and a personal touch.
              </p>
            </div>

            <form onSubmit={handleFinish} className='p-8 md:p-10 space-y-7'>
              {/* Website Name */}
              <div>
                <label className='block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2'>
                  Website Name
                </label>
                <input
                  type='text'
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  placeholder='e.g. Design Brand'
                  className='w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition'
                  required
                  disabled={isPublishing}
                />
              </div>

              {/* Site URL (path based) */}
              <div>
                <label className='block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2'>
                  Site URL
                </label>
                <div className='flex rounded-xl border border-slate-300 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500/30 focus-within:border-indigo-500 transition'>
                  <span className='bg-slate-50 border-r border-slate-200 px-4 py-3 text-slate-500 font-medium text-sm flex items-center whitespace-nowrap'>
                    /sites/
                  </span>
                  <input
                    type='text'
                    value={subdomain}
                    onChange={(e) => setSubdomain(e.target.value)}
                    placeholder='design-brand'
                    className='flex-1 px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none'
                    required
                    disabled={isPublishing}
                  />
                  <span className='bg-slate-50 border-l border-slate-200 px-4 py-3 text-slate-500 font-medium text-sm flex items-center whitespace-nowrap'>
                    /home
                  </span>
                </div>
                <p className='text-xs text-slate-400 mt-1.5'>
                  Your site will be live at{' '}
                  <span className='font-mono text-slate-600'>
                    weblogic-ymhx.onrender.com/sites/
                    {subdomain || 'your-site'}/home
                  </span>
                </p>
              </div>

              {/* Website Logo */}
              <div>
                <label className='block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2'>
                  Website Logo{' '}
                  <span className='text-slate-400 font-normal normal-case'>
                    (Optional)
                  </span>
                </label>
                <div className='flex items-center gap-4'>
                  <label className='flex-1 cursor-pointer'>
                    <div className='border-2 border-dashed border-slate-300 rounded-xl p-4 hover:border-indigo-400 hover:bg-indigo-50/40 transition text-center'>
                      <div className='flex flex-col items-center gap-1'>
                        <svg
                          className='w-6 h-6 text-slate-400'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={1.8}
                            d='M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12'
                          />
                        </svg>
                        <span className='text-xs font-semibold text-slate-600'>
                          {logo ? logo.name : 'Click to upload logo'}
                        </span>
                        <span className='text-[10px] text-slate-400'>
                          PNG or JPG · Max 2MB
                        </span>
                      </div>
                    </div>
                    <input
                      type='file'
                      accept='image/png, image/jpeg'
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        if (file && file.size > 2 * 1024 * 1024) {
                          alert('Max 2MB allowed');
                          return;
                        }
                        setLogo(file);
                      }}
                      className='hidden'
                      disabled={isPublishing}
                    />
                  </label>

                  {logo && (
                    <div className='w-20 h-20 flex-shrink-0 border border-slate-200 rounded-xl bg-slate-50 p-2 flex items-center justify-center'>
                      <img
                        src={URL.createObjectURL(logo)}
                        alt='Logo preview'
                        className='max-w-full max-h-full object-contain'
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Colors */}
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                <div>
                  <label className='block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2'>
                    Navbar Background
                  </label>
                  <div className='flex items-center gap-3 border border-slate-300 rounded-xl p-2'>
                    <input
                      type='color'
                      value={navBg}
                      onChange={(e) => setNavBg(e.target.value)}
                      className='w-12 h-10 rounded-lg cursor-pointer border-0 bg-transparent'
                      disabled={isPublishing}
                    />
                    <span className='text-sm font-mono text-slate-600 uppercase'>
                      {navBg}
                    </span>
                  </div>
                </div>

                <div>
                  <label className='block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2'>
                    Navbar Text
                  </label>
                  <div className='flex items-center gap-3 border border-slate-300 rounded-xl p-2'>
                    <input
                      type='color'
                      value={navText}
                      onChange={(e) => setNavText(e.target.value)}
                      className='w-12 h-10 rounded-lg cursor-pointer border-0 bg-transparent'
                      disabled={isPublishing}
                    />
                    <span className='text-sm font-mono text-slate-600 uppercase'>
                      {navText}
                    </span>
                  </div>
                </div>
              </div>

              {/* Live preview */}
              <div>
                <p className='text-xs font-bold uppercase tracking-wider text-slate-500 mb-2'>
                  Live Preview
                </p>
                <div
                  className='rounded-xl px-5 py-3 flex items-center justify-between border border-slate-200 shadow-sm'
                  style={{ backgroundColor: navBg, color: navText }}
                >
                  <div className='flex items-center gap-2'>
                    {logo ? (
                      <img
                        src={URL.createObjectURL(logo)}
                        alt='logo'
                        className='h-6 w-auto object-contain'
                      />
                    ) : (
                      <span className='font-bold text-sm'>
                        {siteName || 'Your Brand'}
                      </span>
                    )}
                  </div>
                  <div className='flex gap-4 text-xs font-semibold'>
                    <span>Home</span>
                    <span>About</span>
                    <span>Contact</span>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className='flex gap-3 pt-2'>
                <button
                  type='button'
                  onClick={() => setStep('choice')}
                  className='w-1/3 py-3.5 border border-slate-300 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition'
                  disabled={isPublishing}
                >
                  BACK
                </button>
                <button
                  type='submit'
                  className='w-2/3 py-3.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed'
                  disabled={isPublishing}
                >
                  {isPublishing ? (
                    <>
                      <span className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin' />
                      Publishing...
                    </>
                  ) : (
                    'PUBLISH SITE'
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Publishing overlay */}
      {isPublishing && (
        <div className='fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center'>
          <div className='bg-white rounded-2xl p-10 max-w-sm w-full mx-4 text-center shadow-2xl'>
            <div className='w-16 h-16 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-6' />
            <h2 className='text-xl font-bold text-black mb-2'>
              Publishing your site...
            </h2>
            <p className='text-sm text-slate-500'>
              Setting up pages, applying colors, and launching your website.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
