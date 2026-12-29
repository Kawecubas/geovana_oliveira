import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { retirados } from "@/lib/retirados";
import { imoveis } from "@/lib/imoveis-escolas";

// Preserve the original school map for the original set. A custom selection
// can include homes outside Joinville without coordinates or school data.
export const bianca = cache(async (guided: boolean) => {
  const selection = await prisma.selection.findUnique({
    where: { legacyPath: "/curadoria-bianca" },
    include: {
      items: {
        where: { property: { slug: { notIn: retirados } } },
        orderBy: { position: "asc" },
        include: { property: { select: { slug: true, status: true } } },
      },
    },
  });
  if (!selection) return null;
  if (!selection.published) notFound();
  if (
    selection.items.length !== imoveis.length ||
    selection.items.some(
      ({ note, property }, i) =>
        note ||
        property.status !== "available" ||
        property.slug !== "joinville-" + imoveis[i].codigo.toLowerCase(),
    )
  )
    redirect("/curadoria/" + selection.token + (guided ? "?modo=guiada" : ""));
  return selection;
});
