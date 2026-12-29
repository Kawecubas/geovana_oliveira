import { authorized } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
export async function GET(_: Request, { params }: { params: { id: string } }) {
  if (!authorized()) return new Response(null, { status: 401 });
  const file = await prisma.photoFile.findUnique({
    where: { id: params.id },
    select: { data: true },
  });
  if (!file) return new Response(null, { status: 404 });
  return new Response(file.data, {
    headers: {
      "Content-Type": "image/jpeg",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}
