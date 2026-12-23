import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../app/generated/prisma/client';
import fs from 'fs';
import path from 'path';

// Local ke liye cert path, Render/Linux par nahi milega toh undefined
const localCertPath = 'D:/Logicmines/tool - Copy/prod-ca-2021.crt';
const rootCertPath = path.join(process.cwd(), 'prod-ca-2021.crt');

let caCert: string | undefined = undefined;
if (fs.existsSync(localCertPath)) {
  caCert = fs.readFileSync(localCertPath, 'utf8');
} else if (fs.existsSync(rootCertPath)) {
  caCert = fs.readFileSync(rootCertPath, 'utf8');
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
  ssl: caCert
    ? { ca: caCert, rejectUnauthorized: true }
    : { rejectUnauthorized: false }, // Render/Supabase me sslmode=require se connect hoga
});

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;