import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  fetchBitrixProperties,
  mapPushedPayload,
  type BitrixPushPayload,
  type MappedProperty,
  type buildFieldMap,
} from "@/lib/bitrix24";

/**
 * Sincroniza o catálogo do Bitrix24 com a tabela de imóveis do site.
 * - cria/atualiza pelo código `bitrix24:{id}` (campo crmCode)
 * - troca as fotos pelas atuais do produto
 * - produtos removidos, inativos ou vendidos ficam com status "inactive"
 * Imóveis cadastrados manualmente (sem crmCode do Bitrix24) não são alterados.
 */
/** Modo webhook (planos pagos): o site busca os dados no Bitrix24. */
export async function syncBitrixProperties() {
  const { mapped, fieldMap } = await fetchBitrixProperties();
  return saveMappedProperties(mapped, fieldMap);
}

/** Modo "Enviar ao site" (plano gratuito): o Bitrix24 envia os dados. */
export async function importPushedProperties(payload: BitrixPushPayload) {
  const { mapped, fieldMap } = mapPushedPayload(payload);
  return saveMappedProperties(mapped, fieldMap);
}

async function saveMappedProperties(
  mapped: MappedProperty[],
  fieldMap: ReturnType<typeof buildFieldMap>
) {
  const started = Date.now();

  let created = 0;
  let updated = 0;
  const errors: string[] = [];

  for (const item of mapped) {
    try {
      const existing = await prisma.property.findFirst({
        where: { crmCode: item.data.crmCode },
        select: { id: true, slug: true },
      });

      // Mantém o slug antigo para não quebrar links já compartilhados.
      const data = existing ? { ...item.data, slug: existing.slug } : item.data;

      await prisma.$transaction(async (tx) => {
        const property = existing
          ? await tx.property.update({ where: { id: existing.id }, data })
          : await tx.property.create({ data });

        // Uma galeria com uploads locais é gerenciada pelo painel.
        // Excluir essas linhas também apagaria os arquivos por cascata.
        const localPhoto = await tx.propertyImage.findFirst({
          where: { propertyId: property.id, file: { isNot: null } },
          select: { id: true },
        });
        if (!localPhoto) {
          await tx.propertyImage.deleteMany({ where: { propertyId: property.id, file: null } });
          if (item.images.length) {
            await tx.propertyImage.createMany({
              data: item.images.map((img) => ({ ...img, propertyId: property.id })),
            });
          }
        }
      });

      existing ? updated++ : created++;
    } catch (error) {
      errors.push(`Produto ${item.bitrixId}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  // Desativa o que saiu do catálogo.
  // (se o Bitrix24 devolver o catálogo vazio, não desativa nada por segurança)
  const seen = mapped.map((m) => m.data.crmCode);
  const removed = seen.length
    ? await prisma.property.updateMany({
        where: { crmCode: { startsWith: "bitrix24:", notIn: seen }, status: { not: "inactive" } },
        data: { status: "inactive" },
      })
    : { count: 0 };

  for (const path of ["/", "/lancamentos", "/alto-padrao", "/busca-personalizada"]) {
    revalidatePath(path);
  }
  revalidatePath("/imoveis/[slug]", "page");

  return {
    ok: errors.length === 0,
    total: mapped.length,
    available: mapped.filter((m) => m.active).length,
    created,
    updated,
    deactivated: removed.count,
    mappedFields: Object.fromEntries(
      Object.entries(fieldMap).map(([field, prop]) => [field, prop ? `${prop.name} (property${prop.id})` : null])
    ),
    errors,
    ms: Date.now() - started,
  };
}
