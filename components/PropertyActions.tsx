"use client";
import { useEffect, useState } from "react";
export function PropertyActions({ slug }: { slug: string }) {
  const [fav, set] = useState(false),
    [copied, copy] = useState(false);
  const key = "favorito:" + slug;
  useEffect(() => set(localStorage.getItem(key) === "1"), [key]);
  return (
    <div className="flex flex-wrap justify-between gap-3 mb-5">
      <a href="/imoveis">← Voltar aos imóveis</a>
      <button
        className="ml-auto cursor-pointer"
        aria-pressed={fav}
        onClick={() => {
          if (fav) localStorage.removeItem(key);
          else localStorage.setItem(key, "1");
          set(!fav);
        }}
      >
        {fav ? "♥ Favorito" : "♡ Favoritar"}
      </button>
      <button
        className="cursor-pointer"
        onClick={async () => {
          try {
            if (navigator.share) await navigator.share({ url: location.href });
            else {
              await navigator.clipboard.writeText(location.href);
              copy(true);
            }
          } catch {}
        }}
      >
        {copied ? "Link copiado" : "Compartilhar ↗"}
      </button>
    </div>
  );
}
