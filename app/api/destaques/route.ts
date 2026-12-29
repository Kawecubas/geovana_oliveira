import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
export async function GET() {
  const items = await prisma.landing.findMany({
    where: { published: true },
    select: { title: true, href: true },
    orderBy: [{ position: "asc" }, { id: "asc" }],
  });
  return Response.json(items, { headers: { "Cache-Control": "no-store" } });
}
