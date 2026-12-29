import type { Metadata } from "next";
import type { CSSProperties } from "react";

// Usa as fontes da marca Geovana Oliveira (carregadas no layout raiz):
// Cormorant Garamond para títulos e Akzidenz Grotesk para textos.
const fontes = {
  "--font-ara-serif": "var(--font-cormorant), Georgia, serif",
  "--font-ara-sans": "var(--font-akzidenz), \"Helvetica Neue\", Arial, sans-serif",
} as CSSProperties;

export const metadata: Metadata = {
  title: "ARA Entre Jardins | Casa de campo em Campo Alegre, SC | Geovana Oliveira",
  description:
    "Sua casa no campo. Outro ritmo. Residência de alto padrão em Campo Alegre (SC), mobiliada e pronta para viver, com participação a partir de 1/8 e escritura da sua fração.",
  icons: { icon: "/brand/simbolo.svg" },
  openGraph: {
    title: "ARA Entre Jardins | Campo Alegre, SC",
    description:
      "Os melhores dias do ano têm um endereço. Casa de campo completa, com piscina aquecida, spa e fire pit.",
    images: ["/empreendimentos/ara-entre-jardins/fachada-6.webp"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function AraLayout({ children }: { children: React.ReactNode }) {
  return <div style={fontes}>{children}</div>;
}
