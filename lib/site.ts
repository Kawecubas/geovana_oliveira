export const siteConfig = {
  name: "Geovana Oliveira Curadoria Imobiliária",
  shortName: "Geovana Oliveira",
  tagline: "Curadoria imobiliária",
  positioning:
    "A corretora de confiança da família, com uma curadoria personalizada de imóveis em Joinville, Campo Alegre e Litoral Norte SC.",
  email: "geovana@geooliveiraimoveis.com.br",
  domain: "geooliveiraimoveis.com.br",
  instagram: "https://www.instagram.com/geovanaoliveiraimoveis",
  instagramHandle: "@geovanaoliveiraimoveis",
  regions: ["Joinville", "Campo Alegre", "Litoral Norte SC"],
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5547988174802",
  whatsappMessage:
    "Olá, Geovana. Gostaria de receber uma curadoria personalizada de imóveis.",
  navigation: [
    { label: "Início", href: "/" },
    { label: "Lançamentos", href: "/lancamentos" },
    { label: "Alto padrão", href: "/alto-padrao" },
    { label: "Curadoria", href: "/curadoria-imobiliaria" },
    { label: "Preciso de auxílio", href: "/busca-personalizada" },
    { label: "Sobre", href: "/sobre-geovana" },
    { label: "Contato", href: "/contato" },
  ],
};

export function getWhatsappUrl(message = siteConfig.whatsappMessage) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
