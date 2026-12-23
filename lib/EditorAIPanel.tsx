'use client';

import React, { useState } from 'react';

export default function EditorAIPanel({
  dispatch,
  appState,
  tenantSlug,
  pageSlug,
}: {
  dispatch: any;
  appState: any;
  tenantSlug?: string;
  pageSlug?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runAI = async () => {
    if (!prompt.trim() || loading) return;
    setError(null);
    setLoading(true);

    try {
      const currentData = {
        content: appState?.data?.content || [],
        root: appState?.data?.root || { props: {} },
      };

      const res = await fetch('/api/generate-website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt.trim(), currentData }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI failed');

      if (Array.isArray(data.content) && data.content.length > 0) {
        const merged = data.content
          .filter((item: any) => item?.type !== 'Navbar')
          .map((item: any, i: number) => ({
            ...item,
            props: {
              ...(item.props || {}),
              id: item.props?.id || `${item.type}-${Date.now()}-${i}`,
            },
          }));

        dispatch({
          type: 'setData',
          data: {
            content: merged,
            root: data.root || appState?.data?.root || { props: {} },
          },
        });

        setPrompt('');
        setIsOpen(false);
      } else {
        throw new Error('AI returned empty content');
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ✅ Floating Icon Button — always visible */}
      <button
        type='button'
        onClick={() => setIsOpen(true)}
        title='AI Builder'
        className='fixed right-6 bottom-6 z-[9998] w-14 h-14 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl flex items-center justify-center hover:scale-105 transition-transform'
      >
        <span className='text-2xl'>✨</span>
      </button>

      {/* ✅ Popup Modal */}
      {isOpen && (
        <div
          className='fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center p-4'
          onClick={() => setIsOpen(false)}
        >
          <div
            className='bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className='flex items-center justify-between px-5 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white'>
              <div className='flex items-center gap-2 font-bold'>
                <span>✨</span> AI Builder
                {tenantSlug && (
                  <span className='text-[10px] opacity-80 ml-2'>
                    {tenantSlug}/{pageSlug}
                  </span>
                )}
              </div>
              <button
                type='button'
                onClick={() => setIsOpen(false)}
                className='text-white hover:bg-white/20 rounded px-2 py-1'
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className='p-5 space-y-3'>
              <p className='text-xs text-gray-500 leading-relaxed'>
                Prompt likhein ya apna data paste karein. AI usko HTML rich text
                (headings, bullets, bold) me convert karke editor me set kar
                dega.
              </p>

              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder='Example: "Create 3 Solar AMC packages with rich descriptions"'
                rows={8}
                className='w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:border-indigo-500 resize-none'
                disabled={loading}
                autoFocus
              />

              {error && (
                <div className='p-2 text-xs bg-red-50 border border-red-200 text-red-600 rounded-lg'>
                  {error}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className='p-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-2'>
              <button
                type='button'
                onClick={() => setIsOpen(false)}
                className='px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100'
              >
                Cancel
              </button>
              <button
                type='button'
                onClick={runAI}
                disabled={loading || !prompt.trim()}
                className='px-5 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-1.5'
              >
                {loading ? (
                  <>
                    <span className='animate-spin'>⚙️</span> Generating...
                  </>
                ) : (
                  <>✨ Apply to Editor</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
