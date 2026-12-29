import type { Metadata } from "next";
import { EmpreendimentoLanding } from "@/components/landing/EmpreendimentoLanding";
import { paraisoDasAraucarias } from "@/components/landing/dados";
import { fontesLanding } from "@/components/landing/fontes";

export const metadata: Metadata = {
  title: "Paraíso das Araucárias | Condomínio em Campo Alegre, SC | Geovana Oliveira",
  description:
    "Lagos, araucárias e lotes a partir de 1.200 m² na serra catarinense. Conheça o Paraíso das Araucárias, em Campo Alegre (SC).",
  alternates: { canonical: "/paraiso-das-araucarias" },
  openGraph: {
    title: "Paraíso das Araucárias | Condomínio em Campo Alegre, SC",
    description: "Lagos, araucárias e lotes a partir de 1.200 m² na serra catarinense. Conheça o Paraíso das Araucárias, em Campo Alegre (SC).",
    images: ["/empreendimentos/paraiso-das-araucarias/foto-6.webp"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function Page() {
  return (
    <div style={fontesLanding}>
      <EmpreendimentoLanding e={paraisoDasAraucarias} />
    </div>
  );
}
