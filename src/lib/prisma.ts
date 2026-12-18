import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/generated/prisma/client";

// En desarrollo, Next.js recarga los módulos cada vez que guardas un archivo.
// Si creáramos un PrismaClient nuevo en cada recarga, acabaríamos con muchas
// conexiones abiertas. Por eso guardamos una única instancia en `globalThis`.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrismaClient() {
  // Prisma 7 se conecta a la base de datos a través de un "adapter".
  // Para SQLite usamos el de better-sqlite3.
  const adapter = new PrismaBetterSqlite3({
    url: process.env.DATABASE_URL ?? "file:./dev.db",
  });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
