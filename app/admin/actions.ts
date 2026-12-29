"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { randomUUID } from "node:crypto";
import { authorized, equal, session, cookie } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

export async function login(f: FormData) {
  const pass = process.env.ADMIN_PASSWORD;
  if (!pass || !equal(pass, String(f.get("password")))) {
    await new Promise((r) => setTimeout(r, 1200));
    redirect("/admin?erro=senha");
  }
  cookies().set(cookie, session(Date.now() + 28800000), {
    httpOnly: true,
    sameSite: "strict",
    secure: headers().get("x-forwarded-proto") === "https",
    maxAge: 28800,
    path: "/admin",
  });
  redirect("/admin");
}
export async function logout() {
  cookies().set(cookie, "", { path: "/admin", maxAge: 0 });
  redirect("/admin");
}

const media = z.string().regex(/^(https:\/\/[^\s]+|\/[a-zA-Z0-9][^\s\\]*)$/);
const key = z.coerce.number().int().positive();
export async function save(f: FormData) {
  if (!authorized()) return "Sessão expirada. Entre novamente.";
  const read = (k: string) => String(f.get(k) ?? "").trim();
  const required = (k: string) => z.string().min(1).max(15000).parse(read(k));
  const num = (k: string) =>
    read(k)
      ? z.coerce.number().int().min(0).max(2147483647).parse(read(k))
      : null;
  const section = read("section");
  const published = f.has("published");
  try {
    const id = read("id") ? key.parse(read("id")) : null;
    const del = f.has("delete");
    if (del && !id) return "Registro inválido.";
    const where = { id: id ?? 0 };
    switch (section) {
      case "landings": {
        if (del) {
          await prisma.landing.delete({ where });
          break;
        }
        const href = required("href");
        let dest: URL;
        try {
          dest = new URL(href, "https://local.invalid");
        } catch {
          return "Confira o link da página.";
        }
        if (
          !/^(\/(?!\/)|https:\/\/)/.test(href) ||
          /[\\\s]/.test(href) ||
          dest.protocol !== "https:" ||
          dest.username ||
          dest.password ||
          /^\/(admin|api|curadoria|curadoria-bianca)(\/|$)/i.test(dest.pathname)
        )
          return "Use uma página pública do site ou uma URL HTTPS. Links administrativos e curadorias privadas não podem entrar no menu.";
        const data = {
          title: required("title"),
          href,
          position: num("position") ?? 0,
          published,
        };
        if (id) await prisma.landing.update({ where, data });
        else await prisma.landing.create({ data });
        break;
      }
      case "clientes": {
        if (del) {
          await prisma.client.delete({ where });
          break;
        }
        const data = {
          name: required("name"),
          email: read("email") ? z.string().email().parse(read("email")) : null,
          phone: read("phone"),
          notes: read("notes"),
        };
        if (id) await prisma.client.update({ where, data });
        else await prisma.client.create({ data });
        break;
      }
      case "cases": {
        if (del) {
          await prisma.story.delete({ where });
          break;
        }
        const data = {
          title: required("title"),
          body: required("body"),
          image: read("image") ? media.parse(read("image")) : null,
          published,
        };
        if (id) await prisma.story.update({ where, data });
        else await prisma.story.create({ data });
        break;
      }
      case "curadorias": {
        if (
          id &&
          (del || f.has("rotate")) &&
          (await prisma.selection.findUnique({ where }))?.legacyPath
        )
          return "Para manter o endereço original, desmarque Ativar link em vez de excluir ou trocar o link.";
        if (del) {
          await prisma.selection.delete({ where });
          break;
        }
        const ids = z.array(key).min(1).parse(f.getAll("property"));
        const create = ids.map((propertyId, position) => ({
          propertyId,
          position,
          note: read("note" + propertyId),
        }));
        const data = {
          title: required("title"),
          message: required("message"),
          clientId: key.parse(read("clientId")),
          published,
        };
        if (id)
          await prisma.selection.update({
            where,
            data: {
              ...data,
              ...(f.has("rotate") ? { token: randomUUID() } : {}),
              items: { deleteMany: {}, create },
            },
          });
        else
          await prisma.selection.create({
            data: { ...data, items: { create } },
          });
        break;
      }
      case "imoveis": {
        if (del) {
          await prisma.property.delete({ where });
          break;
        }
        const title = required("title"),
          category = required("category");
        const data = {
          title,
          category,
          propertyType: required("propertyType"),
          city: required("city"),
          neighborhood: read("neighborhood"),
          area: num("area"),
          bedrooms: num("bedrooms"),
          bathrooms: num("bathrooms"),
          parkingSpaces: num("parkingSpaces"),
          suites: num("suites"),
          price: read("price")
            ? z.coerce.number().positive().lt(1e10).parse(read("price"))
            : null,
          description: read("description"),
          highlights: read("highlights"),
          status: published ? "available" : "inactive",
          isLaunch: category === "Lançamento",
          isLuxury: f.has("isLuxury"),
          isFeatured: f.has("isFeatured"),
        };
        const urls = read("photos")
          .split(/\s+/)
          .filter(Boolean)
          .map((url) => media.parse(url));
        await prisma.$transaction(
          async (tx) => {
            const property = id
              ? await tx.property.update({ where, data })
              : await tx.property.create({
                  data: {
                    ...data,
                    slug:
                      title
                        .normalize("NFD")
                        .toLowerCase()
                        .replace(/[\u0300-\u036f]/g, "")
                        .replace(/[^a-z0-9]+/g, "-") +
                      "-" +
                      randomUUID().slice(0, 8),
                  },
                });
            const propertyId = property.id;
            const old = await tx.propertyImage.findMany({
              where: { propertyId },
            });
            const remaining = new Set(old.map((p) => p.id));
            for (const [order, url] of urls.entries()) {
              const attrs = { order, isCover: order === 0 };
              const existing = old.find(
                (p) => p.url === url && remaining.has(p.id),
              );
              if (existing) {
                remaining.delete(existing.id);
                if (
                  existing.order !== order ||
                  existing.isCover !== attrs.isCover
                )
                  await tx.propertyImage.update({
                    where: { id: existing.id },
                    data: attrs,
                  });
                continue;
              }
              const image = await tx.propertyImage.create({
                data: { propertyId, url, ...attrs },
              });
              if (url.startsWith("/fotos/")) {
                const result = await tx.photoFile.updateMany({
                  where: { id: url.slice(7), imageId: null },
                  data: { imageId: image.id },
                });
                if (!result.count) throw new Error("expired-photo");
              }
            }
            if (remaining.size)
              await tx.propertyImage.deleteMany({
                where: { id: { in: [...remaining] }, propertyId },
              });
          },
          { timeout: 20000 },
        );
        break;
      }
      default:
        return "Seção inválida.";
    }
  } catch (e) {
    if (e instanceof Error && e.message === "expired-photo")
      return "Uma foto expirou. Remova a prévia indisponível e envie novamente.";
    if ((e as { code?: string }).code === "P2002")
      return "Esse endereço já está cadastrado.";
    if (e instanceof z.ZodError)
      return "Confira os campos obrigatórios, fotos (HTTPS ou caminho local) e a seleção de imóveis.";
    if ((e as { code?: string }).code === "P2003")
      return "Registro vinculado a uma curadoria. Revise os vínculos antes de excluir.";
    return "Não foi possível salvar. Confira os dados e a conexão.";
  }
  redirect("/admin?aba=" + section + "&ok=1");
}
