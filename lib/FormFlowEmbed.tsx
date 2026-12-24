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

    // Har baar unique ID banayein taaki re-render par conflict na ho
    const uniqueId = `formflow-${formId}-${Math.random().toString(36).slice(2, 8)}`;
    container.id = uniqueId;
    container.innerHTML = ''; // purana content clear karein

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

    // Agar script pehle se loaded hai toh seedha render karein
    // @ts-ignore
    if (window.FormFlow) {
      initForm();
    } else {
      // Warna script load karein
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
    <div
      ref={containerRef}
      className='w-full min-h-[300px] py-6 flex justify-center'
    />
  );
}
