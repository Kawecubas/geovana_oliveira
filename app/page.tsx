import { inventory, SearchBar, Cards, regions } from "@/components/Catalogo";
import { prisma } from "@/lib/prisma";
import { ArrowRight } from "lucide-react";
export const dynamic = "force-dynamic";
const photos = [
  "/empreendimentos/cidade-das-aguas/foto-1.jpg",
  "/brand/fotos/vista-por-do-sol.webp",
  "/brand/fotos/janela-mar.webp",
];
export default async function Page() {
  const [list, stories] = await Promise.all([
    inventory().catch(() => []),
    prisma.story
      .findMany({ where: { published: true }, orderBy: { id: "desc" } })
      .catch(() => []),
  ]);
  // Só oferece o atalho de bairro quando há imóvel publicado nele.
  const bairros = ["América", "Atiradores"].filter((b) =>
    list.some((p) => p.city === "Joinville" && p.neighborhood === b),
  );
  return (
    <main className="showcase">
      <section className="geo-banner">
        <h1>
          Imóveis selecionados
          <br />
          para o <em>seu jeito de viver.</em>
        </h1>
        <SearchBar list={list} />
      </section>
      <div className="wrap text-center">
        <p className="caption">Curadoria imobiliária</p>
        <h2>
          Seu próximo endereço em
          <br /> Joinville, Campo Alegre e Litoral Norte SC.
        </h2>
        <p className="font-light text-lg">
          Imóveis com seleção criteriosa, para diferentes estilos e momentos de
          vida.
        </p>
        <section className="mt-14">
          <p className="caption">Explore por região</p>
          <div className="cards">
            {regions.map((r, i) => (
              <a
                key={r}
                className="region"
                href={"/imoveis?regiao=" + encodeURIComponent(r)}
                style={{
                  backgroundImage:
                    "linear-gradient(transparent,#21220dc9),url(" +
                    photos[i] +
                    ")",
                }}
              >
                {r}
                <span>
                  Ver imóveis <ArrowRight size={16} />
                </span>
              </a>
            ))}
          </div>
          {!!bairros.length && (
            <div className="mt-4 text-sm">
              Em Joinville ·{" "}
              {bairros.map((b) => (
                <a
                  key={b}
                  className="mr-4"
                  href={"/imoveis?regiao=Joinville&bairro=" + encodeURIComponent(b)}
                >
                  {b} ↗
                </a>
              ))}
            </div>
          )}
        </section>
        <section className="my-20">
          {!!list.length && (
            <>
              <h2>Imóveis em destaque</h2>
              <Cards list={list.slice(0, 6)} />
            </>
          )}
          {list.length ? (
            <a href="/imoveis" className="olive mt-8">
              Ver todos os imóveis <ArrowRight size={17} />
            </a>
          ) : (
            <a href="/busca-personalizada" className="olive mt-8">
              Quero uma busca personalizada <ArrowRight size={17} />
            </a>
          )}
        </section>
        <section className="grid md:grid-cols-2 items-center bg-bege text-left">
          <img
            src="/brand/fotos/geovana-retrato.webp"
            alt="Geovana Oliveira"
            loading="lazy"
            className="w-full max-h-[560px] object-cover object-top"
          />
          <div className="p-9 md:p-16">
            <p className="caption">Conheça sua corretora</p>
            <h2>Geovana Oliveira</h2>
            <p>
              Há mais de 18 anos acompanho famílias na escolha de um imóvel.
              Começo pela sua rotina, pelos lugares que você frequenta e pelo
              que deseja mudar no próximo endereço.
            </p>
            <a className="olive mt-6" href="/sobre-geovana">
              Minha história →
            </a>
          </div>
        </section>
        {!!stories.length && (
          <section className="mt-16">
            <h2>Histórias de clientes</h2>
            <div className="cards">
              {stories.map((s) => (
                <article key={s.id}>
                  {s.image && (
                    <img src={s.image} alt={s.title} loading="lazy" />
                  )}
                  <h3 className="text-3xl my-4">{s.title}</h3>
                  <p className="whitespace-pre-line">{s.body}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

