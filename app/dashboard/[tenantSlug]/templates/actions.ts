'use server';

import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

export async function createPageFromTemplate(
  tenantSlug: string,
  templateId: string,
): Promise<{ tenantSlug: string; pageSlug: string }> {
  if (!templateId) throw new Error('templateId is required');

  let tenant;

  // 🔑 "new" ka matlab: user ka tenant dhundo, nahi to banao
  if (tenantSlug === 'new') {
    const { userId } = await auth();
    if (!userId) throw new Error('Please log in first');

    tenant = await prisma.tenant.findFirst({
      where: { ownerId: userId },
    });

    if (!tenant) {
      tenant = await prisma.tenant.create({
        data: {
          slug: `site-${Date.now()}`,
          name: 'My Site',
          ownerId: userId,
          themeColor: '#3b82f6',
        },
      });
    }
  } else {
    tenant = await prisma.tenant.findUnique({
      where: { slug: tenantSlug },
    });
    if (!tenant) throw new Error(`Tenant not found: "${tenantSlug}"`);
  }

  // 📄 Page create karo
  const newPage = await prisma.page.create({
    data: {
      tenantId: tenant.id,
      title: 'Untitled',
      slug: `page-${Date.now()}`,
      templateId,
    },
  });

  return { tenantSlug: tenant.slug, pageSlug: newPage.slug };
}
