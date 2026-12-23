'use client';

import { useState, useEffect, useRef } from 'react';

export interface FormField {
  id: string;
  type:
    | 'text'
    | 'email'
    | 'tel'
    | 'number'
    | 'date'
    | 'textarea'
    | 'select'
    | 'checkbox'
    | 'timeslot';
  label: string;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  rows?: number;
  colSpan?: number;

  // ✅ Timeslot extra fields
  openTime?: string;
  closeTime?: string;
  lunchBreak?: string;
  slotDuration?: number;
}

const FIELD_TYPES = [
  { value: 'text', label: 'Text' },
  { value: 'email', label: 'Email' },
  { value: 'tel', label: 'Phone' },
  { value: 'number', label: 'Number' },
  { value: 'date', label: 'Date' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'select', label: 'Select' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'timeslot', label: 'Time Slot' },
];

export default function FormBuilderUI({
  fields,
  onChange,
}: {
  fields: FormField[];
  onChange: (fields: FormField[]) => void;
}) {
  const [localFields, setLocalFields] = useState<FormField[]>(fields || []);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const isInternalChange = useRef(false);

  useEffect(() => {
    if (!isInternalChange.current) {
      setLocalFields(fields || []);
    }
  }, [fields]);

  const updateFields = (newFields: FormField[]) => {
    isInternalChange.current = true;
    setLocalFields(newFields);
    onChange(newFields);
    setTimeout(() => {
      isInternalChange.current = false;
    }, 50);
  };

  const addField = () => {
    const newField: FormField = {
      id: `field-${Date.now()}`,
      type: 'text',
      label: 'New Field',
      required: false,
      placeholder: '',
      colSpan: 1,
    };
    updateFields([...localFields, newField]);
  };

  const removeField = (index: number) => {
    updateFields(localFields.filter((_, i) => i !== index));
  };

  const updateField = (index: number, key: keyof FormField, value: any) => {
    const updated = [...localFields];
    updated[index] = { ...updated[index], [key]: value };
    updateFields(updated);
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const updated = [...localFields];
    const [moved] = updated.splice(draggedIndex, 1);
    updated.splice(index, 0, moved);
    updateFields(updated);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  return (
    <div className='space-y-3'>
      {localFields.map((field, index) => (
        <div
          key={field.id}
          draggable
          onDragStart={() => handleDragStart(index)}
          onDragOver={(e) => handleDragOver(e, index)}
          onDragEnd={handleDragEnd}
          className={`border rounded-lg p-3 bg-white transition ${
            draggedIndex === index
              ? 'opacity-50 border-blue-500'
              : 'border-gray-300'
          }`}
        >
          <div className='flex items-center justify-between mb-2'>
            <div className='flex items-center gap-2'>
              <span className='text-gray-400 cursor-grab'>⋮⋮</span>
              <span className='text-xs font-bold text-gray-500 uppercase'>
                {field.type}
              </span>
            </div>
            <button
              onClick={() => removeField(index)}
              className='text-red-500 hover:text-red-700 text-xs'
            >
              ✕ Remove
            </button>
          </div>

          <div className='grid grid-cols-2 gap-2'>
            <div>
              <label className='text-xs text-gray-500'>Label</label>
              <input
                type='text'
                value={field.label}
                onChange={(e) => updateField(index, 'label', e.target.value)}
                className='w-full border rounded px-2 py-1 text-sm'
              />
            </div>
            <div>
              <label className='text-xs text-gray-500'>Type</label>
              <select
                value={field.type}
                onChange={(e) => updateField(index, 'type', e.target.value)}
                className='w-full border rounded px-2 py-1 text-sm'
              >
                {FIELD_TYPES.map((ft) => (
                  <option key={ft.value} value={ft.value}>
                    {ft.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className='text-xs text-gray-500'>Placeholder</label>
              <input
                type='text'
                value={field.placeholder || ''}
                onChange={(e) =>
                  updateField(index, 'placeholder', e.target.value)
                }
                className='w-full border rounded px-2 py-1 text-sm'
              />
            </div>
            <div>
              <label className='text-xs text-gray-500'>Column Span</label>
              <select
                value={field.colSpan || 1}
                onChange={(e) =>
                  updateField(index, 'colSpan', parseInt(e.target.value))
                }
                className='w-full border rounded px-2 py-1 text-sm'
              >
                <option value={1}>1 Column</option>
                <option value={2}>2 Columns</option>
                <option value={3}>3 Columns</option>
              </select>
            </div>
            <div className='flex items-center gap-2'>
              <input
                type='checkbox'
                checked={field.required || false}
                onChange={(e) =>
                  updateField(index, 'required', e.target.checked)
                }
              />
              <label className='text-xs text-gray-500'>Required</label>
            </div>
            {field.type === 'select' && (
              <div>
                <label className='text-xs text-gray-500'>
                  Options (comma separated)
                </label>
                <input
                  type='text'
                  value={(field.options || []).join(', ')}
                  onChange={(e) =>
                    updateField(
                      index,
                      'options',
                      e.target.value.split(',').map((s) => s.trim()),
                    )
                  }
                  className='w-full border rounded px-2 py-1 text-sm'
                />
              </div>
            )}

            {/* ✅ Timeslot settings — FIXED index + key + value */}
            {field.type === 'timeslot' && (
              <div className='col-span-2 space-y-2 mt-2 border-t pt-2'>
                <div>
                  <label className='text-xs text-gray-500'>Open Time</label>
                  <input
                    type='text'
                    placeholder='9:00 AM'
                    value={field.openTime || '9:00 AM'}
                    onChange={(e) =>
                      updateField(index, 'openTime', e.target.value)
                    }
                    className='w-full border rounded px-2 py-1 text-sm'
                  />
                </div>
                <div>
                  <label className='text-xs text-gray-500'>Close Time</label>
                  <input
                    type='text'
                    placeholder='7:00 PM'
                    value={field.closeTime || '7:00 PM'}
                    onChange={(e) =>
                      updateField(index, 'closeTime', e.target.value)
                    }
                    className='w-full border rounded px-2 py-1 text-sm'
                  />
                </div>
                <div>
                  <label className='text-xs text-gray-500'>
                    Lunch Break (optional)
                  </label>
                  <input
                    type='text'
                    placeholder='1:00 PM - 2:00 PM'
                    value={field.lunchBreak || ''}
                    onChange={(e) =>
                      updateField(index, 'lunchBreak', e.target.value)
                    }
                    className='w-full border rounded px-2 py-1 text-sm'
                  />
                </div>
                <div>
                  <label className='text-xs text-gray-500'>Slot Duration</label>
                  <select
                    value={field.slotDuration || 60}
                    onChange={(e) =>
                      updateField(index, 'slotDuration', Number(e.target.value))
                    }
                    className='w-full border rounded px-2 py-1 text-sm'
                  >
                    <option value={30}>30 minutes</option>
                    <option value={60}>1 hour</option>
                    <option value={120}>2 hours</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}

      <button
        onClick={addField}
        type='button'
        className='w-full border-2 border-dashed border-gray-300 rounded-lg py-2 text-sm text-gray-500 hover:border-blue-500 hover:text-blue-500 transition'
      >
        + Add Field
      </button>
    </div>
  );
}
