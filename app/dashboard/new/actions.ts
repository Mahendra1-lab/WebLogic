'use server';

import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { defaultEmptyData, templatesData } from '@/lib/templates';

// 1. WEBSITE CREATE KARNE KA FUNCTION
export async function createSite(formData: FormData) {
  const user = await currentUser();
  if (!user) throw new Error('Unauthorized');

  const name = formData.get('name') as string;
  const slug = (formData.get('slug') as string)
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '');
  const templateId = formData.get('template') as string;

  // ✅ Navbar colors receive karo
  const navBg = (formData.get('navBg') as string) || '#111827';
  const navText = (formData.get('navText') as string) || '#ffffff';

  // Logo File receive karein
  const logoFile = formData.get('logo') as File | null;
  let logoBase64: string | null = null;

  if (logoFile && logoFile.size > 0) {
    if (logoFile.size > 2 * 1024 * 1024) {
      throw new Error('Logo max 2MB allowed');
    }
    const bytes = await logoFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    logoBase64 = `data:${logoFile.type};base64,${buffer.toString('base64')}`;
  }

  if (!name || !slug) return;

  const existingTenant = await prisma.tenant.findUnique({ where: { slug } });
  if (existingTenant) throw new Error('URL already taken');

  const contentData = templateId ? templatesData[templateId] : defaultEmptyData;

  // ✅ Database me colors + logo + pages save karein
  await prisma.tenant.create({
    data: {
      name,
      slug,
      logo: logoBase64,
      navbarColor: navBg,
      navTextColor: navText,
      ownerId: user.id,
      pages: {
        create: {
          title: 'Home',
          slug: 'home',
          status: 'PUBLISHED',
          content: contentData,
        },
      },
    },
  });

  revalidatePath('/dashboard');
  redirect('/dashboard');
}

// 2. WEBSITE DELETE KARNE KA FUNCTION
export async function deleteSite(formData: FormData) {
  const tenantId = formData.get('tenantId') as string;
  if (!tenantId) return;
  await prisma.tenant.delete({ where: { id: tenantId } });
  revalidatePath('/dashboard');
}

// 3. EDITOR SE DATA SAVE KARNE KA FUNCTION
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

    await prisma.page.updateMany({
      where: {
        tenantId: tenant.id,
        slug: pageSlug,
      },
      data: {
        content: data.content || [],
      },
    });

    revalidatePath(`/sites/${tenantSlug}`);
    return { success: true };
  } catch (error: any) {
    console.error('❌ Save Error:', error);
    throw new Error(error.message || 'Failed to save page');
  }
}
