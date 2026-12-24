// lib/FormFlowEmbed.tsx
'use client';

import { useEffect, useRef } from 'react';

interface FormFlowEmbedProps {
  formId?: string;
}

export default function FormFlowEmbed({
  formId = 'managerFinalApproval',
}: FormFlowEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !formId) return;

    const uniqueId = `formflow-${formId}-${Math.random().toString(36).slice(2, 8)}`;
    container.id = uniqueId;
    container.innerHTML = '';

    const initForm = () => {
      // @ts-ignore
      if (window.FormFlow && typeof window.FormFlow.render === 'function') {
        try {
          // @ts-ignore
          window.FormFlow.render(`#${uniqueId}`, {
            form: formId,
          });
        } catch (err) {
          console.error('FormFlow render error:', err);
        }
      }
    };

    // @ts-ignore
    if (window.FormFlow) {
      initForm();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://logicflow.logicmines.in/embed.js"]',
      );

      if (existingScript) {
        existingScript.addEventListener('load', initForm);
      } else {
        const script = document.createElement('script');
        script.src = 'https://logicflow.logicmines.in/embed.js';
        script.async = true;
        script.onload = initForm;
        document.body.appendChild(script);
      }
    }
  }, [formId]);

  return (
    <div className='w-full py-8 px-4 flex justify-center'>
      {/* Yahan max-w-4xl se width control hoti hai */}
      <div ref={containerRef} className='w-full max-w-4xl mx-auto' />
    </div>
  );
}
