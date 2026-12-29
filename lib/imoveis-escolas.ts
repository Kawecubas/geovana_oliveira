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

// Acervo da página de escolas. Só entram imóveis com fotos próprias ou autorizadas, sem marca-d'água.
// foto: "/imoveis-escolas/CODIGO.jpg" (arquivo em public/imoveis-escolas).

// Só aparecem na página imóveis ativos com área privativa a partir de AREA_MINIMA
// (ou marcados com incluirAbaixoDaArea).
export const AREA_MINIMA = 145;

// Imóveis abaixo deste valor ganham destaque na página.
export const VALOR_DESTAQUE = 2_000_000;

export const todosImoveis: Imovel[] = [];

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
