'use client';

import React, { useState } from 'react';

export default function BusinessHoursUI({
  days,
  openTime,
  closeTime,
  slotDuration,
  lunchBreak,
  emergencyNote,
  timezone,
  enableBooking,
  bookingTitle,
  bookingSubtitle,
  bookingButtonText,
  title,
  subtitle,
  bgColor,
  titleStyle,
  subtitleStyle,
  dayStyle,
  timeStyle,
  dayClassName,
  timeClassName,
}: any) {
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  // Build time slots
  const buildSlots = () => {
    const parseTime = (t: string) => {
      const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (!m) return 9 * 60;
      let h = parseInt(m[1]);
      const min = parseInt(m[2]);
      if (m[3].toUpperCase() === 'PM' && h !== 12) h += 12;
      if (m[3].toUpperCase() === 'AM' && h === 12) h = 0;
      return h * 60 + min;
    };
    const fmt = (mins: number) => {
      const h = Math.floor(mins / 60);
      const m = mins % 60;
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 || 12;
      return `${h12}:${m.toString().padStart(2, '0')} ${ampm}`;
    };
    const start = parseTime(openTime || '9:00 AM');
    const end = parseTime(closeTime || '7:00 PM');
    const step = parseInt(slotDuration || '60');
    const slots: string[] = [];
    for (let m = start; m + step <= end; m += step) {
      slots.push(`${fmt(m)} - ${fmt(m + step)}`);
    }
    return slots;
  };

  const availableSlots = buildSlots();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDay || !selectedSlot || !name || !phone) {
      alert('Please fill name, phone, day and slot.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          day: selectedDay,
          slot: selectedSlot,
          name,
          phone,
          email,
          message,
        }),
      });
      if (!res.ok) throw new Error('Booking failed');
      setSuccess(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setSelectedDay('');
      setSelectedSlot('');
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-full py-16 px-4' style={{ backgroundColor: bgColor }}>
      <div className='max-w-4xl mx-auto'>
        {title && (
          <h2
            className={`${titleStyle?.className || ''} mb-3`}
            style={titleStyle?.style}
          >
            {title}
          </h2>
        )}
        {subtitle && (
          <p
            className={`${subtitleStyle?.className || ''} mb-10`}
            style={subtitleStyle?.style}
          >
            {subtitle}
          </p>
        )}

        {/* Working Hours Card */}
        <div className='bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-10'>
          {days.map((day: any) => {
            const isToday = today === day.name;
            return (
              <div
                key={day.name}
                className={`flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-b-0 ${
                  isToday ? 'bg-orange-50' : ''
                }`}
              >
                <div className='flex items-center gap-3'>
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      day.open ? 'bg-green-500' : 'bg-red-400'
                    }`}
                  />
                  <span className={dayClassName} style={dayStyle}>
                    {day.name}
                    {isToday && (
                      <span className='ml-2 text-xs font-bold text-orange-600'>
                        (Today)
                      </span>
                    )}
                  </span>
                </div>
                <span className={timeClassName} style={timeStyle}>
                  {day.open ? `${openTime} – ${closeTime}` : 'Closed'}
                </span>
              </div>
            );
          })}

          {lunchBreak && (
            <div className='flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-100'>
              <span className={dayClassName} style={dayStyle}>
                Lunch Break
              </span>
              <span className={timeClassName} style={timeStyle}>
                {lunchBreak}
              </span>
            </div>
          )}
        </div>

        {/* Emergency Note */}
        {emergencyNote && (
          <div className='mb-10 bg-orange-50 border border-orange-200 rounded-xl px-5 py-4 flex items-center gap-3'>
            <span className='w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse' />
            <p className='text-sm font-medium text-orange-800'>
              {emergencyNote}
            </p>
          </div>
        )}

        {/* Booking Form */}
        {enableBooking && (
          <div className='bg-white rounded-2xl shadow-xl border border-gray-100 p-8'>
            <h3 className='text-2xl font-extrabold text-gray-900 mb-2'>
              {bookingTitle}
            </h3>
            <p className='text-sm text-gray-500 mb-8'>{bookingSubtitle}</p>

            {success ? (
              <div className='bg-green-50 border border-green-200 rounded-xl p-6 text-center'>
                <div className='text-4xl mb-2'>✅</div>
                <p className='text-green-700 font-semibold'>
                  Booking confirmed! We will contact you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className='space-y-5'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                  <div>
                    <label className='block text-sm font-semibold text-gray-700 mb-1'>
                      Name *
                    </label>
                    <input
                      type='text'
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className='w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-semibold text-gray-700 mb-1'>
                      Phone *
                    </label>
                    <input
                      type='tel'
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className='w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-semibold text-gray-700 mb-1'>
                      Email
                    </label>
                    <input
                      type='email'
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className='w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-semibold text-gray-700 mb-1'>
                      Day *
                    </label>
                    <select
                      value={selectedDay}
                      onChange={(e) => setSelectedDay(e.target.value)}
                      required
                      className='w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black'
                    >
                      <option value=''>Select day</option>
                      {days
                        .filter((d: any) => d.open)
                        .map((d: any) => (
                          <option key={d.name} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div className='md:col-span-2'>
                    <label className='block text-sm font-semibold text-gray-700 mb-1'>
                      Time Slot *
                    </label>
                    <select
                      value={selectedSlot}
                      onChange={(e) => setSelectedSlot(e.target.value)}
                      required
                      className='w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black'
                    >
                      <option value=''>Select slot</option>
                      {availableSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className='md:col-span-2'>
                    <label className='block text-sm font-semibold text-gray-700 mb-1'>
                      Message
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={3}
                      className='w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black'
                    />
                  </div>
                </div>
                <button
                  className={`w-full py-3 rounded-xl font-bold text-sm transition ${
                    plan.popular
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  Book Now →
                </button>
              </form>
            )}
          </div>
        )}

        {timezone && (
          <p className='mt-4 text-center text-xs text-gray-400'>
            All times are in {timezone}
          </p>
        )}
      </div>
    </div>
  );
}
