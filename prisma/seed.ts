import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. Ek Tenant banayein (Acme Store)
  const tenant = await prisma.tenant.upsert({
    where: { slug: 'acme' },
    update: {},
    create: {
      slug: 'acme',
      name: 'Acme Store',
    },
  });

  // 2. Us Tenant ke liye ek Page banayein (Home Page)
  await prisma.page.upsert({
    where: { tenantId_slug: { tenantId: tenant.id, slug: 'home' } },
    update: {},
    create: {
      tenantId: tenant.id,
      slug: 'home',
      title: 'Welcome to Acme!',
      content: { message: 'This is the Acme Store homepage.' },
      status: 'PUBLISHED',
    },
  });

  console.log('✅ Seed data successfully added!');
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
