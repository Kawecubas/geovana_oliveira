import { PrismaClient } from "@prisma/client";
import { readdirSync } from "node:fs";
import { imoveis, todosImoveis } from "../lib/imoveis-escolas.ts";
import { galerias } from "../lib/fotos.ts";
const client = new PrismaClient();
try {
  await client.$transaction(async db => {
    await db.$executeRawUnsafe('LOCK TABLE "properties", "property_images", "Client", "Selection", "Landing" IN SHARE ROW EXCLUSIVE MODE');
    // Dump restores can leave SERIAL counters behind existing IDs.
    for (const table of ["properties","property_images","Client","Selection","Landing"]) {
      const sequence = table + "_id_seq";
      await db.$queryRawUnsafe('SELECT setval(pg_get_serial_sequence($1, $2), GREATEST((SELECT max(id) FROM "'+table+'"), (SELECT last_value FROM "'+sequence+'")))::text WHERE EXISTS (SELECT 1 FROM "'+table+'")', '"'+table+'"', "id");
    }
  for (const [index, p] of todosImoveis.entries()) {
    const slug = "joinville-" + p.codigo.toLowerCase();
    const images = [p.foto, ...(galerias[p.codigo] || [])];
    await db.property.upsert({
      where: { slug },
      update: {},
      create: {
        slug,
        title: p.titulo,
        propertyType: p.tipo,
        category: "Curadoria",
        city: "Joinville",
        neighborhood: p.bairro,
        price: p.preco,
        area: Math.round(p.area),
        bedrooms: p.dormitorios,
        suites: p.suites,
        parkingSpaces: p.vagas,
        description: p.destaque,
        status: imoveis.includes(p) ? "available" : "inactive",
        isFeatured: imoveis.includes(p) && index < 6,
        images: {
          create: images.map((url, order) => ({
            order,
            url,
            isCover: order === 0,
          })),
        },
      },
    });
  }
  const projects = [
    {
      slug: "cidade-das-aguas",
      title: "Cidade das Águas",
      city: "Joinville",
      propertyType: "Empreendimento",
      description:
        "Empreendimento urbano com torres residenciais e área comercial.",
    },
    {
      slug: "paraiso-das-araucarias",
      title: "Paraíso das Araucárias",
      city: "Campo Alegre",
      propertyType: "Condomínio",
      description:
        "Condomínio com áreas verdes, lago e trilhas em Campo Alegre.",
    },
    {
      slug: "ara-entre-jardins",
      title: "ARA Entre Jardins",
      city: "Campo Alegre",
      propertyType: "Casa de campo",
      area: 235,
      suites: 2,
      description:
        "Casa de campo mobiliada em propriedade compartilhada, com frações a partir de 1/8. Área construída aproximada de 235 m².",
    },
  ];
  for (const [i, project] of projects.entries()) {
    const { slug, title } = project;
    const folder = "/empreendimentos/" + slug;
    const files = readdirSync("public" + folder)
      .filter(
        (name) => /\.(jpg|webp)$/i.test(name) && !/poster|logo/i.test(name),
      )
      .sort(
        (a, b) =>
          Number(b.startsWith("fachada")) - Number(a.startsWith("fachada")) ||
          a.localeCompare(b),
      );
    await db.property.upsert({
      where: { slug },
      update: {},
      create: {
        ...project,
        category: "Lançamento",
        isLaunch: true,
        status: "inactive",
        images: {
          create: files.map((name, order) => ({
            url: folder + "/" + name,
            order,
            isCover: order === 0,
          })),
        },
      },
    });
    const href = i === 2 ? "/" + slug : "/lp-empreendimentos#" + slug;
    await db.landing.upsert({
      where: { href },
      update: {},
      create: { title, href, position: i + 1, published: true },
    });
  }
  for (const [title, href] of [
    ["Empreendimentos", "/lp-empreendimentos"],
    ["Imóveis perto de escolas", "/imoveis-perto-de-escolas"],
    ["Curadoria imobiliária", "/curadoria-imobiliaria"],
    ["Busca personalizada", "/busca-personalizada"],
  ]) {
    await db.landing.upsert({
      where: { href },
      update: {},
      create: { title, href, position: 10 },
    });
  }
  const legacyPath = "/curadoria-bianca";
  const list = await db.property.findMany({ select: { id: true, slug: true } });
  if (!(await db.selection.findUnique({ where: { legacyPath } }))) {
    const client = await db.client.findFirst({ where: { name: "Bianca" } });
    await db.selection.create({
      data: {
        legacyPath,
        published: true,
        title:
          "Bianca, segue uma curadoria das melhores opções para sua família",
        message:
          "Imóveis de alto padrão selecionados perto das melhores escolas de Joinville. Filtre por bairro, metragem, quartos e distância até o colégio, veja tudo no mapa e fale direto com a Geovana.",
        client: client
          ? { connect: { id: client.id } }
          : { create: { name: "Bianca" } },
        items: {
          create: imoveis.map((p, position) => ({
            propertyId: list.find(
              (r) => r.slug === "joinville-" + p.codigo.toLowerCase(),
            ).id,
            position,
            note: "",
          })),
        },
      },
    });
  }
  console.log(
    list.length,
    "imóveis",
    await db.selection.count(),
    "curadoria(s)",
    await db.landing.count(),
    "links",
  );
  }, {timeout:180000});
} finally {
  await client.$disconnect();
}
