'use server';

import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { defaultEmptyData, templatesData } from '@/lib/templates';

// 1. WEBSITE CREATE KARNE KA FUNCTION (Logo ke sath)
export async function createSite(formData: FormData) {
  const user = await currentUser();
  if (!user) throw new Error('Unauthorized');

  const name = formData.get('name') as string;
  const slug = (formData.get('slug') as string)
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '');
  const templateId = formData.get('template') as string;

  const logoFile = formData.get('logoFile') as File;
  const navbarColor = formData.get('navbarColor') as string;
  const navTextColor = formData.get('navTextColor') as string;

  let logoBase64 = null;
  if (logoFile && logoFile.size > 0) {
    const bytes = await logoFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    logoBase64 = `data:${logoFile.type};base64,${buffer.toString('base64')}`;
  }

  await prisma.tenant.create({
    data: {
      name,
      slug,
      logo: logoBase64,
      navbarColor: navbarColor || '#111827',
      navTextColor: navTextColor || '#ffffff',
      ownerId: user.id,
      pages: {
        create: {
          title: 'Home',
          slug: 'home',
          status: 'PUBLISHED',
          content: defaultEmptyData,
        },
      },
    },
  });

  redirect('/dashboard');
}

// 2. WEBSITE DELETE KARNE KA FUNCTION
export async function deleteSite(formData: FormData) {
  const tenantId = formData.get('tenantId') as string;
  if (!tenantId) return;
  await prisma.tenant.delete({ where: { id: tenantId } });
  revalidatePath('/dashboard');
}

// 3. PAGE SAVE KARNE KA FUNCTION (Editor ke liye)
export async function savePageContent(
  tenantSlug: string,
  pageSlug: string,
  data: any,
) {
  try {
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
    return { success: true };
  } catch (error: any) {
    console.error('❌ Save Error:', error);
    throw error;
  }
}

// 4. UPDATE SITE — name, slug, logo, colors
export async function updateSite(formData: FormData) {
  try {
    const user = await currentUser();
    if (!user) throw new Error('Unauthorized');

    const tenantId = formData.get('tenantId') as string;
    const name = formData.get('name') as string;
    const slug = (formData.get('slug') as string)
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '');
    const navBg = (formData.get('navBg') as string) || '#111827';
    const navText = (formData.get('navText') as string) || '#ffffff';

    if (!tenantId || !name || !slug) {
      throw new Error('Name and slug required');
    }

    // Check ownership
    const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } });
    if (!tenant || tenant.ownerId !== user.id) {
      throw new Error('Not authorized');
    }

    // Check duplicate slug (if changed)
    if (slug !== tenant.slug) {
      const existing = await prisma.tenant.findUnique({ where: { slug } });
      if (existing) throw new Error('URL already taken');
    }

    // Logo upload (optional)
    const logoFile = formData.get('logo') as File | null;
    let logoBase64: string | null = tenant.logo;

    if (logoFile && logoFile.size > 0) {
      if (logoFile.size > 2 * 1024 * 1024) {
        throw new Error('Logo max 2MB allowed');
      }
      const bytes = await logoFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      logoBase64 = `data:${logoFile.type};base64,${buffer.toString('base64')}`;
    }

    await prisma.tenant.update({
      where: { id: tenantId },
      data: {
        name,
        slug,
        logo: logoBase64,
        navbarColor: navBg,
        navTextColor: navText,
      },
    });

    revalidatePath('/dashboard');
    revalidatePath(`/dashboard/${slug}/settings`);

    return { success: true, slug };
  } catch (error: any) {
    console.error('❌ updateSite error:', error);
    throw new Error(error?.message || 'Failed to update');
  }
}
