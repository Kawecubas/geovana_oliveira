// Galeria de fotos de cada imóvel (servidas direto do CDN de cada anúncio).
// Os links dos anúncios não aparecem mais na página: a cliente vê as fotos aqui
// e pede o restante das informações pelo WhatsApp.


const chaves = (prefixo: string, total: number) =>
  Array.from({ length: total }, (_, i) => `https://www.chavesnamao.com.br/imn/1280x0720/N/80/imoveis/${prefixo}${i + 1}.jpg`);

const kaa = (arquivos: string[]) =>
  arquivos.map((a) => `https://dig.casteldigital.com.br/manhaesimoveis/ig/il/imoveis/90/${a}`);

export const galerias: Record<string, string[]> = {
  "CN43489314": chaves("529853/43489314/sc-joinville-atiradores-rua-euzebio-de-queiros-apartamento-a-venda-3-quartos-6a2889cd-", 16),
  "CN46556121": chaves("192317/46556121/sc-joinville-santo-antonio-rua-aracaju-apartamento-a-venda-3-quartos-6aa1e475-", 16),
  KAA: kaa(["daxka_33_living_apartamento_fundos_b-17501662557248.jpg", "daxka_35_suite_apartamento_fundos_a-17501662557249.jpg", "daxka_40_fachada_geral_diurna-1747776311624.jpg", "daxka_09_fachada_frontal_noturna-1761591978818.jpg", "daxka_29_hall_c-17477763222134.jpg", "daxka_21_salao_de_festas_a_01-17477763222129.jpg", "daxka_10_piscina_a-17477763222128.jpg", "daxka_42_piscina_interna_a_v2-17477763222134.jpg", "daxka_17_academia_a-17477763222129.jpg", "daxka_05_brinquedoteca-17477763222127.jpg", "daxka_31_playground-17477763222134.jpg", "daxka_06_sala-de-jogos-17477763222127.jpg", "captura-de-tela-2025-07-05-as-184936-17517522688245.jpeg"]),
};

/** Fotos do imóvel; se a galeria não existir, usa a foto principal. */
export const fotosDoImovel = (codigo: string, principal: string) => {
  const g = galerias[codigo];
  return g && g.length ? g : [principal];
};
