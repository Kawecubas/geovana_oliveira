import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Empreendimentos em Joinville e Campo Alegre, SC | Geovana Oliveira",
  description:
    "Conheça Cidade das Águas, em Joinville, e Paraíso das Araucárias e ARA Entre Jardins, em Campo Alegre, com atendimento da Geovana Oliveira.",
  alternates: { canonical: "/lp-empreendimentos" },
};

export default function LpEmpreendimentosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
