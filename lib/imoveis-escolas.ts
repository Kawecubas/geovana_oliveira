// Dados da página /imoveis-perto-de-escolas
// Coordenadas obtidas no OpenStreetMap (Nominatim) em 29/09/2026.
// "aproximado: true" = o número exato não existe no mapa; o ponto fica na rua.

export type Escola = {
  id: string;
  nome: string;
  unidade?: string;
  endereco: string;
  bairro: string;
  niveis: string;
  enem: number;
  lat: number;
  lng: number;
};

export type Imovel = {
  codigo: string;
  titulo: string;
  tipo: string;
  bairro: string;
  rua: string;
  preco: number;
  area: number; // área privativa (m²)
  dormitorios: number;
  suites: number;
  vagas: number;
  condominio?: number;
  iptu?: number;
  destaque: string;
  link: string;
  foto: string;
  lat: number;
  lng: number;
  aproximado?: boolean;
  ativo?: boolean; // false = inativo (não aparece na página, mas fica no cadastro)
  incluirAbaixoDaArea?: boolean; // exceção ao corte de AREA_MINIMA (pedido da cliente)
};

export const escolas: Escola[] = [
  { id: "bonja-medio", nome: "Colégio Bom Jesus IELUSC (Bonja)", unidade: "Ensino Médio", endereco: "R. Princesa Isabel, 438", bairro: "Centro", niveis: "Ensino Médio", enem: 652, lat: -26.299323, lng: -48.846808 },
  { id: "bonja-fund", nome: "Colégio Bom Jesus IELUSC (Bonja)", unidade: "Fundamental", endereco: "R. Mafra, 84", bairro: "Saguaçu", niveis: "4º ao 9º ano", enem: 652, lat: -26.279729, lng: -48.842999 },
  { id: "positivo", nome: "Colégio Positivo Joinville", endereco: "R. Aquidaban, 200", bairro: "Atiradores", niveis: "Infantil ao 2º ano do Médio, bilíngue", enem: 652, lat: -26.305572, lng: -48.858308 },
  { id: "coree", nome: "Coree International School", endereco: "R. Gothard Kaesemodel, 961", bairro: "Anita Garibaldi", niveis: "Infantil ao Médio, programa IB", enem: 650, lat: -26.320462, lng: -48.854019 },
  { id: "santos-anjos", nome: "Colégio dos Santos Anjos", endereco: "Av. Juscelino Kubitschek, 440", bairro: "Centro", niveis: "Infantil ao Médio", enem: 645, lat: -26.305582, lng: -48.846745 },
  { id: "exathum", nome: "Exathum Curso e Colégio", endereco: "R. Presidente Prudente de Moraes, 406", bairro: "Santo Antônio", niveis: "Fundamental ao Médio", enem: 609, lat: -26.274204, lng: -48.853865 },
  { id: "adventista", nome: "Colégio Adventista de Joinville", endereco: "R. Casemiro de Abreu, 100", bairro: "Saguaçu", niveis: "Infantil ao pré-vestibular", enem: 608, lat: -26.284334, lng: -48.842377 },
  { id: "santo-antonio", nome: "Colégio Santo Antônio", endereco: "R. Papa João XXIII, 1100", bairro: "Iririú", niveis: "Infantil ao Médio", enem: 604, lat: -26.276522, lng: -48.823042 },
  { id: "machado", nome: "Colégio Católica Machado de Assis", endereco: "R. Herval d'Oeste, 335", bairro: "Saguaçu", niveis: "Com Ensino Médio", enem: 602, lat: -26.283075, lng: -48.835103 },
  { id: "univille", nome: "Colégio Univille", endereco: "R. Paulo Malschitzki, 10", bairro: "Zona Industrial Norte", niveis: "Infantil ao Médio", enem: 597, lat: -26.2517, lng: -48.856148 },
  { id: "conexao", nome: "Colégio Conexão", endereco: "R. Dona Francisca, 910", bairro: "Saguaçu", niveis: "Infantil ao Médio", enem: 596, lat: -26.293594, lng: -48.8416 },
];

const foto = (codigo: string) => `/imoveis-escolas/${codigo}.jpg`;

// Só aparecem na página imóveis ativos com área privativa a partir de AREA_MINIMA
// (ou marcados com incluirAbaixoDaArea).
export const AREA_MINIMA = 145;

// Imóveis abaixo deste valor ganham destaque na página.
export const VALOR_DESTAQUE = 2_000_000;

export const todosImoveis: Imovel[] = [
  // Inclusões de outubro/2026
  { codigo: "KAA", titulo: "Edifício Kaá (Laguna)", tipo: "Apartamento na planta", bairro: "Atiradores", rua: "Rua Pernambuco", preco: 2477179, area: 162, dormitorios: 3, suites: 3, vagas: 2, destaque: "Lançamento da Construtora Laguna, torre de 27 pavimentos; entrega prevista para fev/2027. Valor \"a partir de\".", link: "https://www.manhaesimoveis.com.br/imovel/apartamento-no-edificio-kaa-joinville-atiradores-3-quartos-2-garagens-venda-ref-90/", foto: foto("KAA"), lat: -26.309552, lng: -48.854096, aproximado: true },
  { codigo: "CN43489314", titulo: "Apartamento Euzébio de Queirós", tipo: "Apartamento", bairro: "Atiradores", rua: "Rua Euzébio de Queirós", preco: 1790000, area: 164, dormitorios: 3, suites: 3, vagas: 2, condominio: 890, destaque: "Andar alto, de frente, sol da manhã e semimobiliado, perto da Otto Boehm.", link: "https://www.chavesnamao.com.br/imovel/apartamento-a-venda-3-quartos-com-garagem-sc-joinville-atiradores-227m2-RS1790000/id-43489314/", foto: foto("CN43489314"), lat: -26.3035, lng: -48.8585, aproximado: true },
  { codigo: "CN46556121", titulo: "Apartamento Rua Aracaju", tipo: "Apartamento", bairro: "Santo Antônio", rua: "Rua Aracaju", preco: 1720000, area: 167, dormitorios: 3, suites: 3, vagas: 2, condominio: 870, iptu: 2100, destaque: "Vista livre para a Serra do Mar, depósito usado como escritório; a cinco minutos do Bonja.", link: "https://www.chavesnamao.com.br/imovel/apartamento-a-venda-3-quartos-com-garagem-sc-joinville-santo-antonio-185m2-RS1720000/id-46556121/", foto: foto("CN46556121"), lat: -26.276962, lng: -48.853881, aproximado: true },
  // Seleção original entre 145 e 180 m²
];

export const imoveis: Imovel[] = todosImoveis.filter(
  (i) => i.ativo !== false && (i.area >= AREA_MINIMA || i.incluirAbaixoDaArea)
);

// Distância em linha reta (metros)
export function distanciaMetros(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371000;
  const toRad = (v: number) => (v * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
