/**
 * Integração dos imóveis com o Catálogo de Produtos do Bitrix24.
 *
 * Cada produto do catálogo vira um imóvel no site (tabela `properties`).
 * Os dados vêm das propriedades do produto (Cidade, Bairro, Quartos...),
 * o valor vem do preço base e as fotos vêm das imagens do produto.
 * As fotos são servidas pela rota /api/bitrix24/imagem/..., para que o
 * endereço do webhook nunca apareça no navegador.
 *
 * Variáveis de ambiente:
 *   BITRIX24_WEBHOOK_URL      webhook de entrada, ex.: https://suaempresa.bitrix24.com.br/rest/1/abc123/
 *                             (permissões: catalog e crm)
 *   BITRIX24_CATALOG_ID       opcional, ID (iblockId) do catálogo; se vazio usa o catálogo principal
 *   BITRIX24_SECTION_ID       opcional, sincroniza só os produtos desta seção (ex.: "Imóveis")
 *   BITRIX24_PRICE_TYPE_ID    opcional, tipo de preço (padrão: preço base)
 *   BITRIX24_FIELD_MAP        opcional, JSON para forçar o mapeamento campo -> propriedade
 *                             ex.: {"city":"Cidade","bedrooms":"PROPERTY_105","isFeatured":"Destaque no site"}
 */

type Json = Record<string, any>;

export function isBitrixConfigured() {
  return Boolean(process.env.BITRIX24_WEBHOOK_URL);
}

function webhook() {
  const url = (process.env.BITRIX24_WEBHOOK_URL || "").trim();
  return url.endsWith("/") ? url : `${url}/`;
}

/** Monta query string no formato aceito pelo Bitrix24 (arrays e objetos aninhados). */
function toQuery(params: Json, prefix = ""): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    const name = prefix ? `${prefix}[${key}]` : key;
    if (typeof value === "object") {
      parts.push(toQuery(value, name));
    } else {
      parts.push(`${encodeURIComponent(name)}=${encodeURIComponent(String(value))}`);
    }
  }
  return parts.filter(Boolean).join("&");
}

export async function bitrixCall<T = any>(method: string, params: Json = {}): Promise<{ result: T; next?: number; total?: number }> {
  const response = await fetch(`${webhook()}${method}.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
    cache: "no-store",
    signal: AbortSignal.timeout(25000),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data || data.error) {
    throw new Error(
      `Bitrix24 ${method}: ${data?.error_description || data?.error || response.status}`
    );
  }
  return data;
}

/** Executa até 50 chamadas de uma vez (método batch do Bitrix24). */
async function bitrixBatch(cmd: Record<string, string>): Promise<Record<string, any>> {
  const entries = Object.entries(cmd);
  const out: Record<string, any> = {};
  for (let i = 0; i < entries.length; i += 50) {
    const slice = Object.fromEntries(entries.slice(i, i + 50));
    const data = await bitrixCall<{ result: Record<string, any>; result_error: Record<string, any> }>("batch", {
      halt: 0,
      cmd: slice,
    });
    Object.assign(out, data.result?.result || {});
  }
  return out;
}

async function listAll<T>(method: string, params: Json, key: string): Promise<T[]> {
  const items: T[] = [];
  let start: number | undefined = 0;
  for (let guard = 0; guard < 200 && start !== undefined; guard++) {
    const data: { result: Json; next?: number } = await bitrixCall(method, { ...params, start });
    items.push(...((data.result?.[key] as T[]) || []));
    start = data.next;
  }
  return items;
}

/* ------------------------------------------------------------------ */
/* Catálogo e propriedades                                            */
/* ------------------------------------------------------------------ */

export type CatalogProperty = {
  id: number;
  name: string;
  code: string | null;
  propertyType: string; // S, N, L, F, E
  userType: string | null;
  multiple: string;
};

export async function getCatalogId(): Promise<number> {
  const configured = Number(process.env.BITRIX24_CATALOG_ID);
  if (configured) return configured;
  const data = await bitrixCall<{ catalogs: { iblockId: number; productIblockId: number | null }[] }>(
    "catalog.catalog.list",
    { select: ["iblockId", "productIblockId"] }
  );
  const main = data.result.catalogs.find((c) => !c.productIblockId) || data.result.catalogs[0];
  if (!main) throw new Error("Nenhum catálogo de produtos encontrado no Bitrix24.");
  return Number(main.iblockId);
}

export async function getCatalogProperties(iblockId: number) {
  const props = await listAll<CatalogProperty>(
    "catalog.productProperty.list",
    { filter: { iblockId }, select: ["id", "name", "code", "propertyType", "userType", "multiple"] },
    "productProperties"
  );

  const listIds = props.filter((p) => p.propertyType === "L").map((p) => p.id);
  const enums = new Map<number, string>();
  if (listIds.length) {
    const values = await listAll<{ id: number; value: string }>(
      "catalog.productPropertyEnum.list",
      { filter: { propertyId: listIds }, select: ["id", "value"] },
      "productPropertyEnums"
    );
    for (const v of values) enums.set(Number(v.id), v.value);
  }

  return { props, enums };
}

/* ------------------------------------------------------------------ */
/* Mapeamento propriedade do Bitrix24 -> campo do imóvel              */
/* ------------------------------------------------------------------ */

export const SITE_FIELDS = {
  propertyType: ["tipo", "tipo de imovel", "tipo do imovel", "tipologia"],
  category: ["categoria", "finalidade", "categoria do site"],
  status: ["status", "situacao", "status do imovel"],
  publish: ["publicar no site", "exibir no site", "mostrar no site", "site"],
  city: ["cidade", "municipio"],
  neighborhood: ["bairro", "regiao"],
  address: ["endereco", "logradouro", "endereco completo"],
  area: ["area", "area privativa", "area util", "metragem", "m2", "area m2"],
  bedrooms: ["quartos", "dormitorios", "dorms"],
  suites: ["suites", "suite"],
  bathrooms: ["banheiros", "banheiro"],
  parkingSpaces: ["vagas", "vagas de garagem", "garagem", "vaga"],
  highlights: ["destaques", "diferenciais", "caracteristicas"],
  isFeatured: ["destaque", "em destaque", "destaque no site", "exibir em destaque"],
  isLuxury: ["alto padrao", "luxo"],
  isLaunch: ["lancamento", "e lancamento"],
  photoUrls: ["fotos", "galeria", "imagens", "links das fotos", "fotos url"],
} as const;

export type SiteField = keyof typeof SITE_FIELDS;

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

export function buildFieldMap(props: CatalogProperty[]) {
  const map: Partial<Record<SiteField, CatalogProperty>> = {};

  let overrides: Record<string, string> = {};
  try {
    overrides = JSON.parse(process.env.BITRIX24_FIELD_MAP || "{}");
  } catch {
    console.warn("[bitrix24] BITRIX24_FIELD_MAP não é um JSON válido; ignorado.");
  }

  const find = (ref: string) => {
    const n = normalize(ref.replace(/^property_?/i, ""));
    return props.find(
      (p) => String(p.id) === n || normalize(p.code || "") === n || normalize(p.name) === n
    );
  };

  for (const field of Object.keys(SITE_FIELDS) as SiteField[]) {
    const override = overrides[field];
    const prop = override
      ? find(override)
      : props.find((p) =>
          (SITE_FIELDS[field] as readonly string[]).some(
            (alias) => normalize(p.name) === alias || normalize(p.code || "") === alias
          )
        );
    if (prop) map[field] = prop;
  }
  return map;
}

/* ------------------------------------------------------------------ */
/* Leitura dos valores                                                */
/* ------------------------------------------------------------------ */

function rawValues(product: Json, prop?: CatalogProperty): any[] {
  if (!prop) return [];
  const raw = product[`property${prop.id}`];
  if (raw === null || raw === undefined) return [];
  const list = Array.isArray(raw) ? raw : [raw];
  return list
    .map((item) => (item && typeof item === "object" && "value" in item ? item.value : item))
    .filter((v) => v !== null && v !== undefined && v !== "");
}

function textValues(product: Json, prop: CatalogProperty | undefined, enums: Map<number, string>) {
  return rawValues(product, prop).map((v) => {
    if (prop?.propertyType === "L") return enums.get(Number(v)) ?? String(v);
    if (typeof v === "object") return String(v.TEXT ?? v.text ?? JSON.stringify(v));
    return String(v);
  });
}

function toNumber(text?: string) {
  if (!text) return null;
  const n = Number(String(text).replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3}\b)/g, "").replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

function toInt(text?: string) {
  const n = toNumber(text);
  return n === null ? null : Math.round(n);
}

function toBool(text?: string) {
  if (!text) return false;
  return ["y", "s", "sim", "yes", "true", "1", "x"].includes(normalize(text));
}

function stripHtml(html?: string | null) {
  if (!html) return null;
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Aceita só imagens https do CDN/portal do Bitrix24 (ou outro https público informado no produto). */
export function isSafeImageUrl(url: string) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && /(^|\.)bitrix24\.[a-z.]+$/i.test(u.hostname);
  } catch {
    return false;
  }
}

export function slugify(text: string) {
  return normalize(text).replace(/\s+/g, "-").slice(0, 80) || "imovel";
}

export type MappedProperty = {
  bitrixId: number;
  active: boolean;
  data: {
    title: string;
    slug: string;
    propertyType: string;
    category: string;
    status: string;
    city: string;
    neighborhood: string | null;
    address: string | null;
    price: number | null;
    area: number | null;
    bedrooms: number | null;
    suites: number | null;
    bathrooms: number | null;
    parkingSpaces: number | null;
    description: string | null;
    highlights: string | null;
    isFeatured: boolean;
    isLuxury: boolean;
    isLaunch: boolean;
    crmCode: string;
  };
  images: { url: string; alt: string; order: number; isCover: boolean }[];
};

export function mapProduct(
  product: Json,
  fieldMap: ReturnType<typeof buildFieldMap>,
  enums: Map<number, string>,
  price: number | null,
  productImages: { id: number; type: string; url?: string }[]
): MappedProperty {
  const first = (field: SiteField) => textValues(product, fieldMap[field], enums)[0];
  const id = Number(product.id);
  const title = String(product.name || `Imóvel ${id}`).trim();

  const statusText = first("status");
  const published = fieldMap.publish ? toBool(first("publish")) : true;
  const soldOrHidden = statusText
    ? /vendid|reservad|indispon|inativ|suspens/.test(normalize(statusText))
    : false;
  const active = product.active === "Y" || product.active === true;

  const isLaunch = toBool(first("isLaunch"));
  const isLuxury = toBool(first("isLuxury"));

  // Fotos: imagens do produto (servidas pelo proxy) + links públicos opcionais.
  const ordered = [...productImages].sort((a, b) => {
    const rank = (t: string) => (t === "DETAIL_PICTURE" ? 0 : t === "PREVIEW_PICTURE" ? 1 : 2);
    return rank(a.type) - rank(b.type) || a.id - b.id;
  });
  const urls = [
    ...ordered
      .map((img) =>
        img.url
          ? isSafeImageUrl(img.url)
            ? img.url
            : null
          : `/api/bitrix24/imagem/${id}/${img.id}`
      )
      .filter((url): url is string => Boolean(url)),
    ...textValues(product, fieldMap.photoUrls, enums)
      .flatMap((v) => v.split(/[\s,;]+/))
      .filter((v) => /^https?:\/\//.test(v)),
  ];
  const uniqueUrls = [...new Set(urls)];

  return {
    bitrixId: id,
    active: active && published && !soldOrHidden,
    data: {
      title,
      slug: `${slugify(title)}-${id}`,
      propertyType: first("propertyType") || "Imóvel",
      category:
        first("category") || (isLaunch ? "Lançamento" : isLuxury ? "Alto padrão" : "Curadoria"),
      status: active && published && !soldOrHidden ? "available" : "inactive",
      city: first("city") || "Joinville",
      neighborhood: first("neighborhood") || null,
      address: first("address") || null,
      price,
      area: toInt(first("area")),
      bedrooms: toInt(first("bedrooms")),
      suites: toInt(first("suites")),
      bathrooms: toInt(first("bathrooms")),
      parkingSpaces: toInt(first("parkingSpaces")),
      description: stripHtml(product.detailText) || stripHtml(product.previewText),
      highlights: textValues(product, fieldMap.highlights, enums).join(" • ") || null,
      isFeatured: toBool(first("isFeatured")),
      isLuxury,
      isLaunch,
      crmCode: `bitrix24:${id}`,
    },
    images: uniqueUrls.map((url, order) => ({ url, alt: title, order, isCover: order === 0 })),
  };
}

/* ------------------------------------------------------------------ */
/* Busca completa no Bitrix24                                         */
/* ------------------------------------------------------------------ */

export async function fetchBitrixProperties() {
  const iblockId = await getCatalogId();
  const { props, enums } = await getCatalogProperties(iblockId);
  const fieldMap = buildFieldMap(props);

  const filter: Json = { iblockId };
  if (process.env.BITRIX24_SECTION_ID) filter.iblockSectionId = Number(process.env.BITRIX24_SECTION_ID);

  const products = await listAll<Json>(
    "catalog.product.list",
    {
      filter,
      select: [
        "id",
        "iblockId",
        "name",
        "active",
        "iblockSectionId",
        "previewText",
        "detailText",
        ...props.map((p) => `property${p.id}`),
      ],
      order: { id: "ASC" },
    },
    "products"
  );

  // Preço e imagens de cada produto, em lotes de 50 chamadas.
  const priceType = Number(process.env.BITRIX24_PRICE_TYPE_ID) || undefined;
  const cmd: Record<string, string> = {};
  for (const product of products) {
    const id = product.id;
    cmd[`p${id}`] = `catalog.price.list?${toQuery({
      filter: { productId: id, ...(priceType ? { catalogGroupId: priceType } : {}) },
      select: ["productId", "price", "catalogGroupId"],
    })}`;
    cmd[`i${id}`] = `catalog.productImage.list?${toQuery({
      productId: id,
      select: ["id", "type"],
    })}`;
  }
  const extra = products.length ? await bitrixBatch(cmd) : {};

  const mapped = products.map((product) => {
    const prices: { price: number; catalogGroupId: number }[] = extra[`p${product.id}`]?.prices || [];
    const base = prices.sort((a, b) => a.catalogGroupId - b.catalogGroupId)[0];
    const images: { id: number; type: string }[] = extra[`i${product.id}`]?.productImages || [];
    return mapProduct(product, fieldMap, enums, base ? Number(base.price) || null : null, images);
  });

  return { iblockId, props, fieldMap, mapped };
}

/* ------------------------------------------------------------------ */
/* Importação enviada pelo próprio Bitrix24 (botão "Enviar ao site")  */
/* Usada no plano gratuito, que não tem webhook de entrada.           */
/* ------------------------------------------------------------------ */

export type BitrixPushPayload = {
  iblockId: number;
  props: CatalogProperty[];
  enums: { id: number | string; value: string }[];
  products: Json[];
  prices: Record<string, number | string | null>;
  images: Record<string, { id: number; type: string; url?: string }[]>;
};

export function mapPushedPayload(payload: BitrixPushPayload) {
  const props = (payload.props || []).map((p) => ({ ...p, id: Number(p.id) }));
  const enums = new Map<number, string>(
    (payload.enums || []).map((e) => [Number(e.id), String(e.value)])
  );
  const fieldMap = buildFieldMap(props);
  const mapped = (payload.products || []).map((product) => {
    const price = payload.prices?.[String(product.id)];
    return mapProduct(
      product,
      fieldMap,
      enums,
      price !== null && price !== undefined && Number(price) > 0 ? Number(price) : null,
      payload.images?.[String(product.id)] || []
    );
  });
  return { fieldMap, mapped };
}
