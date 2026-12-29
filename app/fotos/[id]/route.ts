import { prisma } from "@/lib/prisma";
import { publicado } from "@/lib/retirados";
export const dynamic = "force-dynamic";
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const file = await prisma.photoFile.findFirst({
    where: { id: params.id, image: { property: publicado } },
    select: { data: true },
  });
  if (!file) return new Response(null, { status: 404 });
  return new Response(file.data, {
    headers: {
      "Content-Type": "image/jpeg",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, max-age=300",
    },
  });
}
