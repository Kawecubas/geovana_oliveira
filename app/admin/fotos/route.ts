import { authorized } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  if (!authorized())
    return new Response("Entre novamente no painel.", { status: 401 });
  if (request.headers.get("content-type") !== "image/jpeg")
    return new Response("Formato inválido.", { status: 415 });
  const size = Number(request.headers.get("content-length"));
  if (!size || size > 4 * 1024 * 1024)
    return new Response("Foto muito grande.", { status: 413 });
  const bytes = Buffer.from(await request.arrayBuffer());
  if (
    bytes.length !== size ||
    bytes.length < 32 ||
    bytes.readUIntBE(0, 3) !== 0xffd8ff ||
    bytes.readUInt16BE(size - 2) !== 0xffd9
  )
    return new Response("Arquivo inválido.", { status: 400 });
  await prisma.photoFile.deleteMany({
    where: {
      imageId: null,
      createdAt: { lt: new Date(Date.now() - 86400000) },
    },
  });
  const { id } = await prisma.photoFile.create({
    data: { data: bytes },
    select: { id: true },
  });
  return Response.json({ url: "/fotos/" + id });
}
