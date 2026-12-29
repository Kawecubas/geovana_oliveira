import { notFound } from "next/navigation";
import { cache } from "react";
import { getPropertyBySlug } from "@/lib/properties";
import { getWhatsappUrl } from "@/lib/site";
import { GaleriaFotos } from "@/components/GaleriaFotos";
import { dadosCapa } from "@/components/CapaImovel";
import { PropertyActions } from "@/components/PropertyActions";
import { Cards } from "@/components/Catalogo";
import { prisma } from "@/lib/prisma";
import { publicado, retirados } from "@/lib/retirados";
import { LeadForm } from "@/components/LeadForm";

export const dynamic = "force-dynamic";
type Props = { params: { slug: string } };
const load = cache(async (slug: string) => {
  const p = await getPropertyBySlug(slug);
  if (!p || p.status !== "available" || retirados.includes(p.slug)) notFound();
  return p;
});
export async function generateMetadata({ params }: Props) {
  const p = await load(params.slug);
  return {
    title: p.title + " | " + p.city + " | Geovana Oliveira",
    description: p.description?.slice(0, 160) || p.title,
  };
}
export default async function Page({ params }: Props) {
  const p = await load(params.slug);
  const photos = p.images.map((i) => i.url);
  const location = [p.neighborhood, p.city, "SC"].filter(Boolean).join(", ");
  const specs = [
    p.area && p.area + " m²",
    p.bedrooms && p.bedrooms + " quartos",
    p.suites && p.suites + " suíte(s)",
    p.bathrooms && p.bathrooms + " banheiro(s)",
    p.parkingSpaces && p.parkingSpaces + " vaga(s)",
  ].filter(Boolean);
  const similar = await prisma.property.findMany({
    where: {
      id: { not: p.id },
      ...publicado,
      OR: [{ city: p.city }, { propertyType: p.propertyType }],
    },
    include: { images: { take: 1, orderBy: { order: "asc" } } },
    take: 3,
  });
  return (
    <main className="wrap showcase">
      <PropertyActions slug={p.slug} />
      {!!photos.length && (
        <GaleriaFotos
          codigo={p.slug}
          fotoPrincipal={photos[0]}
          titulo={p.title}
          imagens={photos}
          altura="h-[28rem] md:h-[600px]"
          capa={dadosCapa({
            local: [p.neighborhood, p.city].filter(Boolean).join(" · "),
            area: p.area,
            quartos: p.bedrooms,
            suites: p.suites,
            vagas: p.parkingSpaces,
            banheiros: p.bathrooms,
          })}
        />
      )}
      <div className="mt-10 flex justify-between flex-wrap gap-4">
        <div>
          <p>
            {location} · {p.category}
          </p>
          <h1>{p.title}</h1>
        </div>
        <p className="font-serif text-3xl">
          {Number(p.price)
            ? Number(p.price).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })
            : "Sob consulta"}
        </p>
      </div>
      {!!specs.length && (
        <p className="border-y border-areia py-4 text-lg">
          {specs.join("　·　")}
        </p>
      )}
      <section className="grid md:grid-cols-[1.5fr_1fr] gap-10 my-12">
        <div>
          <h2>Sobre o imóvel</h2>
          <p className="whitespace-pre-line">{p.description}</p>
          <a
            className="olive mt-8"
            href={getWhatsappUrl(
              "Olá, Geovana! Quero agendar uma visita ao imóvel " +
                p.title +
                " (ref. " +
                p.id +
                ").",
            )}
          >
            Agendar uma visita
          </a>
        </div>
        <div>
          <p>Localização aproximada</p>
          <iframe
            title="Localização aproximada"
            loading="lazy"
            className="w-full h-64 my-4"
            src={
              "https://maps.google.com/maps?output=embed&z=14&q=" +
              encodeURIComponent(location)
            }
          />
          <p className="whitespace-pre-line">{p.highlights}</p>
        </div>
      </section>
      <details className="mb-10">
        <summary className="cursor-pointer">Prefiro receber um contato</summary>
        <LeadForm sourcePage={"/imoveis/" + p.slug} />
      </details>
      {!!similar.length && (
        <>
          <h2>Imóveis semelhantes</h2>
          <Cards list={similar} />
        </>
      )}
      <a className="olive mt-8" href="/imoveis">
        Ver todos os imóveis
      </a>
    </main>
  );
}
