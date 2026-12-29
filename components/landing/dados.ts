export type Foto = { src: string; caption: string; pos?: string };
export type Slide = { image: string; tag: string; title: string; text: string };

export type Empreendimento = {
  slug: string;
  nome: string;
  artigo: "o" | "a";
  marca: { linha1: string; linha2: string };
  cidade: string;
  destaque: string;
  hero: { image: string; pos?: string; titulo: string; tituloEm: string; frase: string; botao: string };
  sonho: { rotulo: string; fotos: Foto[]; abertura: string; aberturaSuave: string; palavras: string[]; fecho: string };
  apresentacao: { image: string; alt: string; titulo: string; texto: string; selo: string; numeros: { value: string; label: string }[] };
  tour: { rotulo: string; menu: string; titulo: string; slides: Slide[]; grupos: { title: string; items: string[] }[]; fecho: string };
  vida: { titulo: string; texto: string; itens: { image: string; title: string; text: string }[] };
  local: { titulo: string; tituloEm: string; paragrafos: string[]; pontos: { value: string; label: string }[]; mapa: string; mapaTitulo: string };
  galeria: { titulo: string; fotos: Foto[] };
  faq: { q: string; a: string }[];
  contato: { image: string; titulo: string; texto: string; rotuloOpcao: string; opcoes: string[] };
  rodape: { creditos: { rotulo: string; valor: string }[]; aviso: string };
};

const cda = (n: string) => `/empreendimentos/cidade-das-aguas/${n}`;
const pda = (n: string) => `/empreendimentos/paraiso-das-araucarias/${n}`;

// Fatos conferidos em 29/12/2026 nos sites oficiais dos empreendimentos e na imprensa de SC.
export const cidadeDasAguas: Empreendimento = {
  slug: "cidade-das-aguas",
  nome: "Cidade das Águas",
  artigo: "a",
  marca: { linha1: "Cidade das Águas", linha2: "Joinville, SC" },
  cidade: "Joinville · Santa Catarina",
  destaque: "Bairro planejado",
  hero: {
    image: cda("praca-central.webp"),
    pos: "60% center",
    titulo: "O melhor da cidade.",
    tituloEm: "A poucos passos.",
    frase: "Morar, trabalhar, estudar e se divertir no mesmo bairro.",
    botao: "Descubra o bairro",
  },
  sonho: {
    rotulo: "O bairro",
    fotos: [
      { src: cda("arbo-fachada.webp"), caption: "A janela aberta para o verde." },
      { src: cda("nola-praca.webp"), caption: "A praça na porta de casa.", pos: "70% center" },
      { src: cda("fachada-ativa.webp"), caption: "O café logo ali embaixo.", pos: "25% center" },
      { src: cda("arbo-fireplace.webp"), caption: "O fim do dia sem trânsito.", pos: "45% center" },
    ],
    abertura: "Viver na cidade é ter tudo por perto.",
    aberturaSuave: "O trajeto até lá é que toma o dia.",
    palavras: ["Trânsito", "Distância", "Pressa", "Estacionar"],
    fecho: "E se o seu dia coubesse em uma caminhada?",
  },
  apresentacao: {
    image: cda("arium.webp"),
    alt: "Torres do residencial Arium, na Cidade das Águas, ao entardecer",
    titulo: "O primeiro bairro planejado de Joinville, desenhado para as pessoas.",
    texto:
      "Idealizado pelo Grupo CRH e pela Hurbana, o projeto nasce no Anita Garibaldi, junto ao Centro. Ruas arborizadas, calçadas largas, praças e comércio no térreo dos edifícios aproximam a casa de tudo o que faz parte da rotina.",
    selo: "Entrega por etapas · primeiros residenciais previstos para 2028/2029",
    numeros: [
      { value: "250 mil m²", label: "de bairro planejado" },
      { value: "50 mil m²", label: "de parques, praças e passeios" },
      { value: "13 mil m²", label: "de parque na próxima etapa" },
      { value: "3", label: "residenciais na primeira fase" },
      { value: "38 a 500 m²", label: "de estúdios a apartamentos amplos" },
      { value: "11 m", label: "de calçada de cada lado da rua" },
    ],
  },
  tour: {
    rotulo: "Os residenciais",
    menu: "Residenciais",
    titulo: "Três endereços. Um para cada momento da vida.",
    slides: [
      { image: cda("arium-fachada.webp"), tag: "Arium · 98 a 322 m²", title: "Espaço para a família crescer.", text: "Duas torres voltadas para o parque, com varandas verdes e lazer completo. Incorporação Halsten." },
      { image: cda("arium-piscina.webp"), tag: "Arium · Piscina externa", title: "Sol, água e jardim.", text: "Piscina externa e piscina aquecida, para usar em qualquer estação." },
      { image: cda("arbo.webp"), tag: "Arbo · 200 a 500 m²", title: "Metragem de casa, vida de bairro.", text: "Plantas amplas para quem não abre mão de espaço. Incorporação H.Marcato." },
      { image: cda("arbo-piscina.webp"), tag: "Arbo · Piscina aquecida", title: "Um respiro no meio da semana.", text: "Deck e espreguiçadeiras de frente para a vegetação." },
      { image: cda("nola-praca.webp"), tag: "Nola · 38 a 121 m²", title: "Praticidade de frente para a praça.", text: "Estúdios de 38 a 59 m² e apartamentos de 67 a 121 m². Incorporação Halsten." },
      { image: cda("nola-piscina.webp"), tag: "Nola · Piscina interna", title: "Nadar antes do trabalho.", text: "Piscina interna, quadra de beach tennis, sauna e coworking no próprio prédio." },
    ],
    grupos: [
      { title: "Arium", items: ["Apartamentos de 98 a 322 m²", "Piscina externa e piscina aquecida", "Academia, sauna e sala de massagem", "Lounge com fireplace, charutaria e pub", "Playground, brinquedoteca e pet care"] },
      { title: "Arbo", items: ["Apartamentos de 200 a 500 m²", "Piscina aquecida e pool bar", "Academia e espaço zen", "Lounge, fireplace e redário", "Playground, brinquedoteca e espaço pet"] },
      { title: "Nola", items: ["Estúdios de 38 a 59 m²", "Apartamentos de 67 a 121 m²", "Piscinas interna e externa, sauna", "Quadra de beach tennis e sala gamer", "Coworking, salão gourmet e churrasqueira"] },
    ],
    fecho: "O prédio certo depende da sua rotina. Eu ajudo você a comparar.",
  },
  vida: {
    titulo: "Um bairro que acontece do lado de fora também.",
    texto: "O projeto reserva os espaços abertos para quem mora e para quem visita: crianças na praça, mesas na calçada, uma caminhada no fim da tarde.",
    itens: [
      { image: cda("praca-central.webp"), title: "A praça vira ponto de encontro.", text: "Espelho d'água, playground e lugares para sentar sem hora para ir embora." },
      { image: cda("fachada-ativa.webp"), title: "O térreo é da cidade.", text: "Lojas, cafés e serviços no pé dos edifícios, para resolver o dia a pé." },
      { image: cda("nola-coworking.webp"), title: "O escritório fica no elevador.", text: "Coworking no residencial e áreas comerciais dentro do bairro." },
      { image: cda("nola-quadra.webp"), title: "Esporte sem pegar o carro.", text: "Quadra, academias e o parque para começar ou terminar o dia." },
    ],
  },
  local: {
    titulo: "Anita Garibaldi, junto ao Centro.",
    tituloEm: "Perto do que você já frequenta.",
    paragrafos: [
      "O bairro fica na Rua Gothard Kaesemodel, em uma das regiões mais centrais de Joinville, ao lado do Parque Hansen e de encostas de Mata Atlântica.",
      "Um trecho já pode ser visitado: a primeira praça e um restaurante foram entregues em novembro de 2024. O plano prevê também uma unidade do Colégio Bonja e a sede do Musicarium.",
    ],
    pontos: [
      { value: "2024", label: "primeira praça e restaurante entregues" },
      { value: "2028/2029", label: "previsão para os primeiros residenciais e o parque" },
    ],
    mapa: "https://www.google.com/maps?q=Rua+Gothard+Kaesemodel,+254,+Anita+Garibaldi,+Joinville+-+SC&z=15&output=embed",
    mapaTitulo: "Mapa: Rua Gothard Kaesemodel, 254, Joinville, SC",
  },
  galeria: {
    titulo: "Arquitetura com verde em cada andar.",
    fotos: [
      { src: cda("arium.webp"), caption: "Arium" },
      { src: cda("arbo.webp"), caption: "Arbo" },
      { src: cda("nola-praca.webp"), caption: "Nola e a praça" },
      { src: cda("arbo-piscina.webp"), caption: "Arbo · piscina aquecida" },
      { src: cda("arium-piscina.webp"), caption: "Arium · piscina externa" },
      { src: cda("nola-piscina.webp"), caption: "Nola · piscina interna" },
      { src: cda("nola-quadra.webp"), caption: "Nola · beach tennis" },
      { src: cda("arbo-fireplace.webp"), caption: "Arbo · fireplace" },
      { src: cda("nola-coworking.webp"), caption: "Nola · coworking" },
      { src: cda("arium-fachada.webp"), caption: "Arium visto do parque" },
      { src: cda("praca-central.webp"), caption: "Praça central" },
      { src: cda("fachada-ativa.webp"), caption: "Lojas no térreo" },
    ],
  },
  faq: [
    { q: "O que é a Cidade das Águas?", a: "É um bairro planejado em Joinville que reúne residenciais, comércio, escola, praças e parque em cerca de 250 mil m². O projeto é do Grupo CRH e da Hurbana, responsável pela Cidade Criativa Pedra Branca, em Palhoça." },
    { q: "Quais são os residenciais e as metragens?", a: "A primeira fase tem três: Arium, com 98 a 322 m²; Arbo, com 200 a 500 m²; e Nola, com estúdios de 38 a 59 m² e apartamentos de 67 a 121 m². Arium e Nola são da Halsten; o Arbo é da H.Marcato." },
    { q: "Quando fica pronto?", a: "A entrega é por etapas. O primeiro trecho, com praça e restaurante, abriu em novembro de 2024. Os primeiros residenciais, o parque e a praça estão previstos para 2028/2029, conforme o cronograma dos empreendedores." },
    { q: "O bairro será fechado?", a: "Não. As ruas, praças e o parque terão acesso público. Cada residencial tem as próprias áreas de lazer." },
    { q: "Posso visitar?", a: "Sim. Existe um espaço de apresentação na Rua Gothard Kaesemodel, 254. Eu agendo o melhor horário e acompanho você na visita." },
    { q: "Quais são os valores e as condições?", a: "Variam conforme o residencial, a planta e o andar, e a disponibilidade muda com frequência. Me conte o que procura e eu envio as opções atualizadas." },
  ],
  contato: {
    image: cda("arbo.webp"),
    titulo: "Vamos encontrar o seu lugar no bairro?",
    texto: "Receba plantas, disponibilidade e condições atualizadas e agende uma visita com a Geovana Oliveira.",
    rotuloOpcao: "Residencial",
    opcoes: ["Arium · 98 a 322 m²", "Arbo · 200 a 500 m²", "Nola · 38 a 121 m²"],
  },
  rodape: {
    creditos: [
      { rotulo: "Idealização:", valor: "Grupo CRH e Hurbana" },
      { rotulo: "Incorporação:", valor: "Halsten (Arium e Nola) · H.Marcato (Arbo)" },
    ],
    aviso:
      "Imagens meramente ilustrativas, divulgadas pelos empreendedores; representam os empreendimentos e a primeira fase do bairro concluídos. Metragens, áreas, prazos e disponibilidade podem mudar e devem ser confirmados no memorial descritivo e nos documentos de cada incorporação antes de qualquer contratação.",
  },
};

export const paraisoDasAraucarias: Empreendimento = {
  slug: "paraiso-das-araucarias",
  nome: "Paraíso das Araucárias",
  artigo: "o",
  marca: { linha1: "Paraíso das Araucárias", linha2: "Campo Alegre, SC" },
  cidade: "Campo Alegre · Santa Catarina",
  destaque: "Condomínio com 58 lotes",
  hero: {
    image: pda("foto-6.webp"),
    titulo: "A serra como endereço.",
    tituloEm: "O tempo a seu favor.",
    frase: "Lagos, araucárias e o silêncio que faz falta na cidade.",
    botao: "Descubra o Paraíso",
  },
  sonho: {
    rotulo: "O lugar",
    fotos: [
      { src: pda("araucarias-amanhecer.webp"), caption: "A primeira luz entre as araucárias." },
      { src: pda("refugio.webp"), caption: "Uma tarde inteira sem relógio." },
      { src: pda("cascata.webp"), caption: "A cascata no caminho de casa." },
      { src: pda("araucarias-hortensias.webp"), caption: "O jardim que a serra já plantou." },
    ],
    abertura: "Todo mundo tem um lugar para onde gostaria de voltar.",
    aberturaSuave: "Poucos têm a chave dele.",
    palavras: ["Barulho", "Muros", "Agenda", "Pressa"],
    fecho: "E se o próximo fim de semana já tivesse destino?",
  },
  apresentacao: {
    image: pda("vila-aerea.webp"),
    alt: "Vista aérea do Paraíso das Araucárias, com lagos, casas e rio entre araucárias",
    titulo: "Um projeto de montanha entre a cidade e a Cascata Paraíso.",
    texto:
      "Assinado pelo Grupo CRH, com masterplan da Architects Office, o Paraíso das Araucárias reúne condomínio residencial, boulevard, vila e parque linear. A maior parte da área fica reservada para preservação e uso comum.",
    selo: "Condomínio residencial · somente 58 lotes",
    numeros: [
      { value: "615 mil m²", label: "de projeto, em todas as etapas" },
      { value: "70%", label: "para preservação e uso comunitário" },
      { value: "250 mil m²", label: "de condomínio residencial" },
      { value: "58 lotes", label: "em cerca de 33% do condomínio" },
      { value: "1.200 m²", label: "é o lote inicial · até 3.800 m²" },
      { value: "4 lagos", label: "um deles com prainha privativa" },
    ],
  },
  tour: {
    rotulo: "O projeto",
    menu: "O projeto",
    titulo: "Natureza em volta. Estrutura por perto.",
    slides: [
      { image: pda("condominio-prainha.webp"), tag: "Condomínio residencial", title: "Lotes amplos ao redor da água.", text: "São 58 terrenos a partir de 1.200 m², com lagos, prainha privativa e clube." },
      { image: pda("lago-pier.webp"), tag: "Lagos", title: "O píer é o melhor lugar da casa.", text: "Quatro lagos distribuídos pelo condomínio, com espaços de convivência nas margens." },
      { image: pda("boulevard-praca.webp"), tag: "Boulevard", title: "A vila a poucos passos.", text: "Cerca de 2.500 m² de lojas, gastronomia e serviços, com arquitetura de montanha." },
      { image: pda("boulevard-deck.webp"), tag: "Boulevard", title: "Almoço que vira tarde.", text: "Decks, mesas ao ar livre e ruas pensadas para quem anda a pé." },
      { image: pda("foto-5.webp"), tag: "Parque linear", title: "Um passeio que acompanha o rio.", text: "Mais de 1 km de parque, com trilhas e ciclovia." },
      { image: pda("vila-aerea.webp"), tag: "Vila Paraíso", title: "Privacidade sem muros.", text: "Terrenos integrados à paisagem, rede elétrica subterrânea e monitoramento eletrônico." },
    ],
    grupos: [
      { title: "Clube", items: ["Clubhouse e lounge", "Academia e sauna", "Espaço para churrasco", "Playground"] },
      { title: "Ao ar livre", items: ["Prainha privativa em um dos lagos", "Quadras poliesportivas e de padel", "Fire pit e pomar", "Áreas de convivência junto à água"] },
      { title: "Entorno", items: ["Boulevard com lojas e gastronomia", "Parque linear com trilhas e ciclovia", "Praça de 17 mil m²", "Cascata Paraíso"] },
    ],
    fecho: "Um terreno é só o começo. O que você imagina ao redor dele?",
  },
  vida: {
    titulo: "Para morar, passar o fim de semana ou começar um plano.",
    texto: "Campo Alegre fica a cerca de uma hora de Joinville. Perto o bastante para ir na sexta e ficar até segunda.",
    itens: [
      { image: pda("parque.webp"), title: "Crianças de volta ao quintal.", text: "Espaço para correr, pedalar e descobrir a natureza." },
      { image: pda("boulevard-rua.webp"), title: "Jantar sem descer a serra.", text: "Restaurantes e lojas previstos dentro do próprio projeto." },
      { image: pda("lago-pier.webp"), title: "O silêncio como programa.", text: "Um livro, um café e o lago pela frente." },
      { image: pda("foto-6.webp"), title: "A casa que você sempre desenhou.", text: "Terreno amplo para construir do seu jeito, conforme as regras do condomínio." },
    ],
  },
  local: {
    titulo: "Campo Alegre, na Serra Dona Francisca.",
    tituloEm: "Alto o bastante para mudar de ares.",
    paragrafos: [
      "O projeto fica entre o centro de Campo Alegre e a Cascata Paraíso, em uma paisagem marcada pelas araucárias e pelo clima de serra.",
      "As distâncias abaixo são as informadas pelos empreendedores e variam conforme o trajeto e o trânsito.",
    ],
    pontos: [
      { value: "1h", label: "de Joinville · 63 km" },
      { value: "1h15", label: "de Jaraguá do Sul · 70 km" },
      { value: "2h", label: "de Curitiba · 116 km" },
      { value: "3h25", label: "de Florianópolis · 237 km" },
    ],
    mapa: "https://www.google.com/maps?q=Cascata+Para%C3%ADso,+Campo+Alegre+-+SC&z=13&output=embed",
    mapaTitulo: "Mapa: Cascata Paraíso, Campo Alegre, SC",
  },
  galeria: {
    titulo: "Arquitetura de montanha, entre lagos e araucárias.",
    fotos: [
      { src: pda("foto-6.webp"), caption: "Lago e casas" },
      { src: pda("boulevard-praca.webp"), caption: "Boulevard" },
      { src: pda("vila-aerea.webp"), caption: "Vista aérea" },
      { src: pda("boulevard-deck.webp"), caption: "Boulevard · deck" },
      { src: pda("lago-pier.webp"), caption: "Píer no lago" },
      { src: pda("boulevard-rua.webp"), caption: "Boulevard · rua" },
      { src: pda("condominio-prainha.webp"), caption: "Condomínio e prainha" },
      { src: pda("foto-5.webp"), caption: "Parque linear" },
      { src: pda("foto-4.jpg"), caption: "Parque" },
      { src: pda("parque.webp"), caption: "Parque · passeio" },
    ],
  },
  faq: [
    { q: "O que é o Paraíso das Araucárias?", a: "É um projeto urbanístico do Grupo CRH em Campo Alegre, com cerca de 615 mil m². Ele reúne condomínio residencial, Vila Paraíso, boulevard, parque linear e a área da Cascata Paraíso." },
    { q: "Qual é o tamanho dos lotes do condomínio?", a: "São 58 lotes, de 1.200 a 3.800 m² aproximadamente, em um condomínio de 250 mil m². Os lotes ocupam cerca de um terço da área; o restante é lazer, contemplação e preservação." },
    { q: "Ainda há unidades disponíveis?", a: "A primeira fase do condomínio, com 30 dos 58 lotes, foi divulgada como totalmente vendida em julho de 2026. Fale comigo para saber sobre as próximas fases, unidades disponíveis e eventuais revendas." },
    { q: "Que estrutura está prevista?", a: "Clubhouse, academia, sauna, quadras poliesportivas e de padel, playground, espaço para churrasco e áreas de convivência junto aos lagos, um deles com prainha privativa." },
    { q: "Qual a distância até Joinville?", a: "Cerca de 63 km, ou uma hora de carro. Curitiba fica a aproximadamente 116 km." },
    { q: "Quais são os valores e as condições?", a: "Dependem da fase, do tamanho e da posição do lote. Me conte o que você procura e eu confirmo as condições atualizadas." },
  ],
  contato: {
    image: pda("boulevard-praca.webp"),
    titulo: "Vamos subir a serra juntos?",
    texto: "Receba informações sobre lotes, próximas fases e condições, e agende uma visita com a Geovana Oliveira.",
    rotuloOpcao: "Interesse",
    opcoes: ["Lote para construir", "Imóvel no boulevard ou na vila", "Investimento"],
  },
  rodape: {
    creditos: [
      { rotulo: "Desenvolvimento:", valor: "Grupo CRH" },
      { rotulo: "Masterplan:", valor: "Architects Office" },
    ],
    aviso:
      "Imagens meramente ilustrativas, divulgadas pelos empreendedores. A vegetação é representada em porte adulto. Áreas, etapas, estrutura, prazos e disponibilidade podem mudar e devem ser confirmados no memorial descritivo e nos documentos do empreendimento antes de qualquer contratação.",
  },
};
