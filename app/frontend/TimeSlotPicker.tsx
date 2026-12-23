'use client';

import React, { useMemo } from 'react';

function parseTime(t: string): number {
  const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!m) return 9 * 60;
  let h = parseInt(m[1]);
  const min = parseInt(m[2]);
  if (m[3].toUpperCase() === 'PM' && h !== 12) h += 12;
  if (m[3].toUpperCase() === 'AM' && h === 12) h = 0;
  return h * 60 + min;
}

function fmt(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${m.toString().padStart(2, '0')} ${ampm}`;
}

export default function TimeSlotPicker({
  days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  openTime = '9:00 AM',
  closeTime = '7:00 PM',
  slotDuration = 60,
  lunchBreak = '',
  value = { day: '', slot: '' },
  onChange,
  labelDay = 'Select Day',
  labelSlot = 'Select Time Slot',
}: {
  days?: string[];
  openTime?: string;
  closeTime?: string;
  slotDuration?: number;
  lunchBreak?: string;
  value?: { day: string; slot: string };
  onChange?: (v: { day: string; slot: string }) => void;
  labelDay?: string;
  labelSlot?: string;
}) {
  const slots = useMemo(() => {
    const start = parseTime(openTime);
    const end = parseTime(closeTime);
    const lunch = lunchBreak
      ? lunchBreak.split('-').map((x) => parseTime(x.trim()))
      : null;

    const list: string[] = [];
    for (let m = start; m + slotDuration <= end; m += slotDuration) {
      if (lunch && m < lunch[1] && m + slotDuration > lunch[0]) continue;
      list.push(`${fmt(m)} - ${fmt(m + slotDuration)}`);
    }
    return list;
  }, [openTime, closeTime, slotDuration, lunchBreak]);

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
      <div>
        <label className='block text-sm font-medium text-gray-700 mb-1'>
          {labelDay}
        </label>
        <select
          value={value.day}
          onChange={(e) =>
            onChange?.({ day: e.target.value, slot: value.slot })
          }
          className='w-full border border-gray-200 rounded-lg px-4 py-3 text-sm'
        >
          <option value=''>Choose day…</option>
          {days.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className='block text-sm font-medium text-gray-700 mb-1'>
          {labelSlot}
        </label>
        <select
          value={value.slot}
          onChange={(e) => onChange?.({ day: value.day, slot: e.target.value })}
          className='w-full border border-gray-200 rounded-lg px-4 py-3 text-sm'
        >
          <option value=''>Choose time…</option>
          {slots.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
