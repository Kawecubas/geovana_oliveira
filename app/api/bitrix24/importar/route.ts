import { importPushedProperties } from "@/lib/bitrix24-sync";
import type { BitrixPushPayload } from "@/lib/bitrix24";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Recebe os imóveis enviados pelo botão "Enviar imóveis ao site" (favorito
 * executado dentro do Bitrix24). Funciona no plano gratuito, sem webhook.
 * O envio é um formulário POST com os campos `secret` e `payload` (JSON).
 */
function page(title: string, body: string, status = 200) {
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${title}</title>
<style>
body{margin:0;background:#F7F7F3;color:#3A372B;font:16px/1.6 "Helvetica Neue",Arial,sans-serif}
main{max-width:640px;margin:8vh auto;padding:2rem}
h1{font:400 2rem/1.2 Georgia,serif;color:#45472F;margin:.5rem 0 1rem}
p.eyebrow{font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;color:#9C7B63;margin:0}
table{width:100%;border-collapse:collapse;margin:1.5rem 0;background:#fff;border:1px solid #DCD6C8}
td{padding:.6rem .9rem;border-bottom:1px solid #EFEBE2}td:last-child{text-align:right;font-weight:bold}
pre{white-space:pre-wrap;background:#fff;border:1px solid #DCD6C8;padding:1rem;font-size:.8rem}
a{display:inline-block;margin-top:1rem;background:#5B5D43;color:#F7F7F3;padding:.8rem 1.4rem;border-radius:99px;text-decoration:none;font-size:.75rem;letter-spacing:.16em;text-transform:uppercase}
</style></head><body><main><p class="eyebrow">Bitrix24 → site</p>${body}</main></body></html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(request: Request) {
  let secret = "";
  let raw = "";
  try {
    const form = await request.formData();
    secret = String(form.get("secret") || "");
    raw = String(form.get("payload") || "");
  } catch {
    return page("Envio inválido", "<h1>Envio inválido.</h1>", 400);
  }

  const expected = process.env.BITRIX24_SYNC_SECRET;
  if (!expected || secret !== expected) {
    return page(
      "Não autorizado",
      "<h1>Senha de sincronização incorreta.</h1><p>Gere o botão de novo na página <b>/sincronizar-bitrix24</b> do site, com a senha configurada em BITRIX24_SYNC_SECRET.</p>",
      401
    );
  }

  let payload: BitrixPushPayload;
  try {
    payload = JSON.parse(raw);
    if (!Array.isArray(payload.products) || !Array.isArray(payload.props)) throw new Error();
  } catch {
    return page("Dados inválidos", "<h1>Não consegui ler os dados enviados pelo Bitrix24.</h1>", 400);
  }

  try {
    const r = await importPushedProperties(payload);
    const rows: [string, number][] = [
      ["Produtos recebidos", r.total],
      ["Publicados no site", r.available],
      ["Novos", r.created],
      ["Atualizados", r.updated],
      ["Retirados do site", r.deactivated],
    ];
    return page(
      "Imóveis sincronizados",
      `<h1>${r.ok ? "Imóveis enviados ao site." : "Envio concluído com avisos."}</h1>
<table>${rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join("")}</table>
${r.errors.length ? `<pre>${esc(r.errors.join("\n"))}</pre>` : ""}
<p>O site pode levar alguns minutos para mostrar as mudanças em todas as páginas.</p>
<a href="/">Ver o site</a>`,
      r.ok ? 200 : 207
    );
  } catch (error) {
    console.error("[bitrix24] falha na importação:", error);
    return page(
      "Erro",
      `<h1>Não foi possível gravar os imóveis.</h1><pre>${esc(error instanceof Error ? error.message : String(error))}</pre>`,
      500
    );
  }
}
