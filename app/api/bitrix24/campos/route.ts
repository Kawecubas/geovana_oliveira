import { NextResponse } from "next/server";
import { buildFieldMap, getCatalogId, getCatalogProperties, isBitrixConfigured, SITE_FIELDS } from "@/lib/bitrix24";
import { isAuthorizedSync } from "@/lib/bitrix24-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Diagnóstico: mostra as propriedades do catálogo e como cada uma foi ligada
 * aos campos do site. Use para conferir/ajustar BITRIX24_FIELD_MAP.
 * GET /api/bitrix24/campos?secret=BITRIX24_SYNC_SECRET
 */
export async function GET(request: Request) {
  if (!isAuthorizedSync(request)) {
    return NextResponse.json({ ok: false, message: "Não autorizado." }, { status: 401 });
  }
  if (!isBitrixConfigured()) {
    return NextResponse.json({ ok: false, message: "BITRIX24_WEBHOOK_URL não configurado." }, { status: 503 });
  }
  try {
    const iblockId = await getCatalogId();
    const { props } = await getCatalogProperties(iblockId);
    const map = buildFieldMap(props);
    return NextResponse.json({
      ok: true,
      catalogId: iblockId,
      mapeamento: Object.fromEntries(
        (Object.keys(SITE_FIELDS) as (keyof typeof SITE_FIELDS)[]).map((field) => [
          field,
          map[field] ? `${map[field]!.name} (property${map[field]!.id})` : "— não encontrado —",
        ])
      ),
      propriedadesDoCatalogo: props.map((p) => ({ id: p.id, nome: p.name, codigo: p.code, tipo: p.propertyType })),
      nomesAceitos: SITE_FIELDS,
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, message: error instanceof Error ? error.message : "Erro." },
      { status: 500 }
    );
  }
}
