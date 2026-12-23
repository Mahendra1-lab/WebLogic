'use server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function savePageContent(
  tenantSlug: string,
  pageSlug: string,
  data: any,
) {
  try {
    console.log('💾 Saving Data to DB:', data);

    const tenant = await prisma.tenant.findUnique({
      where: { slug: tenantSlug },
    });
    if (!tenant) throw new Error('Tenant not found');

    await prisma.page.upsert({
      where: { tenantId_slug: { tenantId: tenant.id, slug: pageSlug } },
      update: {
        content: data.content || [],
        root: data.root || { props: {} },
      },
      create: {
        tenantId: tenant.id,
        slug: pageSlug,
        title: pageSlug,
        content: data.content || [],
        root: data.root || { props: {} },
        status: 'PUBLISHED',
      },
    });

    revalidatePath(`/sites/${tenantSlug}`);
    revalidatePath(`/${tenantSlug}`);
    return { success: true };
  } catch (error: any) {
    console.error('❌ Save Error:', error);
    throw error;
  }
}
