import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Na Vercel cada instância abre as próprias conexões. No pooler do Supabase, a
 * porta 5432 (modo sessão) aceita só 15 no total e derruba as páginas com
 * EMAXCONNSESSION; a 6543 (modo transação) compartilha as conexões entre elas.
 * Outros bancos, como o local, usam DATABASE_URL sem alteração.
 */
function urlDoBanco() {
  const original = process.env.DATABASE_URL;
  if (!original) return undefined;
  try {
    const url = new URL(original);
    if (!url.hostname.endsWith(".pooler.supabase.com")) return original;
    url.port = "6543";
    url.searchParams.set("pgbouncer", "true");
    url.searchParams.set("connection_limit", "3");
    return url.toString();
  } catch {
    return original;
  }
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["error", "warn"],
    datasourceUrl: urlDoBanco(),
  });

globalForPrisma.prisma = prisma;
