/**
 * Integração com o Kommo CRM (API v4).
 *
 * Cria o lead já com o contato vinculado (endpoint /leads/complex), reaproveita
 * o contato se o telefone já existir, aplica etiquetas e registra uma nota com
 * todas as informações do formulário e da campanha (UTMs).
 *
 * Variáveis de ambiente:
 *   KOMMO_SUBDOMAIN            subdomínio da conta (ex.: "geovanaoliveira")
 *   KOMMO_ACCESS_TOKEN         token de longa duração da integração privada
 *   KOMMO_BASE_URL             opcional, substitui https://{subdominio}.kommo.com
 *   KOMMO_PIPELINE_ID          opcional, funil de entrada
 *   KOMMO_STATUS_ID            opcional, etapa de entrada no funil
 *   KOMMO_RESPONSIBLE_USER_ID  opcional, usuário responsável
 *   KOMMO_TAGS                 opcional, etiquetas extras separadas por vírgula
 *   KOMMO_LEAD_FIELDS          opcional, JSON { "propertyType": 123, "investmentBand": 456, ... }
 *                              ligando dados do formulário a campos personalizados do lead
 *   KOMMO_SEND_UTM_FIELDS      "true" para preencher os campos nativos de rastreamento (UTM_SOURCE...)
 */

export type KommoLeadInput = {
  localId?: number | null;
  name: string;
  phone: string;
  email?: string | null;
  interest?: string | null;
  sourcePage?: string | null;
  propertyType?: string | null;
  investmentBand?: string | null;
  message?: string | null;
  pageUrl?: string | null;
  tracking?: Record<string, string | undefined> | null;
};

export type KommoResult = {
  sent: boolean;
  status: string;
  message: string;
  leadId?: number;
  contactId?: number;
};

type CustomFieldValue = {
  field_id?: number;
  field_code?: string;
  values: { value: string | number | boolean; enum_code?: string }[];
};

export function isKommoConfigured() {
  return Boolean(
    (process.env.KOMMO_SUBDOMAIN || process.env.KOMMO_BASE_URL) && process.env.KOMMO_ACCESS_TOKEN
  );
}

function baseUrl() {
  const custom = process.env.KOMMO_BASE_URL?.replace(/\/$/, "");
  if (custom) return custom;
  const sub = (process.env.KOMMO_SUBDOMAIN || "").replace(/\.kommo\.com.*$/, "").trim();
  return `https://${sub}.kommo.com`;
}

function toInt(value?: string) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

async function kommoFetch<T>(path: string, init?: RequestInit): Promise<{ ok: boolean; status: number; data: T | null; text: string }> {
  const response = await fetch(`${baseUrl()}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.KOMMO_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(init?.headers || {}),
    },
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });

  const text = response.status === 204 ? "" : await response.text();
  let data: T | null = null;
  try {
    data = text ? (JSON.parse(text) as T) : null;
  } catch {
    data = null;
  }
  return { ok: response.ok, status: response.status, data, text };
}

/** Normaliza para o formato internacional usado no Kommo: +55DDDNUMERO */
export function normalizePhone(phone: string) {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = digits.replace(/^0+/, "");
  if (digits.length === 10 || digits.length === 11) digits = `55${digits}`;
  return digits ? `+${digits}` : phone;
}

async function findContactByPhone(phone: string): Promise<number | undefined> {
  // O Kommo pesquisa pelos últimos dígitos; usamos DDD + número.
  const digits = phone.replace(/\D/g, "").slice(-11);
  if (digits.length < 8) return undefined;
  const result = await kommoFetch<{ _embedded?: { contacts?: { id: number }[] } }>(
    `/api/v4/contacts?query=${encodeURIComponent(digits)}&limit=1`
  );
  return result.ok ? result.data?._embedded?.contacts?.[0]?.id : undefined;
}

function leadCustomFields(input: KommoLeadInput): CustomFieldValue[] {
  const fields: CustomFieldValue[] = [];

  if (process.env.KOMMO_LEAD_FIELDS) {
    try {
      const map = JSON.parse(process.env.KOMMO_LEAD_FIELDS) as Record<string, number>;
      for (const [key, fieldId] of Object.entries(map)) {
        const value = (input as Record<string, unknown>)[key];
        if (fieldId && typeof value === "string" && value.trim()) {
          fields.push({ field_id: Number(fieldId), values: [{ value: value.trim().slice(0, 250) }] });
        }
      }
    } catch {
      console.warn("[kommo] KOMMO_LEAD_FIELDS não é um JSON válido; ignorado.");
    }
  }

  if (process.env.KOMMO_SEND_UTM_FIELDS === "true" && input.tracking) {
    const codes: Record<string, string> = {
      utm_source: "UTM_SOURCE",
      utm_medium: "UTM_MEDIUM",
      utm_campaign: "UTM_CAMPAIGN",
      utm_content: "UTM_CONTENT",
      utm_term: "UTM_TERM",
      gclid: "GCLID",
      fbclid: "FBCLID",
      referrer: "REFERRER",
    };
    for (const [key, code] of Object.entries(codes)) {
      const value = input.tracking[key];
      if (value) fields.push({ field_code: code, values: [{ value }] });
    }
  }

  return fields;
}

function buildNote(input: KommoLeadInput) {
  const t = input.tracking || {};
  const lines = [
    "Lead recebido pelo site geooliveiraimoveis.com.br",
    "",
    `Nome: ${input.name}`,
    `WhatsApp: ${input.phone}`,
    input.email && `E-mail: ${input.email}`,
    input.interest && `Interesse: ${input.interest}`,
    input.propertyType && `Tipo de imóvel: ${input.propertyType}`,
    input.investmentBand && `Faixa de investimento: ${input.investmentBand}`,
    input.message && `Mensagem: ${input.message}`,
    "",
    input.sourcePage && `Página de origem: ${input.sourcePage}`,
    input.pageUrl && `URL: ${input.pageUrl}`,
    t.utm_source && `utm_source: ${t.utm_source}`,
    t.utm_medium && `utm_medium: ${t.utm_medium}`,
    t.utm_campaign && `utm_campaign: ${t.utm_campaign}`,
    t.utm_content && `utm_content: ${t.utm_content}`,
    t.utm_term && `utm_term: ${t.utm_term}`,
    t.gclid && `gclid: ${t.gclid}`,
    t.fbclid && `fbclid: ${t.fbclid}`,
    t.referrer && `Referência: ${t.referrer}`,
    t.landingPage && `Primeira página: ${t.landingPage}`,
    input.localId ? `ID no banco do site: ${input.localId}` : null,
  ];
  return lines.filter((line): line is string => typeof line === "string").join("\n").trim();
}

export async function sendLeadToKommo(input: KommoLeadInput): Promise<KommoResult> {
  if (!isKommoConfigured()) {
    return { sent: false, status: "not_configured", message: "Kommo não configurado." };
  }

  const phone = normalizePhone(input.phone);
  const tags = [
    "site",
    input.sourcePage ? `site:${input.sourcePage.replace(/^\//, "") || "home"}` : null,
    input.tracking?.utm_source ? `utm:${input.tracking.utm_source}` : null,
    ...(process.env.KOMMO_TAGS || "").split(","),
  ]
    .map((tag) => tag?.trim())
    .filter((tag): tag is string => Boolean(tag))
    .slice(0, 10)
    .map((name) => ({ name: name.slice(0, 60) }));

  const existingContactId = await findContactByPhone(phone).catch(() => undefined);

  const contactFields: CustomFieldValue[] = [
    { field_code: "PHONE", values: [{ value: phone, enum_code: "MOB" }] },
  ];
  if (input.email) {
    contactFields.push({ field_code: "EMAIL", values: [{ value: input.email, enum_code: "WORK" }] });
  }

  const contact = existingContactId
    ? { id: existingContactId }
    : { name: input.name, custom_fields_values: contactFields };

  const leadName = [input.interest || "Contato pelo site", input.name].filter(Boolean).join(" — ");
  const lead: Record<string, unknown> = {
    name: leadName.slice(0, 250),
    pipeline_id: toInt(process.env.KOMMO_PIPELINE_ID),
    status_id: toInt(process.env.KOMMO_STATUS_ID),
    responsible_user_id: toInt(process.env.KOMMO_RESPONSIBLE_USER_ID),
    _embedded: { tags, contacts: [contact] },
  };
  const customFields = leadCustomFields(input);
  if (customFields.length) lead.custom_fields_values = customFields;
  for (const key of Object.keys(lead)) if (lead[key] === undefined) delete lead[key];

  const created = await kommoFetch<{ id: number; contact_id: number }[]>("/api/v4/leads/complex", {
    method: "POST",
    body: JSON.stringify([lead]),
  });

  if (!created.ok || !created.data?.[0]?.id) {
    return {
      sent: false,
      status: `kommo_${created.status}`,
      message: created.text.slice(0, 1000) || "Resposta vazia do Kommo.",
    };
  }

  const leadId = created.data[0].id;
  const contactId = created.data[0].contact_id || existingContactId;

  // A nota é complementar: se falhar, o lead já está criado.
  await kommoFetch("/api/v4/leads/notes", {
    method: "POST",
    body: JSON.stringify([{ entity_id: leadId, note_type: "common", params: { text: buildNote(input) } }]),
  }).catch((error) => console.warn("[kommo] falha ao criar nota:", error));

  return {
    sent: true,
    status: "sent",
    message: `Lead ${leadId} criado no Kommo${existingContactId ? " (contato existente)" : ""}.`,
    leadId,
    contactId,
  };
}
