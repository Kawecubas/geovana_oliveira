/**
 * Protege as rotas de sincronização.
 * Aceita:
 *  - Authorization: Bearer CRON_SECRET (enviado automaticamente pelo Cron da Vercel)
 *  - ?secret=BITRIX24_SYNC_SECRET (uso manual / automação)
 *  - application_token do webhook de saída do Bitrix24 = BITRIX24_OUTBOUND_TOKEN
 */
export function isAuthorizedSync(request: Request, applicationToken?: string | null) {
  const url = new URL(request.url);
  const auth = request.headers.get("authorization");
  const cron = process.env.CRON_SECRET;
  const manual = process.env.BITRIX24_SYNC_SECRET;
  const outbound = process.env.BITRIX24_OUTBOUND_TOKEN;

  if (cron && auth === `Bearer ${cron}`) return true;
  if (manual && url.searchParams.get("secret") === manual) return true;
  if (outbound && applicationToken && applicationToken === outbound) return true;
  return false;
}
