'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { updateSite } from '../../actions';

export default function SettingsForm({
  tenantId,
  initialName,
  initialSlug,
  initialLogo,
  initialNavBg,
  initialNavText,
}: {
  tenantId: string;
  initialName: string;
  initialSlug: string;
  initialLogo: string;
  initialNavBg: string;
  initialNavText: string;
}) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [slug, setSlug] = useState(initialSlug);
  const [logo, setLogo] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState(initialLogo);
  const [navBg, setNavBg] = useState(initialNavBg);
  const [navText, setNavText] = useState(initialNavText);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug) {
      setSaving(false);
      return alert('Name and slug required');
    }

    setSaving(true);

    const formData = new FormData();
    formData.append('tenantId', tenantId);
    formData.append('name', name);
    formData.append('slug', slug.toLowerCase().replace(/[^a-z0-9-]/g, ''));
    if (logo) formData.append('logo', logo);
    formData.append('navBg', navBg);
    formData.append('navText', navText);

    try {
      await updateSite(formData);
      window.location.href = '/dashboard?updated=true';
    } catch (err: any) {
      console.error('❌ Save failed:', err);
      alert(err?.message || 'Failed to update site');
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className='bg-white rounded-3xl shadow-2xl shadow-slate-200/60 border border-slate-200 overflow-hidden'
    >
      <div className='p-8 md:p-10 space-y-7'>
        {/* Website Name */}
        <div>
          <label className='block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2'>
            Website Name
          </label>
          <input
            type='text'
            value={name}
            onChange={(e) => setName(e.target.value)}
            className='w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition'
            required
            disabled={saving}
          />
        </div>

        {/* Site URL (path-based) */}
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
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className='flex-1 px-4 py-3 text-slate-900 focus:outline-none'
              required
              disabled={saving}
            />
            <span className='bg-slate-50 border-l border-slate-200 px-4 py-3 text-slate-500 font-medium text-sm flex items-center whitespace-nowrap'>
              /home
            </span>
          </div>
          <p className='text-xs text-slate-400 mt-1.5'>
            Your site is live at{' '}
            <span className='font-mono text-slate-600'>
              weblogic-ymhx.onrender.com/sites/{slug || 'your-site'}/home
            </span>
          </p>
        </div>

        {/* Logo */}
        <div>
          <label className='block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2'>
            Website Logo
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
                    {logo ? logo.name : 'Click to upload new logo'}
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
                  if (file) setLogoPreview(URL.createObjectURL(file));
                }}
                className='hidden'
                disabled={saving}
              />
            </label>

            {logoPreview && (
              <div className='w-20 h-20 flex-shrink-0 border border-slate-200 rounded-xl bg-slate-50 p-2 flex items-center justify-center'>
                <img
                  src={logoPreview}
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
                disabled={saving}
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
                disabled={saving}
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
              {logoPreview ? (
                <img
                  src={logoPreview}
                  alt='logo'
                  className='h-6 w-auto object-contain'
                />
              ) : (
                <span className='font-bold text-sm'>
                  {name || 'Your Brand'}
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

        {/* Actions */}
        <div className='flex gap-3 pt-2'>
          <button
            type='button'
            onClick={() => router.push('/dashboard')}
            className='w-1/3 py-3.5 border border-slate-300 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition'
            disabled={saving}
          >
            CANCEL
          </button>
          <button
            type='submit'
            className='w-2/3 py-3.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2 disabled:opacity-70'
            disabled={saving}
          >
            {saving ? (
              <>
                <span className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin' />
                Saving...
              </>
            ) : (
              'SAVE CHANGES'
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
