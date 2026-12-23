'use client';

import { useState } from 'react';

interface FormField {
  id?: string;
  type: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  rows?: number;
  colSpan?: number;
}

export default function FormRenderer({
  fields,
  buttonText = 'Submit',
  successMessage = 'Thank you!',
  formTitle = 'Contact Form',
  labelTypo,
  inputTypo,
  buttonTypo,
  submitBgColor = '#000000',
  submitTextColor = '#ffffff',
  columns = 1,
}: any) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (label: string, value: any) => {
    setFormData((prev) => ({ ...prev, [label]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      // ✅ Tenant slug from URL (e.g., logicplanner.localhost:3000 → logicplanner)
      const tenantSlug =
        typeof window !== 'undefined'
          ? window.location.hostname.split('.')[0]
          : '';

      const res = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formTitle,
          fields: formData,
          tenantSlug, // ✅ pass tenant slug
        }),
      });

      if (!res.ok) throw new Error('Submission failed');

      setSubmitted(true);
      setFormData({});
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className='bg-green-50 border border-green-200 rounded-xl p-6 text-center'>
        <div className='text-4xl mb-2'>✅</div>
        <p className='text-green-700 font-semibold'>{successMessage}</p>
      </div>
    );
  }

  const gridClass =
    columns === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-4'
      : columns === 3
        ? 'grid grid-cols-1 md:grid-cols-3 gap-4'
        : 'grid grid-cols-1 gap-4';

  const getColSpan = (span?: number) => {
    if (!span || span === 1) return '';
    if (span === 2) return 'md:col-span-2';
    if (span === 3) return 'md:col-span-3';
    return '';
  };

  return (
    <form onSubmit={handleSubmit} className='space-y-4'>
      <div className={gridClass}>
        {fields?.map((field: FormField, index: number) => (
          <div key={field.id || index} className={getColSpan(field.colSpan)}>
            <label
              className={`block mb-1 ${
                labelTypo?.className || 'text-sm font-medium text-gray-700'
              }`}
              style={labelTypo?.style}
            >
              {field.label}
              {field.required && <span className='text-red-500 ml-1'>*</span>}
            </label>

            {field.type === 'textarea' ? (
              <textarea
                required={field.required}
                placeholder={field.placeholder}
                rows={field.rows || 4}
                onChange={(e) => handleChange(field.label, e.target.value)}
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  inputTypo?.className || ''
                }`}
                style={inputTypo?.style}
              />
            ) : field.type === 'select' ? (
              <select
                required={field.required}
                onChange={(e) => handleChange(field.label, e.target.value)}
                className={`w-full border p-3 rounded-lg ${
                  inputTypo?.className || ''
                }`}
                style={inputTypo?.style}
              >
                <option value=''>Select...</option>
                {field.options?.map((opt: string, i: number) => (
                  <option key={i} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : field.type === 'checkbox' ? (
              <div className='flex items-center gap-2'>
                <input
                  type='checkbox'
                  required={field.required}
                  onChange={(e) => handleChange(field.label, e.target.checked)}
                  className='w-4 h-4'
                />
                <span className='text-sm text-gray-600'>Yes</span>
              </div>
            ) : (
              <input
                type={field.type}
                required={field.required}
                placeholder={field.placeholder}
                onChange={(e) => handleChange(field.label, e.target.value)}
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  inputTypo?.className || ''
                }`}
                style={inputTypo?.style}
              />
            )}
          </div>
        ))}
      </div>

      {error && (
        <div className='bg-red-50 border border-red-200 rounded-lg p-3 text-red-600 text-sm'>
          ❌ {error}
        </div>
      )}

      <button
        type='submit'
        disabled={submitting}
        className={`w-full font-bold py-3 rounded-lg hover:opacity-90 transition disabled:opacity-50 ${
          buttonTypo?.className || ''
        }`}
        style={{
          ...buttonTypo?.style,
          backgroundColor: submitBgColor,
          color: submitTextColor,
        }}
      >
        {submitting ? 'Submitting...' : buttonText}
      </button>
    </form>
  );
}
