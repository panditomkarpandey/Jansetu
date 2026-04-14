import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Prisma Client instance
 * - Uses connection pooling for cloud deployment
 * - Configured with appropriate logging based on environment
 * - Singleton pattern to prevent multiple instances
 */
export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: isDev 
      ? ['query', 'error', 'warn'] 
      : ['error'],
    errorFormat: isDev ? 'pretty' : 'colorless',
  });

// Prevent memory leaks in development
if (isDev) {
  globalForPrisma.prisma = prisma;
}

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
