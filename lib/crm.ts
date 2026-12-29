import { isKommoConfigured, sendLeadToKommo, type KommoLeadInput } from "@/lib/kommo";

export type LeadPayload = KommoLeadInput;

/**
 * Envia o lead para o CRM.
 * - Com KOMMO_SUBDOMAIN + KOMMO_ACCESS_TOKEN configurados, usa a API do Kommo.
 * - Senão, se CRM_WEBHOOK_URL existir, faz um POST genérico (compatibilidade).
 */
export async function sendLeadToCrm(lead: LeadPayload) {
  if (isKommoConfigured()) {
    return sendLeadToKommo(lead);
  }

  const webhookUrl = process.env.CRM_WEBHOOK_URL;
  const token = process.env.CRM_API_TOKEN;
  const provider = process.env.CRM_PROVIDER || "generic";

  if (!webhookUrl) {
    return {
      sent: false,
      status: "not_configured",
      message: "Nenhum CRM configurado (KOMMO_* ou CRM_WEBHOOK_URL).",
    };
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      provider,
      lead,
      tags: ["site-geovana", "curadoria-imobiliaria"],
    }),
  });

  const text = await response.text();

  return {
    sent: response.ok,
    status: String(response.status),
    message: text,
  };
}
