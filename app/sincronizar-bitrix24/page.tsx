import type { Metadata } from "next";
import { BitrixBookmarkletGenerator } from "./Generator";

export const metadata: Metadata = {
  title: "Sincronizar imóveis do Bitrix24",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <p className="brand-eyebrow">Área interna</p>
      <h1 className="mt-6 text-3xl text-cafe sm:text-4xl">
        Enviar imóveis do <em>Bitrix24</em> ao site
      </h1>
      <p className="mt-6 leading-8 text-textoSuave">
        Gere abaixo o botão de favoritos. Sempre que cadastrar ou alterar um imóvel no
        catálogo do Bitrix24, abra o Bitrix24 e clique nesse favorito: os imóveis da seção
        Imóveis são enviados e o resultado abre em uma nova aba.
      </p>
      <BitrixBookmarkletGenerator />
    </main>
  );
}
