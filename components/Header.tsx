"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getWhatsappUrl, siteConfig } from "@/lib/site";

export function Header() {
  const path = usePathname();
  const [open, set] = useState<"menu" | "featured" | null>(null);
  const [items, show] = useState<{ href: string; title: string }[]>([]);
  const header = useRef<HTMLElement>(null);
  const close = () => set(null);
  useEffect(() => {
    close();
    const controller = new AbortController();
    const refresh = () =>
      fetch("/api/destaques", { signal: controller.signal, cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data) show(data);
        })
        .catch(() => {});
    refresh();
    window.addEventListener("focus", refresh);
    return () => {
      controller.abort();
      window.removeEventListener("focus", refresh);
    };
  }, [path]);
  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        header.current
          ?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')
          ?.focus();
        close();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header className="geo-nav" ref={header}>
      <div className="geo-bar">
        <nav aria-label="Principal" className="geo-links">
          <button
            aria-label={open === "menu" ? "Fechar menu" : "Abrir menu"}
            aria-controls="geo-menu"
            aria-expanded={open === "menu"}
            onClick={() => set(open === "menu" ? null : "menu")}
          >
            {open === "menu" ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="geo-drop" id="geo-menu" hidden={open !== "menu"}>
            <Link href="/imoveis" onClick={close}>
              Imóveis
            </Link>
            {siteConfig.navigation.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                aria-current={path === i.href ? "page" : undefined}
                onClick={close}
              >
                {i.label}
              </Link>
            ))}
          </div>
          <Link href="/imoveis" onClick={close}>
            Imóveis
          </Link>
          <Link href="/sobre-geovana" onClick={close}>
            Sobre
          </Link>
          {!!items.length && (
            <>
              <button
                className="geo-feature"
                aria-controls="geo-featured"
                aria-expanded={open === "featured"}
                onClick={() => set(open === "featured" ? null : "featured")}
              >
                Destaques <ChevronDown size={15} />
              </button>
              <div
                id="geo-featured"
                className="geo-drop"
                hidden={open !== "featured"}
              >
                {items.map((i) => (
                  <a key={i.href} href={i.href} onClick={close}>
                    {i.title}
                  </a>
                ))}
              </div>
            </>
          )}
        </nav>
        <Link href="/" onClick={close}>
          <img src="/brand/logo-vertical.svg" alt="Geovana Oliveira · Início" />
        </Link>
        <a
          href={getWhatsappUrl()}
          aria-label="Fale comigo pelo WhatsApp"
          className="olive"
          onClick={close}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={19} />
          <span>Fale comigo</span>
        </a>
      </div>
    </header>
  );
}
