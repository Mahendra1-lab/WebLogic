import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { tenantSlug, aiData } = await req.json();
    const tenant = await prisma.tenant.findUnique({
      where: { slug: tenantSlug },
    });

    if (!tenant)
      return NextResponse.json({ error: 'Tenant not found' }, { status: 404 });

    const newPage = await prisma.page.create({
      data: {
        tenantId: tenant.id,
        title: aiData.root?.props?.title || 'AI Generated Page',
        slug: `ai-page-${Date.now()}`,
        content: JSON.stringify(aiData), // AI ka data save kiya
      },
    });

    return NextResponse.json({ pageId: newPage.id });
  } catch (error) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
