import { NextResponse } from "next/server";
import { isBitrixConfigured } from "@/lib/bitrix24";
import { isAuthorizedSync } from "@/lib/bitrix24-auth";
import { syncBitrixProperties } from "@/lib/bitrix24-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

async function run() {
  if (!isBitrixConfigured()) {
    return NextResponse.json({ ok: false, message: "BITRIX24_WEBHOOK_URL não configurado." }, { status: 503 });
  }
  try {
    const result = await syncBitrixProperties();
    return NextResponse.json(result, { status: result.ok ? 200 : 207 });
  } catch (error) {
    console.error("[bitrix24] falha na sincronização:", error);
    return NextResponse.json(
      { ok: false, message: error instanceof Error ? error.message : "Erro na sincronização." },
      { status: 500 }
    );
  }
}

// Cron da Vercel e chamada manual: GET /api/bitrix24/sync?secret=...
export async function GET(request: Request) {
  if (!isAuthorizedSync(request)) {
    return NextResponse.json({ ok: false, message: "Não autorizado." }, { status: 401 });
  }
  return run();
}

// Webhook de saída do Bitrix24 (eventos de produto) — envia form-urlencoded com auth[application_token].
export async function POST(request: Request) {
  let token: string | null = null;
  const type = request.headers.get("content-type") || "";
  try {
    if (type.includes("application/json")) {
      const body = await request.json();
      token = body?.auth?.application_token ?? null;
    } else {
      const form = await request.formData();
      token = (form.get("auth[application_token]") as string) || null;
    }
  } catch {
    token = null;
  }

  if (!isAuthorizedSync(request, token)) {
    return NextResponse.json({ ok: false, message: "Não autorizado." }, { status: 401 });
  }
  return run();
}
