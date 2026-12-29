import { bitrixCall, isBitrixConfigured } from "@/lib/bitrix24";

export const runtime = "nodejs";

/**
 * Proxy das fotos dos produtos do Bitrix24.
 * O link de download do Bitrix24 contém o token do webhook, então ele é buscado
 * aqui no servidor e a imagem é entregue ao navegador com cache de CDN.
 */
export async function GET(
  _request: Request,
  { params }: { params: { productId: string; imageId: string } }
) {
  const productId = Number(params.productId);
  const imageId = Number(params.imageId);
  if (!isBitrixConfigured() || !productId || !imageId) {
    return new Response("Imagem não encontrada", { status: 404 });
  }

  try {
    const data = await bitrixCall<{ productImage: { downloadUrl?: string; detailUrl?: string } }>(
      "catalog.productImage.get",
      { productId, id: imageId }
    );
    const source = data.result?.productImage?.downloadUrl || data.result?.productImage?.detailUrl;
    if (!source) return new Response("Imagem não encontrada", { status: 404 });

    const absolute = source.startsWith("http")
      ? source
      : new URL(source, process.env.BITRIX24_WEBHOOK_URL).toString();

    const file = await fetch(absolute, { cache: "no-store", signal: AbortSignal.timeout(20000) });
    if (!file.ok || !file.body) return new Response("Imagem indisponível", { status: 502 });

    return new Response(file.body, {
      headers: {
        "Content-Type": file.headers.get("content-type") || "image/jpeg",
        "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("[bitrix24] falha ao buscar imagem:", error);
    return new Response("Imagem indisponível", { status: 502 });
  }
}
