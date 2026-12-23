'use client';

import { useSearchParams, useParams, useRouter } from 'next/navigation';
import { useState, Suspense } from 'react';
import { startPayment } from '@/lib/pay';

function AMCBookForm() {
  const params = useSearchParams();
  const { tenantSlug } = useParams();
  const router = useRouter();

  const planName = params.get('plan') || 'Standard';
  const durationMonths = Number(params.get('months') || 1);
  const amount = Number(params.get('price') || 0);

  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState<'ONLINE' | 'COD'>('ONLINE');
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    address: '',
    notes: '',
  });

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/amc/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantSlug,
          planName,
          durationMonths,
          amount,
          ...form,
        }),
      });

      // Safe parsing — agar JSON na ho to readable error do
      const text = await res.text();
      let booking;
      try {
        booking = text ? JSON.parse(text) : {};
      } catch {
        throw new Error(`Server error (${res.status}): ${text.slice(0, 100)}`);
      }

      if (!res.ok) throw new Error(booking.error || `Failed: ${res.status}`);

      await startPayment({
        tenantSlug: String(tenantSlug),
        amount,
        sourceType: 'AMC_BOOKING',
        sourceId: booking.bookingId,
        method,
        metadata: {
          title: `Solar AMC - ${planName}`,
          description: `${durationMonths} Month(s)`,
        },
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        customerPhone: form.customerPhone,
        onSuccess: () => {
          router.push(`/amc-success?bookingId=${booking.bookingId}`);
        },
        onFailure: (err) => {
          alert(err.message || 'Payment failed');
          setLoading(false);
        },
      });
    } catch (err: any) {
      alert(err.message);
      setLoading(false);
    }
  };

  return (
    <div className='max-w-xl mx-auto p-6'>
      <div className='bg-white rounded-2xl shadow-xl border p-8'>
        <h1 className='text-2xl font-bold mb-2'>Solar AMC Booking</h1>
        <p className='text-gray-600 mb-6'>
          {planName} Plan — {durationMonths} Month(s) — ₹
          {amount.toLocaleString('en-IN')}
        </p>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <input
            name='customerName'
            placeholder='Full Name'
            required
            value={form.customerName}
            onChange={handleChange}
            className='w-full border p-3 rounded-lg'
          />
          <input
            name='customerPhone'
            placeholder='Phone'
            required
            value={form.customerPhone}
            onChange={handleChange}
            className='w-full border p-3 rounded-lg'
          />
          <input
            name='customerEmail'
            type='email'
            placeholder='Email'
            required
            value={form.customerEmail}
            onChange={handleChange}
            className='w-full border p-3 rounded-lg'
          />
          <textarea
            name='address'
            placeholder='Installation Address'
            required
            value={form.address}
            onChange={handleChange}
            className='w-full border p-3 rounded-lg'
          />
          <textarea
            name='notes'
            placeholder='Notes (optional)'
            value={form.notes}
            onChange={handleChange}
            className='w-full border p-3 rounded-lg'
          />

          <div className='flex gap-4'>
            <label className='flex items-center gap-2'>
              <input
                type='radio'
                checked={method === 'ONLINE'}
                onChange={() => setMethod('ONLINE')}
              />{' '}
              Pay Online
            </label>
            <label className='flex items-center gap-2'>
              <input
                type='radio'
                checked={method === 'COD'}
                onChange={() => setMethod('COD')}
              />{' '}
              Cash / Offline (COD)
            </label>
          </div>

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-black text-white font-bold py-3 rounded-lg disabled:opacity-50'
          >
            {loading
              ? 'Processing...'
              : method === 'COD'
                ? 'Confirm Booking'
                : `Pay ₹${amount.toLocaleString('en-IN')} & Book`}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AMCBookPage() {
  return (
    <Suspense fallback={<div className='p-10 text-center'>Loading...</div>}>
      <AMCBookForm />
    </Suspense>
  );
}
