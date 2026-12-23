import AIBuilder from './AIBuilder';

export default async function AIBuilderPage({
  params,
}: {
  params: Promise<{ tenantSlug: string }>;
}) {
  const { tenantSlug } = await params;
  return <AIBuilder tenantSlug={tenantSlug} />;
}
