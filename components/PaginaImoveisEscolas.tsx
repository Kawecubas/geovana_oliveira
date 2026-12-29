import { MapaImoveisEscolas } from "@/components/MapaImoveisEscolas";
import { CuradoriaGuiada } from "@/components/CuradoriaGuiada";
import { LeadForm } from "@/components/LeadForm";
import { escolas, imoveis } from "@/lib/imoveis-escolas";
import { getWhatsappUrl } from "@/lib/site";

type Props = {
  eyebrow: string;
  titulo: string;
  descricao: string;
  origem: string;
  /** Nome no centro do mapa mental; quando informado, a página vira consulta guiada. */
  guiadaPara?: string;
  /** Caminho base das subpáginas da consulta guiada. */
  guiadaBase?: string;
  /** Botão no banner levando à outra versão da página. */
  linkAlternativo?: { href: string; texto: string };
};

export function PaginaImoveisEscolas({ eyebrow, titulo, descricao, origem, guiadaPara, guiadaBase, linkAlternativo }: Props) {
  const compacto = Boolean(guiadaPara);
  const vazio = imoveis.length === 0;
  return (
    <main className="bg-bege text-cafe">
      <section
        className={`bg-gradient-to-br from-cafe via-marrom to-oliva px-4 text-begeClaro sm:px-6 lg:px-10 lg:py-20 ${
          compacto ? "py-8 sm:py-14" : "py-14"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col-reverse gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="md:max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ouro sm:text-sm">
              {eyebrow}
            </p>
            <h1
              className={`mt-4 font-semibold leading-tight sm:text-4xl md:text-5xl lg:text-6xl ${compacto ? "text-2xl" : "text-3xl"}`}
            >
              {titulo}
            </h1>
            <p
              className={`mt-5 max-w-2xl text-base leading-7 text-bege/85 sm:text-lg sm:leading-8 ${compacto ? "hidden sm:block" : ""}`}
            >
              {vazio
                ? "Estou renovando esta seleção de imóveis. Fale comigo para receber as opções mais atuais perto do colégio que você prefere."
                : descricao}
            </p>
            {linkAlternativo && !vazio && (
              <a
                href={linkAlternativo.href}
                className="mt-6 inline-flex rounded-full bg-champagne px-5 py-3 text-sm font-semibold text-cafe shadow-soft hover:bg-ouro"
              >
                {linkAlternativo.texto}
              </a>
            )}
          </div>
          <div
            className={`w-40 shrink-0 self-start sm:w-52 md:w-64 md:self-center ${
              compacto ? "hidden md:block" : ""
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo-vertical-claro.svg"
              alt="Geovana Oliveira Curadoria Imobiliária · CRECI 43844"
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      {vazio ? (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
          <a
            href={getWhatsappUrl("Olá, Geovana! Quero receber opções de imóveis perto de colégios em Joinville.")}
            target="_blank"
            rel="noopener"
            className="inline-flex rounded-full bg-cafe px-6 py-3 text-sm font-semibold text-champagne hover:bg-marrom"
          >
            Receber opções pelo WhatsApp
          </a>
        </section>
      ) : guiadaPara ? (
        <CuradoriaGuiada nomeCentro={guiadaPara} basePath={guiadaBase ?? ""} />
      ) : (
        <MapaImoveisEscolas />
      )}

      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-10">
        <h2 className="text-2xl font-semibold sm:text-3xl">{vazio ? "Colégios de referência" : "Colégios no mapa"}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-textoSuave">
          Colégios particulares com Ensino Médio e entre as maiores médias no ENEM em Joinville (ranking do portal
          MelhorEscola). Confirme séries, vagas e mensalidades direto com cada escola.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {escolas.map((e) => (
            <div key={e.id} className="rounded-[1.5rem] bg-begeClaro p-5 shadow-soft">
              <p className="font-semibold text-cafe">
                {e.nome}
                {e.unidade ? ` · ${e.unidade}` : ""}
              </p>
              <p className="mt-1 text-sm text-textoSuave">
                {e.endereco} · {e.bairro}
              </p>
              <p className="mt-2 text-sm text-cafe">
                {e.niveis} · <span className="font-semibold text-ouroFosco">ENEM {e.enem}</span>
              </p>
            </div>
          ))}
        </div>
        <p className={`mt-6 text-xs leading-5 text-textoSuave ${vazio ? "hidden" : ""}`}>
          Distâncias em linha reta, calculadas a partir da localização dos endereços no OpenStreetMap; alguns imóveis têm
          localização aproximada na rua. Valores dos anúncios em outubro de 2026, sujeitos a alteração.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-10">
        <h2 className="text-center text-2xl font-semibold sm:text-3xl">Quer uma seleção feita para a sua família?</h2>
        <p className="mt-3 text-center text-textoSuave">
          Conte o colégio, o bairro e o tamanho que você procura. A Geovana monta a lista e o roteiro de visitas.
        </p>
        <div className="mt-8">
          <LeadForm sourcePage={origem} interest="Imóvel perto de escola" />
        </div>
      </section>
    </main>
  );
}
