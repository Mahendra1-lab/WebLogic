import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';

const ROOT_DOMAIN = process.env.ROOT_DOMAIN ?? 'localhost:3000';

const isDashboardRoute = createRouteMatcher(['/dashboard(.*)']);

// Flat domains jahan real tenant subdomain nahi hota
const FLAT_DOMAINS = ['onrender.com', 'vercel.app', 'netlify.app'];

export default clerkMiddleware(async (auth, req: NextRequest) => {
  const host = req.headers.get('host') ?? '';
  const { pathname } = req.nextUrl;

  if (
    pathname.startsWith('/frontend') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/trpc')
  ) {
    return NextResponse.next();
  }

  // ✅ Localhost (kisi bhi port par), root domain, www, aur flat PaaS domains ko skip karo
  const hostname = host.split(':')[0]; // port hatao
  const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1';
  const isRoot = host === ROOT_DOMAIN || host === `www.${ROOT_DOMAIN}`;
  const isFlatDomain = FLAT_DOMAINS.some(
    (d) => hostname === d || hostname.endsWith(`.${d}`),
  );

  if (isLocalhost || isRoot || isFlatDomain) {
    // dashboard auth yahan handle karo
    if (isDashboardRoute(req)) {
      await auth.protect();
    }
    return NextResponse.next();
  }

  // Baaki subdomain-based tenant routing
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
});

export const config = {
  matcher: ['/((?!api|trpc|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
