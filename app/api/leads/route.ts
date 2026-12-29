import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendLeadToCrm } from "@/lib/crm";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const optionalText = (max: number) => z.string().trim().max(max).optional();

const leadSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(120),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Informe um WhatsApp com DDD."),
  email: z.string().trim().email("Informe um e-mail válido.").optional().or(z.literal("")),
  interest: optionalText(200),
  sourcePage: optionalText(200),
  propertyType: optionalText(120),
  investmentBand: optionalText(120),
  message: optionalText(2000),
  pageUrl: optionalText(500),
  tracking: z.record(z.string(), z.string().max(300)).optional(),
});

export async function POST(request: Request) {
  let data: z.infer<typeof leadSchema>;
  try {
    data = leadSchema.parse(await request.json());
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, errors: error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    return NextResponse.json({ ok: false, message: "Requisição inválida." }, { status: 400 });
  }

  // 1) Guarda no banco do site (se o banco estiver fora, o lead segue para o CRM mesmo assim).
  let localId: number | null = null;
  try {
    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        interest: data.interest || null,
        sourcePage: data.sourcePage || null,
        propertyType: data.propertyType || null,
        investmentBand: data.investmentBand || null,
        message: data.message || null,
      },
    });
    localId = lead.id;
  } catch (dbError) {
    console.error("[leads] falha ao gravar no banco:", dbError);
  }

  // 2) Envia para o CRM (Kommo).
  let crm: { sent: boolean; status: string; message: string };
  try {
    crm = await sendLeadToCrm({ ...data, email: data.email || null, localId });
  } catch (crmError) {
    crm = {
      sent: false,
      status: "crm_error",
      message: crmError instanceof Error ? crmError.message : "Erro desconhecido no CRM.",
    };
  }
  if (!crm.sent) console.error("[leads] CRM não recebeu o lead:", crm.status, crm.message);

  if (localId) {
    await prisma.lead
      .update({
        where: { id: localId },
        data: { crmStatus: crm.sent ? "sent" : crm.status, crmResponse: crm.message.slice(0, 5000) },
      })
      .catch(() => undefined);
  }

  // Só devolve erro se o lead não ficou registrado em lugar nenhum.
  if (!localId && !crm.sent) {
    return NextResponse.json(
      { ok: false, message: "Não foi possível registrar seu contato agora." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, leadId: localId, crm: crm.sent ? "sent" : crm.status });
}
