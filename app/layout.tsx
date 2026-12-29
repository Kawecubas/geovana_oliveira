import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import './globals.css';
import './showcase.css';
import { SiteShell } from "@/components/SiteShell";

// Tipografia do brandbook:
// - Cormorant Garamond: títulos em caixa alta e destaques em itálico (como nos posts do brandbook)
// - Akzidenz Grotesk: textos corridos, rótulos e botões
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/cormorant-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorant-medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-mediumitalic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/cormorant-semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorant-semibolditalic.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const akzidenz = localFont({
  src: [
    { path: "./fonts/light.otf", weight: "300", style: "normal" }, { path: "./fonts/akzidenz-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/akzidenz-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-akzidenz",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://geooliveiraimoveis.com.br"),
  title: "Geovana Oliveira | Curadoria Imobiliária em Joinville, Campo Alegre e Litoral Norte SC",
  description:
    "A corretora de confiança da família, com uma curadoria personalizada de imóveis em Joinville, Campo Alegre e Litoral Norte SC.",
  icons: { icon: "/brand/simbolo.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5B5D43",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${akzidenz.variable}`}
    >
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
