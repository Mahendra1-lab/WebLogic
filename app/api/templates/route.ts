import { NextResponse } from 'next/server';
import { templatesData } from '@/lib/templates';

export async function GET() {
  try {
    // templatesData object ko array me convert kar rahe hain
    const templates = Object.entries(templatesData).map(([key, value]) => ({
      id: key,
      name: value.name || key,
      category: value.category || 'All Templates',
      thumbnail: value.thumbnail || '/template-placeholder.png',
    }));

    // Response bhej rahe hain, cache off karke (taaki naya data turant mile)
    return NextResponse.json(templates, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error('Templates API Error:', error);
    return NextResponse.json(
      { error: 'Failed to load templates' },
      { status: 500 },
    );
  }
}
