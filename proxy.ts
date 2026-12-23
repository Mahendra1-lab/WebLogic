import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';

const ROOT_DOMAIN = process.env.ROOT_DOMAIN ?? 'localhost:3000';

// Protect dashboard routes
const isDashboardRoute = createRouteMatcher(['/dashboard(.*)']);

export default clerkMiddleware(async (auth, req: NextRequest) => {
  const host = req.headers.get('host') ?? '';
  const { pathname } = req.nextUrl;

  // ✅ NAYA ADD — /frontend, /api, /trpc ko bypass karo
  if (
    pathname.startsWith('/frontend') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/trpc')
  ) {
    return NextResponse.next();
  }

  // 1. Tenant Subdomain Routing
  if (host !== ROOT_DOMAIN && host !== `www.${ROOT_DOMAIN}`) {
    if (pathname.startsWith('/sites/')) {
      return NextResponse.json({ error: 'Not Found' }, { status: 404 });
    }

    let tenantSlug: string | null = null;
    if (host.endsWith(`.${ROOT_DOMAIN}`)) {
      tenantSlug = host.slice(0, -(ROOT_DOMAIN.length + 1));
    }

    if (!tenantSlug) {
      return NextResponse.json({ error: 'Tenant not found' }, { status: 404 });
    }

    const url = req.nextUrl.clone();
    url.pathname = `/sites/${tenantSlug}${pathname === '/' ? '/home' : pathname}`;

    const response = NextResponse.rewrite(url);
    response.headers.set('x-tenant-slug', tenantSlug);
    return response;
  }

  // (aapka baaki code — dashboard auth waala — waise hi rahega)
});

export const config = {
  matcher: ['/((?!api|trpc|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
