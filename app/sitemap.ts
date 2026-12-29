import { prisma } from "@/lib/prisma";
import { publicado } from "@/lib/retirados";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  const properties = await prisma.property.findMany({
    where: publicado,
    select: { slug: true },
  });
  return [
    "",
    "/imoveis",
    "/sobre-geovana",
    "/contato",
    "/privacidade",
    ...properties.map((p) => "/imoveis/" + p.slug),
  ].map((path) => ({ url: "https://geooliveiraimoveis.com.br" + path }));
}
