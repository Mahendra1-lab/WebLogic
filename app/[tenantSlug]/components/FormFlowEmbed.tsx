'use client';

import { useEffect, useRef } from 'react';

interface FormFlowEmbedProps {
  formId?: string;
}

export default function FormFlowEmbed({
  formId = 'managerFinalApproval',
}: FormFlowEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const container = containerRef.current;
    if (!container || !formId) return;

    // Script load karein
    const script = document.createElement('script');
    script.src = 'https://logicflow.logicmines.in/embed.js';
    script.async = true;

    script.onload = () => {
      // @ts-ignore
      if (window.FormFlow) {
        // @ts-ignore
        // Sahi API: createWidget(element, slug, options)
        window.FormFlow.createWidget(container, formId, {
          mode: 'inline',
        });
      }
    };

    document.body.appendChild(script);

    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      initialized.current = false;
    };
  }, [formId]);

  return <div ref={containerRef} className='w-full min-h-[400px]' />;
}
