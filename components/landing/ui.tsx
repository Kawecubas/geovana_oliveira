"use client";

// Peças visuais das páginas de empreendimento (ARA, Cidade das Águas e Paraíso das Araucárias).
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export const serif = { fontFamily: "var(--font-ara-serif), Georgia, serif" };

export function LandingStyles() {
  return (
    <style dangerouslySetInnerHTML={{ __html: `
        [data-reveal]{opacity:0;transform:translateY(28px);transition:opacity 1s ease,transform 1s cubic-bezier(.2,.7,.2,1)}
        [data-reveal].ara-in{opacity:1;transform:none}
        @keyframes araZoom{from{transform:scale(1.08)}to{transform:scale(1)}}
        .ara-zoom{animation:araZoom 14s ease-out both}
        .ara-strike{position:relative}
        .ara-strike::after{content:"";position:absolute;left:-4%;right:-4%;top:52%;height:1px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .9s ease .3s}
        .ara-in .ara-strike::after{transform:scaleX(1)}
        .ara-noscroll::-webkit-scrollbar{display:none}
        .ara-noscroll{scrollbar-width:none}
        .ara-btn{display:inline-flex!important;align-items:center;justify-content:center;text-align:center;line-height:1;white-space:nowrap}
        .ara-btn .ara-t{margin-right:-0.2em;line-height:1}
        .ara-cta{color:#fff}.ara-cta:hover{color:#45472f;background:#afad91}
        .ara-nav a{color:#fff;transition:color .2s}.ara-nav a:hover{color:#cfc9ba}
        @media (prefers-reduced-motion: reduce){[data-reveal]{opacity:1;transform:none;transition:none}.ara-zoom{animation:none}}
      ` }} />
  );
}

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("ara-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}


export function Eyebrow({ n, children, light = false }: { n: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] ${
        light ? "text-[#afad91]" : "text-[#8e795e]"
      }`}
    >
      <span className={light ? "text-[#f7f7f3]/60" : "text-[#45472f]/50"}>{n}</span>
      <span className={`h-px w-10 ${light ? "bg-[#afad91]/60" : "bg-[#8e795e]/50"}`} />
      {children}
    </p>
  );
}


/* ---------- ampliação de imagens ---------- */

export type LbItem = { src: string; caption?: string };

export function ZoomHint() {
  return (
    <span className="pointer-events-none absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/40 text-[#f7f7f3] opacity-0 backdrop-blur transition group-hover:opacity-100 max-md:opacity-80">
      <Expand size={15} />
    </span>
  );
}

export function useModalLock(onClose: () => void, extraKeys?: (e: KeyboardEvent) => void) {
  const closeRef = useRef(onClose);
  const keysRef = useRef(extraKeys);
  closeRef.current = onClose;
  keysRef.current = extraKeys;
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      keysRef.current?.(e);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, []);
}

export function Lightbox({ items, start, onClose }: { items: LbItem[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const touchX = useRef<number | null>(null);
  const n = items.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  useModalLock(onClose, (e) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  });
  const item = items[i];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Imagem ampliada"
      className="fixed inset-0 z-[100] flex flex-col bg-[#2f3022]/97"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 text-[#f7f7f3]/70">
        <span className="text-[11px] uppercase tracking-[0.3em]">
          {n > 1 ? `${i + 1} / ${n}` : ""}
        </span>
        <button aria-label="Fechar" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full border border-[#f7f7f3]/25 text-[#f7f7f3] hover:bg-[#f7f7f3] hover:text-[#45472f]">
          <X size={18} />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={item.src}
          src={item.src}
          alt={item.caption || ""}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full select-none rounded-sm object-contain shadow-2xl"
          style={{ animation: "araFade .35s ease" }}
        />
        {n > 1 && (
          <>
            <button
              aria-label="Anterior"
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-[#f7f7f3]/25 text-[#f7f7f3] hover:bg-[#f7f7f3] hover:text-[#45472f] md:grid"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              aria-label="Próxima"
              onClick={(e) => { e.stopPropagation(); go(1); }}
              className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-[#f7f7f3]/25 text-[#f7f7f3] hover:bg-[#f7f7f3] hover:text-[#45472f] md:grid"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
      <p style={serif} className="px-5 py-5 text-center text-lg italic text-[#f7f7f3]/80 md:text-xl">
        {item.caption}
      </p>
      <style dangerouslySetInnerHTML={{ __html: "@keyframes araFade{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:none}}" }} />
    </div>
  );
}

