import { CartProvider } from '@/app/[tenantSlug]/context/CartContext';
import CartDrawer from '@/app/[tenantSlug]/components/CartDrawer';
export const instant = false;
export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ tenantSlug: string }>; // 👈 Type Promise kar dein
}) {
  // 👇 Await params (Next.js 15/16 rule)
  const resolvedParams = await params;
  const tenantSlug = resolvedParams.tenantSlug;

  return (
    <CartProvider>
      {children}
      <CartDrawer tenantSlug={tenantSlug} />
    </CartProvider>
  );
}
