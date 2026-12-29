"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Expand, MapPin, MessageCircle, Minus, Plus, Sparkles } from "lucide-react";
import { getWhatsappUrl, siteConfig } from "@/lib/site";
import { abrirAssistente } from "@/components/AssistenteChat";
import type { Empreendimento } from "./dados";
import { Eyebrow, LandingStyles, Lightbox, ZoomHint, serif, useReveal, type LbItem } from "./ui";

/** Página de empreendimento com a mesma linguagem visual do ARA Entre Jardins. */
export function EmpreendimentoLanding({ e }: { e: Empreendimento }) {
  useReveal();
  const [idx, setIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState<{ items: LbItem[]; index: number } | null>(null);
  const openLb = (items: LbItem[], index: number) => setLightbox({ items, index });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const wa = getWhatsappUrl(`Olá, Geovana! Vi a página d${e.artigo} ${e.nome} e gostaria de receber mais informações.`);
  const slides = e.tour.slides;
  const slide = slides[idx];
  const andar = (d: number) => setIdx((idx + d + slides.length) % slides.length);
  const seta =
    "grid h-12 w-12 place-items-center rounded-full border border-[#f7f7f3]/30 transition hover:bg-[#f7f7f3] hover:text-[#45472f]";

  return (
    <main
      className="bg-[#f7f7f3] text-[#45472f] antialiased"
      style={{ fontFamily: "var(--font-ara-sans), system-ui, sans-serif" }}
    >
      <LandingStyles />

      {/* Cabeçalho */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled ? "bg-[#3a3b27]/90 py-3 backdrop-blur-md" : "py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <a href="#topo" style={{ color: "#ffffff" }} className="flex min-w-0 items-center gap-4" aria-label={`Geovana Oliveira apresenta ${e.nome}`}>
            <span
              className={`hidden items-center gap-4 overflow-hidden transition-all duration-500 xl:flex ${
                scrolled ? "max-w-[300px] opacity-100" : "max-w-0 opacity-0"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-horizontal-claro.svg" alt="" style={{ height: 30, width: "auto", flexShrink: 0 }} />
              <span className="h-8 w-px shrink-0 bg-[#f7f7f3]/25" />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span style={serif} className="text-xl font-semibold tracking-[0.06em] md:text-2xl">{e.marca.linha1}</span>
              <span className="mt-1.5 text-[9px] uppercase tracking-[0.35em] text-[#cfc9ba]">{e.marca.linha2}</span>
            </span>
          </a>
          <nav className="ara-nav hidden items-center gap-7 text-[12px] font-semibold uppercase tracking-[0.18em] lg:flex">
            <a href="#bairro">{e.sonho.rotulo}</a>
            <a href="#projeto">{e.tour.menu}</a>
            <a href="#localizacao">Localização</a>
            <a href="#galeria">Galeria</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a
            style={{ color: "#ffffff" }}
            href="#contato"
            className="ara-btn ara-cta shrink-0 rounded-full border border-[#afad91]/80 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.2em] transition"
          >
            <span className="ara-t">Contato</span>
          </a>
        </div>
      </header>

      {/* Em telas baixas (notebook) a abertura encolhe para os botões não ficarem sob o "Voltar" */}
      <style>{`
        @media (min-width: 768px) and (max-height: 860px) {
          .lp-abertura { padding-top: 96px !important; }
          .lp-abertura > div:first-child { margin-bottom: 16px; }
          .lp-abertura > div:first-child img { height: 60px !important; }
          .lp-abertura > p { margin-bottom: 14px; }
          .lp-abertura > h1 { font-size: min(4.6rem, 10vh); }
          .lp-abertura > h1 + p { margin-top: 16px; font-size: 1.2rem; }
          .lp-abertura > h1 + p + div { margin-top: 22px; }
        }
      `}</style>

      {/* Abertura */}
      <section id="topo" className="relative overflow-hidden bg-[#3a3b27]" style={{ minHeight: "100svh", display: "flex", flexDirection: "column" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={e.hero.image}
          alt={`${e.nome}, ${e.marca.linha2}`}
          className="ara-zoom absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 0.62, objectPosition: e.hero.pos ?? "center" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(20,20,12,.8) 0%, rgba(20,20,12,.4) 55%, rgba(20,20,12,.1) 100%), linear-gradient(180deg, rgba(20,20,12,.6) 0%, rgba(20,20,12,.05) 40%, rgba(20,20,12,.85) 100%)",
          }}
        />
        <div
          className="lp-abertura relative z-10 mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-24"
          style={{ width: "100%", flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", paddingTop: "clamp(130px, 16vh, 170px)" }}
        >
          <div className="mb-8 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo-vertical-claro.svg"
              alt="Geovana Oliveira Curadoria Imobiliária"
              style={{ height: "clamp(64px, 7vw, 96px)", width: "auto", filter: "drop-shadow(0 4px 18px rgba(0,0,0,.55))" }}
            />
            <span style={{ ...serif, color: "#ffffff", textShadow: "0 2px 12px rgba(0,0,0,.6)" }} className="text-3xl font-semibold italic md:text-4xl">
              apresenta
            </span>
          </div>
          <p style={{ color: "#e6e0d2", textShadow: "0 2px 10px rgba(0,0,0,.6)" }} className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] md:text-sm">
            <MapPin size={16} strokeWidth={2.4} /> {e.cidade}
            <span className="mx-1 hidden text-[#f7f7f3]/40 sm:inline">|</span>
            <span className="w-full sm:w-auto">{e.destaque}</span>
          </p>
          <h1 style={{ ...serif, color: "#ffffff", textShadow: "0 4px 24px rgba(0,0,0,.55)" }} className="max-w-5xl text-5xl font-bold leading-[0.98] md:text-7xl lg:text-[6.8rem]">
            {e.hero.titulo}
            <br />
            <em style={{ color: "#e6e0d2" }}>{e.hero.tituloEm}</em>
          </h1>
          <p style={{ color: "#ffffff", textShadow: "0 2px 12px rgba(0,0,0,.6)" }} className="mt-7 max-w-xl text-xl font-medium md:text-2xl">
            {e.hero.frase}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#bairro" style={{ padding: "16px 32px", gap: 12 }} className="ara-btn group rounded-full bg-[#afad91] text-[13px] font-semibold uppercase tracking-[0.2em] text-[#45472f] transition hover:bg-[#f7f7f3]">
              <span className="ara-t">{e.hero.botao}</span>
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </a>
            <a href={wa} target="_blank" rel="noreferrer" style={{ padding: "16px 32px", gap: 12 }} className="ara-btn rounded-full border border-[#f7f7f3]/60 bg-[#3a3b27]/30 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#f7f7f3] backdrop-blur transition hover:border-[#f7f7f3]">
              <MessageCircle size={16} /> <span className="ara-t">WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 01 */}
      <section id="bairro" className="scroll-mt-16 py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div data-reveal><Eyebrow n="01">{e.sonho.rotulo}</Eyebrow></div>
          <div className="ara-noscroll -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">
            {e.sonho.fotos.map((s, i) => (
              <figure
                key={s.src}
                data-reveal
                style={{ transitionDelay: `${i * 120}ms` }}
                className="group relative aspect-[3/4] w-[78%] shrink-0 cursor-zoom-in snap-center overflow-hidden rounded-sm md:w-auto"
                onClick={() => openLb(e.sonho.fotos, i)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt="" loading="lazy" style={{ objectPosition: s.pos }} className="h-full w-full object-cover transition duration-[1.5s] group-hover:scale-105" />
                <ZoomHint />
                <figcaption style={serif} className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-6 pt-20 text-2xl italic text-[#f7f7f3]">
                  {s.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mx-auto mt-28 max-w-4xl text-center" data-reveal>
            <p style={serif} className="text-3xl font-light leading-snug md:text-5xl">
              {e.sonho.abertura}
              <br />
              <span className="text-[#45472f]/60">{e.sonho.aberturaSuave}</span>
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4 text-sm uppercase tracking-[0.35em] text-[#8e795e]">
              {e.sonho.palavras.map((w) => <span key={w} className="ara-strike">{w}</span>)}
            </div>
            <p style={serif} className="mt-14 text-2xl italic md:text-4xl">{e.sonho.fecho}</p>
          </div>
        </div>
      </section>

      {/* Apresentação */}
      <section className="relative overflow-hidden bg-[#45472f] text-[#f7f7f3]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:px-8 md:py-32">
          <div data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={e.apresentacao.image} alt={e.apresentacao.alt} loading="lazy" className="aspect-[4/5] w-full rounded-sm object-cover" />
          </div>
          <div data-reveal>
            <h2 style={serif} className="text-3xl font-light leading-snug md:text-4xl">{e.apresentacao.titulo}</h2>
            <p className="mt-6 font-light leading-relaxed text-[#f7f7f3]/80">{e.apresentacao.texto}</p>
            <p className="mt-6 inline-flex items-center gap-3 rounded-3xl border border-[#afad91]/50 px-5 py-2.5 text-[11px] uppercase leading-relaxed tracking-[0.2em] text-[#cfcdb6]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#afad91]" /> {e.apresentacao.selo}
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-[#f7f7f3]/10 sm:grid-cols-3">
              {e.apresentacao.numeros.map((s) => (
                <div key={s.label} className="bg-[#45472f] p-4 lg:p-5">
                  <dt style={serif} className="text-2xl text-[#cfcdb6] lg:text-[1.7rem]">{s.value}</dt>
                  <dd className="mt-1 text-[11px] uppercase leading-relaxed tracking-[0.12em] text-[#f7f7f3]/70">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 02 */}
      <section id="projeto" className="bg-[#3a3b27] py-24 text-[#f7f7f3] md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
            <div>
              <Eyebrow n="02" light>{e.tour.rotulo}</Eyebrow>
              <h2 style={serif} className="max-w-2xl text-4xl font-light md:text-6xl">{e.tour.titulo}</h2>
            </div>
            <div className="flex gap-3">
              <button aria-label="Anterior" onClick={() => andar(-1)} className={seta}><ChevronLeft size={18} /></button>
              <button aria-label="Próximo" onClick={() => andar(1)} className={seta}><ChevronRight size={18} /></button>
            </div>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end" data-reveal>
            <div
              className="group relative aspect-[16/10] cursor-zoom-in overflow-hidden rounded-sm"
              onClick={() => openLb(slides.map((h) => ({ src: h.image, caption: h.tag })), idx)}
            >
              <ZoomHint />
              {slides.map((s, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={s.image}
                  src={s.image}
                  alt={i === idx ? s.tag : ""}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === idx ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
            <div className="lg:min-h-[270px]">
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#cfcdb6]">
                {String(idx + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")} · {slide.tag}
              </p>
              <h3 style={serif} className="mt-4 text-3xl font-light md:text-4xl">{slide.title}</h3>
              <p className="mt-4 font-light leading-relaxed text-[#f7f7f3]/75">{slide.text}</p>
              <div className="mt-6 flex">
                {slides.map((s, i) => (
                  <button key={s.image} aria-label={`Ver ${s.tag}`} aria-current={i === idx} onClick={() => setIdx(i)} className="flex-1 py-3 pr-1.5">
                    <span className={`block h-[3px] rounded-full transition ${i === idx ? "bg-[#afad91]" : "bg-[#f7f7f3]/20"}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-20 grid gap-px overflow-hidden rounded-sm bg-[#f7f7f3]/10 lg:grid-cols-3">
            {e.tour.grupos.map((g, i) => (
              <div key={g.title} data-reveal style={{ transitionDelay: `${i * 100}ms` }} className="bg-[#3a3b27] p-8">
                <h3 style={serif} className="text-2xl text-[#cfcdb6]">{g.title}</h3>
                <ul className="mt-5 space-y-3 text-sm font-light text-[#f7f7f3]/80">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-3"><Check size={15} className="mt-0.5 shrink-0 text-[#afad91]" />{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center" data-reveal>
            <p style={serif} className="text-2xl italic text-[#f7f7f3]/85 md:text-3xl">{e.tour.fecho}</p>
            <button type="button" onClick={abrirAssistente} style={{ gap: 12 }} className="ara-btn mt-8 rounded-full border border-[#afad91]/70 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#f7f7f3] transition hover:bg-[#afad91] hover:text-[#45472f]">
              <Sparkles size={15} /> <span className="ara-t">Perguntar ao assistente</span>
            </button>
          </div>
        </div>
      </section>

      {/* 03 */}
      <section className="bg-[#e6e0d2] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-10 md:grid-cols-2" data-reveal>
            <div>
              <Eyebrow n="03">Estilo de vida</Eyebrow>
              <h2 style={serif} className="text-4xl font-light md:text-6xl">{e.vida.titulo}</h2>
            </div>
            <p className="self-end font-light leading-relaxed text-[#45472f]/85">{e.vida.texto}</p>
          </div>
          <div className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2">
            {e.vida.itens.map((l, i) => (
              <article key={l.title} data-reveal style={{ transitionDelay: `${(i % 2) * 120}ms` }} className="group">
                <div className="relative aspect-[16/10] cursor-zoom-in overflow-hidden rounded-sm" onClick={() => openLb(e.vida.itens.map((x) => ({ src: x.image, caption: x.title })), i)}>
                  <ZoomHint />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-[1.5s] group-hover:scale-105" />
                </div>
                <h3 style={serif} className="mt-5 text-2xl md:text-3xl">{l.title}</h3>
                <p className="mt-2 font-light text-[#45472f]/80">{l.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 */}
      <section id="localizacao" className="scroll-mt-10 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
          <div data-reveal>
            <Eyebrow n="04">Localização</Eyebrow>
            <h2 style={serif} className="text-4xl font-light md:text-5xl">
              {e.local.titulo} <em className="text-[#8e795e]">{e.local.tituloEm}</em>
            </h2>
            {e.local.paragrafos.map((p) => (
              <p key={p} className="mt-6 font-light leading-relaxed text-[#45472f]/85">{p}</p>
            ))}
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-[#45472f]/15 pt-8">
              {e.local.pontos.map((p) => (
                <div key={p.label}>
                  <dt style={serif} className="text-3xl md:text-4xl">{p.value}</dt>
                  <dd className="mt-1 text-sm font-light text-[#45472f]/80">{p.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal className="overflow-hidden rounded-sm border border-[#45472f]/10">
            <iframe title={e.local.mapaTitulo} src={e.local.mapa} className="h-[420px] w-full grayscale-[40%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="galeria" className="scroll-mt-10 pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 style={serif} className="mx-auto max-w-3xl text-center text-4xl font-light md:text-5xl" data-reveal>{e.galeria.titulo}</h2>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {e.galeria.fotos.slice(0, 6).map((g, i) => (
              <div
                key={g.src}
                data-reveal
                style={{ transitionDelay: `${(i % 3) * 100}ms` }}
                className={`group relative cursor-zoom-in overflow-hidden rounded-sm ${i === 0 ? "col-span-2 row-span-2 aspect-[3/2] md:aspect-auto" : i === 5 ? "col-span-2 aspect-[3/2] md:col-span-1" : "aspect-[3/2]"}`}
                onClick={() => openLb(e.galeria.fotos, i)}
              >
                <ZoomHint />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={`${e.nome} · ${g.caption}`} loading="lazy" className="h-full w-full object-cover transition duration-[1.5s] group-hover:scale-105" />
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button type="button" onClick={() => openLb(e.galeria.fotos, 0)} style={{ gap: 12 }} className="ara-btn rounded-full border border-[#45472f]/25 px-6 py-3.5 text-[11px] uppercase tracking-[0.25em] transition hover:bg-[#45472f] hover:text-[#f7f7f3]">
              <Expand size={14} /> <span className="ara-t">Ver as {e.galeria.fotos.length} imagens</span>
            </button>
          </div>
        </div>
      </section>

      {/* 05 */}
      <section id="duvidas" className="scroll-mt-10 border-t border-[#45472f]/10 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.6fr]">
          <div data-reveal>
            <Eyebrow n="05">Dúvidas frequentes</Eyebrow>
            <h2 style={serif} className="text-4xl font-light md:text-5xl">O que você precisa saber antes de decidir.</h2>
          </div>
          <div className="divide-y divide-[#45472f]/10 border-y border-[#45472f]/10" data-reveal>
            {e.faq.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q}>
                  <button onClick={() => setOpenFaq(open ? null : i)} aria-expanded={open} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                    <span style={serif} className="text-xl md:text-2xl">{f.q}</span>
                    {open ? <Minus size={18} className="shrink-0" /> : <Plus size={18} className="shrink-0" />}
                  </button>
                  <div className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                    <p className="overflow-hidden font-light leading-relaxed text-[#45472f]/85">{f.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06 */}
      <section id="contato" className="relative overflow-hidden bg-[#3a3b27] text-[#f7f7f3]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={e.contato.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-2 lg:items-center">
          <div data-reveal>
            <Eyebrow n="06" light>Fale com uma especialista</Eyebrow>
            <h2 style={serif} className="text-4xl font-light md:text-6xl">{e.contato.titulo}</h2>
            <p className="mt-6 max-w-md font-light leading-relaxed text-[#f7f7f3]/85">{e.contato.texto}</p>
          </div>
          <div data-reveal><FormularioContato e={e} /></div>
        </div>
      </section>

      <footer className="bg-[#2f3022] px-5 pb-28 pt-14 text-[#f7f7f3]/70 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 text-sm md:grid-cols-3">
            <div>
              <p style={serif} className="text-3xl text-[#f7f7f3]">{e.marca.linha1}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.35em] text-[#afad91]">{e.marca.linha2}</p>
            </div>
            <div className="space-y-1">
              {e.rodape.creditos.map((c) => (
                <p key={c.rotulo}><span className="text-[#f7f7f3]/55">{c.rotulo}</span> {c.valor}</p>
              ))}
              <p><span className="text-[#f7f7f3]/55">Atendimento:</span> {siteConfig.name} · CRECI 43844</p>
            </div>
            <div className="space-y-2 md:text-right">
              <a href="/" className="block hover:text-[#afad91]">geooliveiraimoveis.com.br</a>
              <a href="/lp-empreendimentos" className="block hover:text-[#afad91]">Outros empreendimentos</a>
              <a href="#topo" className="block hover:text-[#afad91]">Voltar ao topo ↑</a>
            </div>
          </div>
          <p className="mt-12 border-t border-[#f7f7f3]/10 pt-6 text-[11px] leading-relaxed text-[#f7f7f3]/60">{e.rodape.aviso}</p>
        </div>
      </footer>

      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar no WhatsApp"
        className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#afad91] text-[#45472f] shadow-xl transition hover:scale-105"
      >
        <MessageCircle size={24} />
      </a>
      {lightbox && <Lightbox items={lightbox.items} start={lightbox.index} onClose={() => setLightbox(null)} />}
    </main>
  );
}

function FormularioContato({ e }: { e: Empreendimento }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const campo = (k: string) => String(fd.get(k) || "").trim();
    const [name, phone, city, opcao] = ["name", "phone", "city", "opcao"].map(campo);
    if (phone.replace(/\D/g, "").length < 10) return setError("Informe o WhatsApp com DDD.");
    if (!fd.get("consent")) return setError("Confirme o consentimento para continuar.");
    setError("");
    setStatus("sending");

    const detalhes = [city && `Cidade: ${city}`, opcao && `${e.contato.rotuloOpcao}: ${opcao}`].filter(Boolean);
    // Abre a janela antes do await para não ser bloqueada como pop-up.
    const win = window.open("", "_blank");
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          sourcePage: `/${e.slug}`,
          interest: `${e.nome} - ${e.marca.linha2}`,
          propertyType: opcao || "Empreendimento",
          message: detalhes.join(" | "),
        }),
      });
    } catch {
      // mesmo se o cadastro falhar, o WhatsApp segue abrindo
    }
    const url = getWhatsappUrl([`Olá, Geovana! Tenho interesse n${e.artigo} ${e.nome}.`, `Nome: ${name}`, ...detalhes].join("\n"));
    if (win) win.location.href = url;
    else window.location.href = url;
    setStatus("done");
    form.reset();
  }

  const field =
    "mt-2 w-full rounded-sm border border-[#f7f7f3]/25 bg-[#f7f7f3]/5 px-4 py-3.5 text-base text-[#f7f7f3] placeholder:text-[#f7f7f3]/45 outline-none transition focus:border-[#afad91]";
  const rotulo = "block text-[11px] uppercase tracking-[0.25em] text-[#f7f7f3]/75";

  return (
    <form onSubmit={onSubmit} className="rounded-sm border border-[#f7f7f3]/15 bg-[#3a3b27]/80 p-7 backdrop-blur md:p-10">
      <label className={rotulo}>
        Nome
        <input name="name" required minLength={2} autoComplete="name" className={field} placeholder="Seu nome" />
      </label>
      <label className={`${rotulo} mt-5`}>
        WhatsApp com DDD
        <input name="phone" type="tel" required autoComplete="tel" className={field} placeholder="(47) 90000-0000" />
      </label>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className={rotulo}>
          Cidade (opcional)
          <input name="city" className={field} placeholder="Joinville" />
        </label>
        <label className={rotulo}>
          {e.contato.rotuloOpcao}
          <select name="opcao" className={field} defaultValue="">
            <option value="" className="text-[#45472f]">Ainda não sei</option>
            {e.contato.opcoes.map((o) => <option key={o} value={o} className="text-[#45472f]">{o}</option>)}
          </select>
        </label>
      </div>
      <label className="mt-6 flex items-start gap-3 text-xs font-light leading-relaxed text-[#f7f7f3]/75">
        <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 accent-[#afad91]" />
        Concordo com o contato sobre {e.artigo} {e.nome} e com o uso dos meus dados para este atendimento.
      </label>
      {error && <p role="alert" className="mt-3 text-sm text-[#f0b79c]">{error}</p>}
      <button disabled={status === "sending"} style={{ gap: 12 }} className="ara-btn mt-7 w-full rounded-full bg-[#afad91] px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#45472f] transition hover:bg-[#f7f7f3] disabled:opacity-60">
        <MessageCircle size={16} />
        <span className="ara-t">{status === "sending" ? "Enviando..." : "Falar pelo WhatsApp"}</span>
      </button>
      {status === "done" && <p role="status" className="mt-4 text-center text-sm text-[#cfcdb6]">Recebemos seu contato. Continue a conversa no WhatsApp.</p>}
    </form>
  );
}
