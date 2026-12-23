import { redirect } from 'next/navigation';

export default async function TenantDashboardPage({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  redirect(`/dashboard/${tenantSlug}/pages`);
}
