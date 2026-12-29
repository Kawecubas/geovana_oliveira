// Imóveis de EXEMPLO para visualizar o site localmente.
// Rodar com: npm run db:seed   (remove com: npm run db:seed -- --limpar)
// Todos usam crmCode "exemplo:N", então não se misturam com os imóveis do Bitrix24.
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const f = (n) => `/imoveis-escolas/${n}.jpg`;
const b = (n) => `/brand/fotos/${n}.webp`;

const imoveis = [
  {
    title: "Residencial Jardim América — 3 suítes",
    slug: "exemplo-residencial-jardim-america-3-suites",
    propertyType: "Apartamento",
    category: "Curadoria",
    city: "Joinville",
    neighborhood: "América",
    address: "Rua Exemplo das Palmeiras, 100",
    price: 1450000,
    area: 142,
    bedrooms: 3,
    suites: 3,
    bathrooms: 4,
    parkingSpaces: 2,
    description:
      "Apartamento de exemplo, de frente, com planta bem distribuída e sol da manhã nos dormitórios. A poucos passos de escolas, padarias e do comércio do América.",
    highlights: "Varanda gourmet • Planta bem distribuída • Sol da manhã • 2 vagas",
    isFeatured: true,
    isLuxury: false,
    isLaunch: false,
    images: [f(56653), f(72702), f(71348)],
  },
  {
    title: "Cobertura Atiradores com piscina",
    slug: "exemplo-cobertura-atiradores-piscina",
    propertyType: "Cobertura",
    category: "Alto padrão",
    city: "Joinville",
    neighborhood: "Atiradores",
    address: "Rua Exemplo do Bosque, 250",
    price: 3200000,
    area: 280,
    bedrooms: 4,
    suites: 4,
    bathrooms: 5,
    parkingSpaces: 3,
    description:
      "Cobertura de exemplo com piscina privativa, terraço e vista para o verde. Acabamentos de alto padrão e ampla área social integrada.",
    highlights: "Piscina privativa • Terraço • Vista para o verde • 3 vagas",
    isFeatured: true,
    isLuxury: true,
    isLaunch: false,
    images: [f(72196), f(66686), f(72077)],
  },
  {
    title: "Torre Horizonte — lançamento no América",
    slug: "exemplo-torre-horizonte-lancamento-america",
    propertyType: "Apartamento",
    category: "Lançamento",
    city: "Joinville",
    neighborhood: "América",
    address: "Rua Exemplo do Horizonte, 55",
    price: 1890000,
    area: 165,
    bedrooms: 3,
    suites: 3,
    bathrooms: 4,
    parkingSpaces: 2,
    description:
      "Lançamento de exemplo com entrega prevista em 2028. Plantas de 3 suítes, lazer completo e localização privilegiada no América.",
    highlights: "Lançamento • Lazer completo • Entrega 2028 • Condições direto com a construtora",
    isFeatured: true,
    isLuxury: true,
    isLaunch: true,
    images: [f(71580), f(72409)],
  },
  {
    title: "Sobrado contemporâneo no Atiradores",
    slug: "exemplo-sobrado-contemporaneo-atiradores",
    propertyType: "Casa",
    category: "Curadoria",
    city: "Joinville",
    neighborhood: "Atiradores",
    address: "Rua Exemplo das Acácias, 80",
    price: 1650000,
    area: 210,
    bedrooms: 3,
    suites: 3,
    bathrooms: 4,
    parkingSpaces: 2,
    description:
      "Sobrado de exemplo com arquitetura contemporânea, pé-direito duplo na sala e espaço gourmet integrado ao jardim.",
    highlights: "Pé-direito duplo • Espaço gourmet • Jardim • Rua tranquila",
    isFeatured: true,
    isLuxury: false,
    isLaunch: false,
    images: [f(72393), f(72397)],
  },
  {
    title: "Frente mar em Balneário Piçarras",
    slug: "exemplo-frente-mar-balneario-picarras",
    propertyType: "Apartamento",
    category: "Alto padrão",
    city: "Balneário Piçarras",
    neighborhood: "Centro",
    address: "Avenida Exemplo Beira-Mar, 1000",
    price: 2450000,
    area: 175,
    bedrooms: 3,
    suites: 3,
    bathrooms: 4,
    parkingSpaces: 2,
    description:
      "Apartamento de exemplo de frente para o mar, ideal para segunda residência e para reunir a família nas férias.",
    highlights: "Frente mar • Sacada com churrasqueira • Mobiliado • 2 vagas",
    isFeatured: true,
    isLuxury: true,
    isLaunch: false,
    images: [f(71348), f(72562)],
  },
  {
    title: "Refúgio na serra em Campo Alegre",
    slug: "exemplo-refugio-serra-campo-alegre",
    propertyType: "Casa em condomínio",
    category: "Curadoria",
    city: "Campo Alegre",
    neighborhood: "Condomínio Exemplo",
    address: "Estrada Exemplo da Serra, km 4",
    price: 1290000,
    area: 190,
    bedrooms: 3,
    suites: 2,
    bathrooms: 3,
    parkingSpaces: 2,
    description:
      "Casa de exemplo em condomínio na serra, com lareira, varanda ampla e vista para o pôr do sol. Para descansar perto de Joinville.",
    highlights: "Lareira • Vista para o pôr do sol • Condomínio fechado • Natureza",
    isFeatured: true,
    isLuxury: false,
    isLaunch: false,
    images: [b("interior-poltrona"), b("vista-por-do-sol")],
  },
  {
    title: "Residencial Aurora — lançamento",
    slug: "exemplo-residencial-aurora-lancamento",
    propertyType: "Apartamento",
    category: "Lançamento",
    city: "Joinville",
    neighborhood: "Atiradores",
    address: "Rua Exemplo da Aurora, 300",
    price: 980000,
    area: 98,
    bedrooms: 2,
    suites: 2,
    bathrooms: 3,
    parkingSpaces: 2,
    description:
      "Lançamento de exemplo com plantas de 2 suítes, rooftop com piscina e entrega prevista para 2027.",
    highlights: "Rooftop com piscina • 2 suítes • Entrega 2027",
    isFeatured: false,
    isLuxury: false,
    isLaunch: true,
    images: [f(72126), f(72514)],
  },
  {
    title: "Edifício Vista Verde — 4 suítes",
    slug: "exemplo-edificio-vista-verde-4-suites",
    propertyType: "Apartamento",
    category: "Alto padrão",
    city: "Joinville",
    neighborhood: "América",
    address: "Rua Exemplo do Parque, 410",
    price: 2780000,
    area: 230,
    bedrooms: 4,
    suites: 4,
    bathrooms: 5,
    parkingSpaces: 3,
    description:
      "Apartamento de exemplo com um por andar, elevador privativo e vista para o verde do América.",
    highlights: "Um por andar • Elevador privativo • 3 vagas • Vista para o verde",
    isFeatured: false,
    isLuxury: true,
    isLaunch: false,
    images: [f(68339), f(72702)],
  },
];

async function main() {
  if (process.argv.includes("--limpar")) {
    const { count } = await prisma.property.deleteMany({
      where: { crmCode: { startsWith: "exemplo:" } },
    });
    console.log(`Removidos ${count} imóveis de exemplo.`);
    return;
  }

  for (const [index, imovel] of imoveis.entries()) {
    const { images, ...data } = imovel;
    const crmCode = `exemplo:${index + 1}`;
    const property = await prisma.property.upsert({
      where: { slug: data.slug },
      update: { ...data, crmCode, status: "available" },
      create: { ...data, crmCode, status: "available" },
    });
    await prisma.propertyImage.deleteMany({ where: { propertyId: property.id } });
    await prisma.propertyImage.createMany({
      data: images.map((url, order) => ({
        propertyId: property.id,
        url,
        alt: data.title,
        order,
        isCover: order === 0,
      })),
    });
    console.log(`✓ ${data.title}`);
  }
  console.log(`\n${imoveis.length} imóveis de exemplo prontos.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
