'use client';

import React, { useRef, useState, useEffect } from 'react';

export default function RichTextField({
  value = '',
  onChange,
}: {
  value?: string;
  onChange: (val: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [tempHtml, setTempHtml] = useState(value || '');
  const [showAI, setShowAI] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (isOpen && editorRef.current) {
      editorRef.current.innerHTML = tempHtml || '<p><br></p>';
    }
  }, [isOpen]);

  const openModal = () => {
    setTempHtml(value || '');
    setAiPrompt('');
    setAiError(null);
    setShowAI(false);
    setIsOpen(true);
  };

  const handleApply = () => {
    const html = editorRef.current?.innerHTML || '';
    onChange(html);
    setIsOpen(false);
  };

  const handleCancel = () => {
    if (abortControllerRef.current) abortControllerRef.current.abort();
    setIsOpen(false);
  };

  const handleInput = () => {
    const html = editorRef.current?.innerHTML || '';
    setTempHtml(html);
  };

  const exec = (command: string, val?: string) => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    document.execCommand(command, false, val);
    handleInput();
  };

  const setBlock = (tag: 'h2' | 'h3' | 'p') => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    document.execCommand('formatBlock', false, `<${tag}>`);
    handleInput();
  };

  // ✨ AI Generate
  const runAI = async () => {
    if (!aiPrompt.trim() || aiLoading) return;
    setAiError(null);
    setAiLoading(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const res = await fetch('/api/generate-description', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: aiPrompt.trim(),
          currentText: tempHtml,
        }),
        signal: controller.signal,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI failed');

      let html = data.html || '';
      if (!html) throw new Error('AI returned empty HTML');

      // ✅ Agar HTML tags nahi hain toh paragraph wrap karo
      if (!/<[a-z][\s\S]*>/i.test(html)) {
        html = html
          .split('\n')
          .filter((line: string) => line.trim())
          .map((line: string) => `<p>${line.trim()}</p>`)
          .join('');
      }

      setTempHtml(html);
      if (editorRef.current) editorRef.current.innerHTML = html;
      setShowAI(false);
    } catch (err: any) {
      if (err.name === 'AbortError') {
        setAiError('Stopped by user');
      } else {
        setAiError(err.message || 'AI failed');
      }
    } finally {
      setAiLoading(false);
      abortControllerRef.current = null;
    }
  };

  const stopAI = () => {
    if (abortControllerRef.current) abortControllerRef.current.abort();
  };

  return (
    <>
      {/* Preview Box */}
      <div
        onClick={openModal}
        className='w-full min-h-[90px] max-h-[130px] overflow-y-auto border border-gray-300 rounded-lg p-3 bg-white cursor-pointer hover:border-blue-500 transition text-sm'
        dangerouslySetInnerHTML={{
          __html:
            value ||
            '<span class="text-gray-400">Click here to write description...</span>',
        }}
      />

      {/* Modal */}
      {isOpen && (
        <div
          className='fixed inset-0 bg-black/60 flex items-center justify-center p-4'
          style={{ zIndex: 999999 }}
          onClick={handleCancel}
        >
          <div
            className='bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className='flex items-center justify-between px-6 py-4 border-b border-gray-200'>
              <h3 className='text-lg font-bold text-gray-900'>
                Edit Description
              </h3>
              <div className='flex items-center gap-2'>
                <button
                  type='button'
                  onClick={() => setShowAI(!showAI)}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg transition ${
                    showAI
                      ? 'bg-indigo-600 text-white'
                      : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                  }`}
                  title='AI Assistant'
                >
                  ✨
                </button>
                <button
                  type='button'
                  onClick={handleCancel}
                  className='text-gray-500 hover:text-gray-800 text-xl font-bold px-2'
                >
                  ✕
                </button>
              </div>
            </div>

            {/* AI Assistant Box */}
            {showAI && (
              <div className='px-6 py-4 bg-indigo-50 border-b border-indigo-100'>
                <div className='flex items-center justify-between mb-2'>
                  <span className='text-indigo-600 font-bold text-sm'>
                    ✨ AI Assistant
                  </span>
                  <button
                    type='button'
                    onClick={() => setShowAI(false)}
                    className='text-indigo-400 hover:text-indigo-700 text-xs font-medium'
                  >
                    Hide
                  </button>
                </div>

                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder='Example: Create 3 Solar AMC packages with rich descriptions using headings, bullets, and bold text.'
                  rows={5}
                  className='w-full border border-indigo-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-indigo-500 resize-y'
                  disabled={aiLoading}
                />

                <div className='flex items-center justify-between mt-2'>
                  <span className='text-[11px] text-indigo-500'>
                    Tip: Ctrl/Cmd + Enter to generate
                  </span>
                  <div className='flex gap-2'>
                    {aiLoading ? (
                      <button
                        type='button'
                        onClick={stopAI}
                        className='px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-lg hover:bg-red-700 flex items-center gap-1.5'
                      >
                        ⏹ Stop
                      </button>
                    ) : (
                      <button
                        type='button'
                        onClick={runAI}
                        disabled={!aiPrompt.trim()}
                        className='px-5 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-1.5'
                      >
                        ✨ Generate
                      </button>
                    )}
                  </div>
                </div>

                {aiError && (
                  <div className='mt-2 text-xs text-red-600'>{aiError}</div>
                )}
              </div>
            )}

            {/* Toolbar */}
            <div className='flex flex-wrap gap-2 px-6 py-3 bg-gray-50 border-b border-gray-200'>
              <button
                type='button'
                onClick={() => exec('bold')}
                className='px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm font-bold hover:bg-gray-100'
                title='Bold'
              >
                B
              </button>
              <button
                type='button'
                onClick={() => exec('italic')}
                className='px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm italic hover:bg-gray-100'
                title='Italic'
              >
                I
              </button>
              <button
                type='button'
                onClick={() => exec('underline')}
                className='px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm underline hover:bg-gray-100'
                title='Underline'
              >
                U
              </button>
              <span className='w-px bg-gray-300 mx-1' />
              <button
                type='button'
                onClick={() => exec('insertUnorderedList')}
                className='px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100'
              >
                • List
              </button>
              <button
                type='button'
                onClick={() => exec('insertOrderedList')}
                className='px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100'
              >
                1. List
              </button>
              <span className='w-px bg-gray-300 mx-1' />
              <button
                type='button'
                onClick={() => setBlock('h2')}
                className='px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm font-bold hover:bg-gray-100'
              >
                H2
              </button>
              <button
                type='button'
                onClick={() => setBlock('h3')}
                className='px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm font-bold hover:bg-gray-100'
              >
                H3
              </button>
              <button
                type='button'
                onClick={() => setBlock('p')}
                className='px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-100'
              >
                P
              </button>
            </div>

            {/* Editor */}
            <div className='flex-1 overflow-y-auto px-6 py-4'>
              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={handleInput}
                className='w-full min-h-[400px] max-h-[55vh] overflow-y-auto border border-gray-300 rounded-lg p-4 text-base focus:outline-none focus:border-blue-500 prose prose-sm max-w-none
                  [&_h1]:text-2xl [&_h1]:font-extrabold [&_h1]:mt-6 [&_h1]:mb-3
                  [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-5 [&_h2]:mb-2
                  [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mt-4 [&_h3]:mb-2
                  [&_p]:my-2 [&_p]:leading-relaxed
                  [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_ul]:my-2
                  [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-1 [&_ol]:my-2
                  [&_li]:my-1'
                style={{ lineHeight: 1.7 }}
              />
              <p className='text-xs text-gray-500 mt-3'>
                Tip: Text likhein, select karein, phir <strong>B</strong>,{' '}
                <strong>• List</strong>, <strong>H2 / H3</strong>, ya{' '}
                <strong>P</strong> dabayein.
              </p>
            </div>

            {/* Footer */}
            <div className='flex justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50'>
              <button
                type='button'
                onClick={handleCancel}
                className='px-5 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100'
              >
                Cancel
              </button>
              <button
                type='button'
                onClick={handleApply}
                className='px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700'
              >
                Apply / Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
