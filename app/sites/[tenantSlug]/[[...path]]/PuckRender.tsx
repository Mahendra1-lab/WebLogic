'use client';

import { Render } from '@measured/puck';
import '@measured/puck/puck.css';
import { puckConfig } from '@/lib/puck-config';

export default function PuckRender({ data }: { data: any }) {
  if (!data || !data.content) return null;

  const rawContent = Array.isArray(data.content)
    ? data.content
    : data.content?.content || [];

  // 👇 Footer ko hamesha last me rakho, Navbar/Announcement top par
  const priority: Record<string, number> = {
    AnnouncementBar: 1,
    Navbar: 2,
    Footer: 99,
  };

  const sortedContent = [...rawContent].sort((a: any, b: any) => {
    const pA = priority[a.type] ?? 50;
    const pB = priority[b.type] ?? 50;
    return pA - pB;
  });

  const validData = {
    content: sortedContent,
    root: data.root || { props: {} },
  };

  return <Render config={puckConfig} data={validData} />;
}
