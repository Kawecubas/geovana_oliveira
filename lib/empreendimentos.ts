// Fatos que o Assistente de Soluções pode usar sobre cada empreendimento.
// Conferidos em 29/12/2026. Ao mudar algo aqui, confira também components/landing/dados.ts.
export const FOCOS = ["cidade-das-aguas", "paraiso-das-araucarias", "ara-entre-jardins", "empreendimentos"] as const;
export type Foco = (typeof FOCOS)[number];

const FATOS: Record<Exclude<Foco, "empreendimentos">, string> = {
  "cidade-das-aguas": `Cidade das Águas (Joinville, bairro Anita Garibaldi, junto ao Centro; página /cidade-das-aguas)
- Bairro planejado de cerca de 250 mil m², do Grupo CRH e da Hurbana, com ruas, praças e parque de acesso público.
- Residenciais da primeira fase: Arium (98 a 322 m², Halsten), Arbo (200 a 500 m², H.Marcato) e Nola (estúdios de 38 a 59 m² e apartamentos de 67 a 121 m², Halsten).
- Lazer: piscinas, academia e brinquedoteca nos residenciais; o Nola tem coworking e quadra de beach tennis.
- Primeira praça e restaurante entregues em novembro de 2024. Primeiros residenciais e parque previstos para 2028/2029.
- Combina com quem quer morar perto de tudo, fazer o dia a pé, ou busca de estúdio a apartamento amplo.`,
  "paraiso-das-araucarias": `Paraíso das Araucárias (Campo Alegre, na serra; página /paraiso-das-araucarias)
- Projeto do Grupo CRH com cerca de 615 mil m²: condomínio residencial, Vila Paraíso, boulevard, parque linear e área da Cascata Paraíso. Cerca de 70% para preservação e uso comunitário.
- Condomínio: 250 mil m², 58 lotes de 1.200 a 3.800 m², 4 lagos, prainha privativa, clubhouse, academia, sauna, quadras e playground.
- A primeira fase (30 lotes) foi divulgada como vendida em julho de 2026. A Geovana confirma próximas fases e disponibilidade.
- Distâncias aproximadas: Joinville 63 km (1h), Jaraguá do Sul 70 km (1h15), Curitiba 116 km (2h), Florianópolis 237 km (3h25).
- Combina com quem quer terreno para construir, natureza e segunda residência ou moradia na serra.`,
  "ara-entre-jardins": `ARA Entre Jardins (Campo Alegre, região da Cascata do Salto; página /ara-entre-jardins)
- Somente 8 casas de campo, com cerca de 235 m² de construção e 1.500 m² de terreno, 2 suítes e mezanino, mobiliadas e com enxoval.
- Compra por fração, de 1/8 a 4/8, com escritura e matrícula da fração. Uso: 1/8 = 45 noites por ano, 2/8 = 90, 3/8 = 135, 4/8 = 180.
- Piscina aquecida, spa, fire pit e lareira. A administradora ZOZO cuida de limpeza, manutenção e reservas.
- Custos divididos conforme a fração. Noites não usadas podem ser alugadas pela administradora, sem garantia de renda.
- Combina com quem quer casa de campo pronta, sem construir nem administrar.`,
};

const NOMES: Record<Exclude<Foco, "empreendimentos">, string> = {
  "cidade-das-aguas": "Cidade das Águas",
  "paraiso-das-araucarias": "Paraíso das Araucárias",
  "ara-entre-jardins": "ARA Entre Jardins",
};

export const ehFoco = (v: unknown): v is Foco => FOCOS.includes(v as Foco);

export const fatosEmpreendimentos = () => Object.values(FATOS).join("\n\n");

export function contextoDoFoco(foco: Foco) {
  return foco === "empreendimentos"
    ? "O visitante está na página que compara os três empreendimentos. Ajude a descobrir qual combina mais com ele, com uma pergunta por vez."
    : `O visitante está na página do empreendimento ${NOMES[foco]}. Responda primeiro sobre ele. Cite os outros dois só se combinarem melhor com o que a pessoa procura.`;
}
