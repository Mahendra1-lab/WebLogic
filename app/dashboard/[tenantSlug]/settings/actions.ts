'use server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation'; // <-- Ye import add karein

export async function updateThemeColor(tenantSlug: string, formData: FormData) {
  const themeColor = formData.get('themeColor') as string;

  await prisma.tenant.update({
    where: { slug: tenantSlug },
    data: { themeColor },
  });

  revalidatePath(`/dashboard/${tenantSlug}/settings`);
  revalidatePath(`/sites/${tenantSlug}`);

  // Save hone ke baad Dashboard par redirect karein with success flag
  redirect(`/dashboard?updated=true`);
}
