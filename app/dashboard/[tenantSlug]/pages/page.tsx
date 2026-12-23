import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import PagesPageClient from './PagesPageClient';

export const instant = false;

export default async function PagesPage({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;

  const tenant = await prisma.tenant.findUnique({
    where: { slug: tenantSlug },
    include: {
      pages: {
        orderBy: { createdAt: 'asc' },
      },
    },
  });

  if (!tenant) {
    notFound();
  }

  return <PagesPageClient tenant={tenant} tenantSlug={tenantSlug} />;
}
