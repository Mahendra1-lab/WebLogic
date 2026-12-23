'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createPage(formData: FormData) {
  const tenantSlug = formData.get('tenantSlug') as string;
  const title = (formData.get('title') as string)?.trim();
  const rawSlug = (formData.get('slug') as string) || '';
  const slug = rawSlug.toLowerCase().replace(/[^a-z0-9-]/g, '');
  const template = formData.get('template') as string;

  if (!title || !slug) {
    throw new Error('Page title and URL slug are required.');
  }

  const tenant = await prisma.tenant.findUnique({
    where: { slug: tenantSlug },
  });

  if (!tenant) throw new Error('Tenant not found');

  // ✅ Check if slug already exists for this tenant
  const existingPage = await prisma.page.findUnique({
    where: {
      tenantId_slug: {
        tenantId: tenant.id,
        slug,
      },
    },
  });

  if (existingPage) {
    throw new Error(
      `A page with slug "/${slug}" already exists (${existingPage.title}). Please use a different slug.`,
    );
  }

  // Template ke hisaab se content
  let content: any = [];
  if (template === 'about') {
    content = [
      {
        type: 'Hero',
        props: {
          title: 'About Us',
          subtitle: 'Learn more about our story',
          height: 'h-[500px]',
        },
      },
    ];
  } else if (template === 'contact') {
    content = [
      {
        type: 'Hero',
        props: {
          title: 'Contact Us',
          subtitle: 'Get in touch',
          height: 'h-[500px]',
        },
      },
      { type: 'ContactForm', props: { title: 'Send us a message' } },
    ];
  }

  await prisma.page.create({
    data: {
      tenantId: tenant.id,
      title,
      slug,
      content,
      status: 'PUBLISHED',
    },
  });

  revalidatePath(`/dashboard/${tenantSlug}/pages`);
}

export async function deletePage(formData: FormData) {
  const pageId = formData.get('pageId') as string;
  const tenantSlug = formData.get('tenantSlug') as string;

  await prisma.page.delete({
    where: { id: pageId },
  });

  revalidatePath(`/dashboard/${tenantSlug}/pages`);
}
