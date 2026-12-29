"use client";

import { useEffect } from "react";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { abrirAssistente } from "@/components/AssistenteChat";
import { LandingStyles, Eyebrow, serif, useReveal } from "@/components/landing/ui";
import { fontesLanding } from "@/components/landing/fontes";
import { getWhatsappUrl, siteConfig } from "@/lib/site";

const paginas = [
  {
    slug: "cidade-das-aguas",
    nome: "Cidade das Águas",
    lugar: "Joinville, SC",
    image: "/empreendimentos/cidade-das-aguas/arium.webp",
    pos: "62% center",
    frase: "O melhor da cidade, a poucos passos.",
    texto: "Bairro planejado junto ao Centro, com parque, praças, comércio e três residenciais na primeira fase.",
    numeros: ["Apartamentos de 38 a 500 m²", "Residenciais Arium, Arbo e Nola", "Primeiras entregas previstas para 2028/2029"],
  },
  {
    slug: "paraiso-das-araucarias",
    nome: "Paraíso das Araucárias",
    lugar: "Campo Alegre, SC",
    image: "/empreendimentos/paraiso-das-araucarias/foto-6.webp",
    pos: "35% center",
    frase: "A serra como endereço.",
    texto: "Condomínio entre lagos e araucárias, com boulevard, parque linear e a Cascata Paraíso por perto.",
    numeros: ["Lotes de 1.200 a 3.800 m²", "Somente 58 lotes, 4 lagos", "A cerca de 1 hora de Joinville"],
  },
  {
    slug: "ara-entre-jardins",
    nome: "ARA Entre Jardins",
    lugar: "Campo Alegre, SC",
    image: "/empreendimentos/ara-entre-jardins/fachada-6.webp",
    pos: "60% center",
    frase: "Sua casa no campo. Outro ritmo.",
    texto: "Casas de campo completas e prontas para viver, com participação a partir de 1/8 e escritura da sua fração.",
    numeros: ["Somente 8 casas", "235 m², 2 suítes e mezanino", "De 45 a 180 noites por ano"],
  },
];

const PERGUNTAS = [
  "Quero morar perto de tudo em Joinville. O que combina comigo?",
  "Procuro um terreno na serra para construir.",
  "Quero uma casa de campo pronta, sem ter que cuidar dela.",
];

export default function LandingEmpreendimentos() {
  useReveal();

  // Os links do menu usam /lp-empreendimentos#nome; quem chega por eles vai direto à página completa.
  useEffect(() => {
    const abrir = () => {
      const slug = window.location.hash.slice(1);
      if (paginas.some((p) => p.slug === slug)) window.location.replace(`/${slug}`);
    };
    abrir();
    window.addEventListener("hashchange", abrir);
    return () => window.removeEventListener("hashchange", abrir);
  }, []);

  const wa = getWhatsappUrl("Olá, Geovana! Vi a página de empreendimentos e gostaria de ajuda para escolher.");

  return (
    <main
      className="bg-[#f7f7f3] text-[#45472f] antialiased"
      style={{ ...fontesLanding, fontFamily: "var(--font-akzidenz), system-ui, sans-serif" }}
    >
      <LandingStyles />

      <section className="relative bg-[#3a3b27] px-5 pb-16 pt-14 text-center text-[#f7f7f3] md:px-8 md:pb-20 md:pt-20">
        <a href="/" className="absolute left-5 top-5 text-sm text-[#f7f7f3]/80 hover:text-white md:left-8">← Ir para o site</a>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-vertical-claro.svg" alt="Geovana Oliveira Curadoria Imobiliária" className="mx-auto h-20 w-auto md:h-24" />
        <h1 style={serif} className="mx-auto mt-10 max-w-4xl text-5xl font-medium leading-[1.02] md:text-7xl">
          Três lugares. <em className="text-[#cfcdb6]">Qual deles é o seu?</em>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-[#f7f7f3]/85">
          Na cidade, na serra ou em uma casa de campo pronta para chegar. Conheça cada empreendimento com calma.
        </p>
      </section>

      <section className="grid lg:grid-cols-3">
        {paginas.map((p, i) => (
          <a key={p.slug} id={p.slug} href={`/${p.slug}`} style={{ color: "#fff" }} className="group relative flex min-h-[560px] flex-col justify-end overflow-hidden bg-[#3a3b27] lg:min-h-[680px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" loading={i ? "lazy" : "eager"} style={{ objectPosition: p.pos }} className="absolute inset-0 h-full w-full object-cover transition duration-[1.8s] group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-[#1c1c10] via-[#1c1c10]/75 to-[#1c1c10]/5" />
            <span className="relative block p-7 pt-56 md:p-10 md:pt-56">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.3em] text-[#e6e0d2]">{p.lugar}</span>
              <span style={serif} className="mt-3 block text-4xl font-semibold leading-none md:text-5xl">{p.nome}</span>
              <span style={serif} className="mt-3 block text-2xl italic text-[#e6e0d2]">{p.frase}</span>
              <span className="mt-4 block font-light leading-relaxed text-white/90">{p.texto}</span>
              <span className="mt-5 block space-y-1.5 border-t border-white/25 pt-5 text-sm font-light text-white/90">
                {p.numeros.map((n) => <span key={n} className="block">{n}</span>)}
              </span>
              <span className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#afad91] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#45472f] transition group-hover:bg-[#f7f7f3]">
                Conhecer <ArrowRight size={16} />
              </span>
            </span>
          </a>
        ))}
      </section>

      <section id="assistente" className="py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
          <div data-reveal>
            <Eyebrow n="01">Assistente de Soluções</Eyebrow>
            <h2 style={serif} className="text-4xl font-light md:text-6xl">Em dúvida entre a cidade e a serra?</h2>
            <p className="mt-6 max-w-lg font-light leading-relaxed text-[#45472f]/85">
              Conte ao assistente como é a sua rotina e o que você imagina. Ele compara os três empreendimentos e, quando você quiser, a Geovana continua a conversa.
            </p>
            <a href={wa} target="_blank" rel="noreferrer" style={{ gap: 12 }} className="ara-btn mt-8 rounded-full bg-[#45472f] px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#f7f7f3] transition hover:bg-[#5b5d43]">
              <MessageCircle size={16} /> <span className="ara-t">Falar com a Geovana</span>
            </a>
          </div>
          <div data-reveal className="divide-y divide-[#45472f]/15 border-y border-[#45472f]/15">
            {PERGUNTAS.map((q) => (
              <button key={q} type="button" onClick={() => abrirAssistente(q)} className="flex w-full items-center justify-between gap-6 py-6 text-left transition hover:text-[#8e795e]">
                <span style={serif} className="text-2xl md:text-3xl">{q}</span>
                <Sparkles size={18} className="shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#2f3022] px-5 pb-28 pt-12 text-sm text-[#f7f7f3]/70 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4">
          <p>{siteConfig.name} · CRECI 43844</p>
          <a href="/" className="hover:text-[#afad91]">geooliveiraimoveis.com.br</a>
        </div>
        <p className="mx-auto mt-6 max-w-7xl border-t border-[#f7f7f3]/10 pt-6 text-[11px] leading-relaxed text-[#f7f7f3]/60">
          Imagens meramente ilustrativas, divulgadas pelos empreendedores. Metragens, prazos e disponibilidade podem mudar e devem ser confirmados nos documentos de cada empreendimento.
        </p>
      </footer>

      <a href={wa} target="_blank" rel="noreferrer" aria-label="Conversar no WhatsApp" className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#afad91] text-[#45472f] shadow-xl transition hover:scale-105">
        <MessageCircle size={24} />
      </a>
    </main>
  );
}
