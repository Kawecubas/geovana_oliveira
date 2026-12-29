// Galeria de fotos de cada imóvel do acervo de escolas (código → endereços das fotos).
// Use apenas fotos próprias ou autorizadas, sem marca-d'água de terceiros.
export const galerias: Record<string, string[]> = {};

/** Fotos do imóvel; se a galeria não existir, usa a foto principal. */
export const fotosDoImovel = (codigo: string, principal: string) => {
  const g = galerias[codigo];
  return g && g.length ? g : [principal];
};
