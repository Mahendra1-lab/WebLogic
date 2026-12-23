// lib/ai/image-engine.ts
const imageKey =
  /^(bgImage|image|img\d+|logo\d+|p\d+_imageUrl|m\d+_imageUrl)$/i;

async function fetchImageForQuery(query: string): Promise<string> {
  try {
    const q = query.replace(/https?:\/\/[^\s]+/g, '').trim();
    if (!q) return '';

    const res = await fetch(
      `https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=5`,
    );
    if (res.ok) {
      const data = await res.json();
      const hit = data.results?.find((r: any) => r?.url);
      if (hit?.url) return hit.url;
    }
    return '';
  } catch {
    return '';
  }
}

export async function resolveNewImages(
  props: Record<string, any>,
): Promise<Record<string, any>> {
  const out: Record<string, any> = { ...props };

  for (const [k, v] of Object.entries(props)) {
    if (!imageKey.test(k)) continue;
    if (typeof v !== 'string') continue;

    const value = v.trim();
    if (!value) continue;
    if (/^https?:\/\//i.test(value)) continue;

    const url = await fetchImageForQuery(value);
    if (url) out[k] = url;
  }

  return out;
}
