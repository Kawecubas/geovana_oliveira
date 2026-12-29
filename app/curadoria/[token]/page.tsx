import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { publicado } from "@/lib/retirados";
import { PropertyCard } from "@/components/PropertyCard";
import { getWhatsappUrl } from "@/lib/site";
import { escolas, distanciaMetros, imoveis } from "@/lib/imoveis-escolas";

export const dynamic = "force-dynamic";
export const metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
  title: "Curadoria exclusiva | Geovana Oliveira",
};
type Props = {
  params: { token: string };
  searchParams: Record<string, string>;
};
function nearby(slug: string) {
  const home = imoveis.find(
    (p) => "joinville-" + p.codigo.toLowerCase() === slug,
  );
  if (!home) return null;
  return escolas
    .map((s) => ({
      name: [s.nome, s.unidade].filter(Boolean).join(" · "),
      meters: Math.round(distanciaMetros(home, s)),
    }))
    .sort((a, b) => a.meters - b.meters)
    .slice(0, 3);
}
export default async function Page({ params, searchParams: q }: Props) {
  const page = await prisma.selection.findFirst({
    where: { token: params.token, published: true },
    include: {
      items: {
        where: { property: publicado },
        orderBy: { position: "asc" },
        include: {
          property: {
            include: { images: { orderBy: { order: "asc" }, take: 1 } },
          },
        },
      },
    },
  });
  if (!page) notFound();
  const region = (p: { city: string; neighborhood: string | null }) =>
    [p.neighborhood, p.city].filter(Boolean).join(", ");
  const areas = Array.from(new Set(page.items.map((i) => region(i.property))));
  const guided = q.modo === "guiada";
  const items = page.items.filter(
    ({ property: p }) =>
      (!q.bairro || region(p) === q.bairro) &&
      (p.area ?? 0) >= Number(q.area || 0) &&
      (p.bedrooms ?? 0) >= Number(q.quartos || 0),
  );
  const base = "/curadoria/" + params.token;
  return (
    <main className="wrap showcase text-center">
      <p className="caption">Curadoria exclusiva</p>
      <h1>{page.title}</h1>
      <p className="mx-auto max-w-2xl text-lg whitespace-pre-line">
        {page.message}
      </p>
      <a className="olive my-8" href={guided ? base : "?modo=guiada"}>
        {guided ? "Ver seleção completa" : "Consulta guiada por bairro →"}
      </a>
      {guided ? (
        <section>
          <h2>1. Escolha onde morar</h2>
          <div className="flex flex-wrap gap-3 justify-center mb-8">
            {areas.map((b) => (
              <a
                key={b}
                className={
                  q.bairro === b ? "olive" : "border border-areia p-3 rounded"
                }
                href={"?modo=guiada&bairro=" + encodeURIComponent(b)}
              >
                {b}
              </a>
            ))}
          </div>
          {areas.includes(q.bairro) && (
            <>
              <iframe
                title="Localização aproximada do bairro"
                className="w-full h-72 mb-8"
                src={
                  "https://maps.google.com/maps?output=embed&z=14&q=" +
                  encodeURIComponent(q.bairro + ", SC")
                }
              />
              <h2>2. Conheça os imóveis</h2>
            </>
          )}
        </section>
      ) : (
        <form className="filters mb-8">
          <label>
            <select aria-label="Bairro" name="bairro" defaultValue={q.bairro}>
              <option value="">Todos os bairros</option>
              {areas.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          {[
            ["area", "Área mínima (m²)"],
            ["quartos", "Quartos mín."],
          ].map(([k, label]) => (
            <label key={k}>
              <input
                type="number"
                min="0"
                placeholder={label}
                aria-label={label}
                name={k}
                defaultValue={q[k]}
              />
            </label>
          ))}
          <button className="olive">Filtrar seleção</button>
        </form>
      )}
      {!page.items.length ? (
        <p>Estou atualizando sua seleção.</p>
      ) : (
        !items.length && <a href={base}>Nenhum resultado. Limpar filtros →</a>
      )}
      {(!guided || q.bairro) && (
        <div className="cards">
          {items.map(({ property: p, note }) => {
            const schools = guided ? nearby(p.slug) : null;
            return (
              <section key={p.id} className="flex flex-col">
                <PropertyCard property={p} />
                {note && (
                  <p className="bg-bege p-5 italic whitespace-pre-line">
                    {note}
                  </p>
                )}
                {schools && (
                  <div className="p-4 text-sm bg-white">
                    <strong>Escolas próximas · em linha reta</strong>
                    {schools.map((s) => (
                      <p key={s.name}>
                        {s.name} · {s.meters} m
                      </p>
                    ))}
                  </div>
                )}
                <a
                  className="underline p-4"
                  href={getWhatsappUrl(
                    "Olá, Geovana! Gostei de " +
                      p.title +
                      " na minha curadoria. Podemos agendar uma visita?",
                  )}
                >
                  Agendar visita ↗
                </a>
              </section>
            );
          })}
        </div>
      )}
      <a
        className="olive mt-10"
        href={getWhatsappUrl(
          "Olá, Geovana! Quero conversar sobre a minha seleção de imóveis.",
        )}
      >
        Conversar sobre a seleção
      </a>
    </main>
  );
}
