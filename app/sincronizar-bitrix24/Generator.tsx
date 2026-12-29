"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { buildBookmarklet } from "@/lib/bitrix24-bookmarklet";

export function BitrixBookmarkletGenerator() {
  const [secret, setSecret] = useState("");
  const [catalogId, setCatalogId] = useState("15");
  const [sectionId, setSectionId] = useState("3");
  const linkRef = useRef<HTMLAnchorElement>(null);

  const href = useMemo(() => {
    if (!secret || typeof window === "undefined") return "";
    return buildBookmarklet({
      siteUrl: window.location.origin,
      secret,
      catalogId: Number(catalogId) || 15,
      sectionId: Number(sectionId) || null,
    });
  }, [secret, catalogId, sectionId]);

  // O React bloqueia/alerta links "javascript:" no JSX; o endereço é aplicado direto no elemento.
  useEffect(() => {
    if (linkRef.current && href) linkRef.current.setAttribute("href", href);
  }, [href]);

  return (
    <div className="mt-10 border border-areia bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="sm:col-span-3">
          <label htmlFor="secret" className="brand-label">Senha de sincronização</label>
          <input
            id="secret"
            type="password"
            autoComplete="off"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            className="brand-input mt-2"
            placeholder="A mesma senha de BITRIX24_SYNC_SECRET na Vercel"
          />
        </div>
        <div>
          <label htmlFor="catalog" className="brand-label">ID do catálogo</label>
          <input id="catalog" value={catalogId} onChange={(e) => setCatalogId(e.target.value)} className="brand-input mt-2" inputMode="numeric" />
        </div>
        <div>
          <label htmlFor="section" className="brand-label">ID da seção Imóveis</label>
          <input id="section" value={sectionId} onChange={(e) => setSectionId(e.target.value)} className="brand-input mt-2" inputMode="numeric" />
        </div>
      </div>

      <div className="mt-8 border-t border-areia pt-8">
        {href ? (
          <>
            <p className="text-sm text-textoSuave">
              Arraste o botão abaixo para a barra de favoritos do navegador:
            </p>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              ref={linkRef}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert("Arraste este botão para a barra de favoritos e use-o dentro do Bitrix24.");
              }}
              className="btn btn-primary mt-4 cursor-grab"
            >
              Enviar imóveis ao site
            </a>
            <ol className="mt-8 list-decimal space-y-2 pl-5 text-sm leading-7 text-textoSuave">
              <li>Mostre a barra de favoritos (Ctrl+Shift+B no Chrome/Edge).</li>
              <li>Arraste o botão verde para a barra.</li>
              <li>Abra o seu Bitrix24 (já logado) e clique no favorito.</li>
              <li>Aguarde o aviso no canto da tela; o resultado abre em uma nova aba.</li>
            </ol>
            <p className="mt-6 text-xs leading-5 text-textoSuave">
              O favorito guarda a senha de sincronização. Não compartilhe o botão com outras pessoas.
            </p>
          </>
        ) : (
          <p className="text-sm text-textoSuave">Digite a senha para gerar o botão.</p>
        )}
      </div>
    </div>
  );
}
