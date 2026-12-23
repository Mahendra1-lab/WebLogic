// lib/ai/image-engine.ts
// Openverse images can require attribution. Store license metadata if publishing.
export type ImageResult = {
  url: string;
  query: string;
  attribution?: string;
  license?: string;
};
const imageKeys =
  /^(bgImage|image|img\d+|logo\d+|p\d+_imageUrl|m\d+_imageUrl)$/i;
const cache = new Map<string, string>();

async function lookup(query: string): Promise<string> {
  const q = query.trim().slice(0, 120);
  if (!q) return '';
  if (cache.has(q)) return cache.get(q)!;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    try {
      const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=10`;
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return '';
      const data = await res.json();
      const candidates = Array.isArray(data.results) ? data.results : [];
      const item = candidates.find(
        (x: any) =>
          typeof x.url === 'string' &&
          /^https:\/\//.test(x.url) &&
          x.width >= 600 &&
          x.height >= 350,
      );
      const value = item?.url ?? '';
      if (value) cache.set(q, value);
      return value;
    } finally {
      clearTimeout(timer);
    }
  } catch {
    return '';
  }
}

// Only process newly generated props, NEVER currentData props.
export async function resolveNewImages<T>(value: T): Promise<T> {
  if (Array.isArray(value))
    return (await Promise.all(value.map(resolveNewImages))) as T;
  if (!value || typeof value !== 'object') return value;
  const entries = await Promise.all(
    Object.entries(value as Record<string, unknown>).map(
      async ([key, item]) => {
        if (imageKeys.test(key)) {
          const query =
            typeof item === 'string'
              ? item
              : item && typeof item === 'object' && 'imageQuery' in item
                ? String((item as any).imageQuery)
                : '';
          if (/^https:\/\//i.test(query)) return [key, query] as const;
          return [key, (await lookup(query)) || ''] as const;
        }
        return [key, await resolveNewImages(item)] as const;
      },
    ),
  );
  return Object.fromEntries(entries) as T;
}
