import { bianca } from "@/lib/bianca";
export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { PaginaImoveisEscolas } from "@/components/PaginaImoveisEscolas";

// Página personalizada: fica fora do Google (só abre para quem tem o link).
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Curadoria exclusiva para a Bianca | Geovana Oliveira",
  description:
    "Seleção de imóveis de alto padrão em Joinville perto das melhores escolas.",
};

export default async function CuradoriaBiancaPage() {
  const selection = await bianca(false);
  return (
    <PaginaImoveisEscolas
      eyebrow="Curadoria exclusiva · Joinville"
      titulo={
        selection?.title ??
        "Bianca, segue uma curadoria das melhores opções para sua família"
      }
      descricao={
        selection?.message ??
        "Imóveis de alto padrão selecionados perto das melhores escolas de Joinville. Filtre por bairro, metragem, quartos e distância até o colégio, veja tudo no mapa e fale direto com a Geovana."
      }
      origem="curadoria-bianca"
      linkAlternativo={{
        href: "/curadoria-bianca/consulta-guiada",
        texto: "Prefere ir passo a passo? Abra a consulta guiada →",
      }}
    />
  );
}
