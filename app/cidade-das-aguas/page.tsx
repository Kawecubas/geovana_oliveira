import type { Metadata } from "next";
import { EmpreendimentoLanding } from "@/components/landing/EmpreendimentoLanding";
import { cidadeDasAguas } from "@/components/landing/dados";
import { fontesLanding } from "@/components/landing/fontes";

export const metadata: Metadata = {
  title: "Cidade das Águas | Bairro planejado em Joinville, SC | Geovana Oliveira",
  description:
    "Morar, trabalhar, estudar e se divertir no mesmo bairro. Conheça os residenciais Arium, Arbo e Nola, de 38 a 500 m², em Joinville (SC).",
  alternates: { canonical: "/cidade-das-aguas" },
  openGraph: {
    title: "Cidade das Águas | Bairro planejado em Joinville, SC",
    description: "Morar, trabalhar, estudar e se divertir no mesmo bairro. Conheça os residenciais Arium, Arbo e Nola, de 38 a 500 m², em Joinville (SC).",
    images: ["/empreendimentos/cidade-das-aguas/praca-central.webp"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function Page() {
  return (
    <div style={fontesLanding}>
      <EmpreendimentoLanding e={cidadeDasAguas} />
    </div>
  );
}
