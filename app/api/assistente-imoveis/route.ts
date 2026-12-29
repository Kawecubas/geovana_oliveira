import { askGrok } from "@/lib/grok";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { publicado } from "@/lib/retirados";
import { siteConfig } from "@/lib/site";
import { contextoDoFoco, ehFoco, fatosEmpreendimentos, type Foco } from "@/lib/empreendimentos";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatMessage = { role: "user" | "assistant"; content: string };

const REGRAS = `
Tom de voz (brandbook da Geovana Oliveira):
- Próximo, seguro e criterioso; acolhedor e profissional; frases curtas e claras.
- Transparente: mostre qualidades e também ressalvas. Nunca pressione.
- Evite clichês como "imóvel dos sonhos", "oportunidade imperdível", "corre que acaba".

Regras:
- Responda sempre em português do Brasil, em no máximo 3 parágrafos curtos.
- Escreva em texto simples: sem markdown, asteriscos, tabelas, títulos ou emojis.
- Escreva os endereços de página exatamente como informados, por exemplo /cidade-das-aguas.
- Nunca invente preço, metragem, disponibilidade, condição de pagamento ou financiamento.
  Use apenas os dados informados abaixo; se não souber, diga que a Geovana confirma.
- Procure entender o momento do cliente: morar, investir, segunda residência, família
  crescendo, sair do aluguel, rotina (trabalho, escola dos filhos), orçamento e prazo.
- Quando fizer sentido, sugira no máximo 3 imóveis da lista, explicando o porquê.
- Ao final, convide para continuar com a Geovana pelo WhatsApp ou pelo formulário de contato.
- Quando não tiver certeza, seja transparente e encaminhe para atendimento humano.
`;

const promptEmpreendimentos = (foco: Foco) => `
Você é o assistente virtual da Geovana Oliveira — Curadoria Imobiliária.
Seu objetivo é tirar dúvidas e ajudar o visitante a entender qual empreendimento combina com ele.
${contextoDoFoco(foco)}

Dados dos empreendimentos (use apenas estes):
${fatosEmpreendimentos()}

Preços, disponibilidade, descontos, financiamento e rentabilidade: você não tem esses dados.
Diga que a Geovana confirma e ofereça o WhatsApp. Não prometa valorização, renda ou prazo de entrega.
Ao indicar um empreendimento, informe o endereço da página dele.
${REGRAS}`;

const brl = (v: unknown) =>
  v ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(Number(v)) : "valor sob consulta";

async function catalogo() {
  try {
    const imoveis = await prisma.property.findMany({
      where: publicado,
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      take: 40,
    });
    if (!imoveis.length) return "No momento não há imóveis publicados no site; ofereça uma curadoria personalizada.";
    return imoveis
      .map((p: any) =>
        [
          `- ${p.title} (${p.propertyType}${p.isLaunch ? ", lançamento" : ""}${p.isLuxury ? ", alto padrão" : ""})`,
          `${p.neighborhood ? p.neighborhood + ", " : ""}${p.city}`,
          [p.area && `${p.area} m²`, p.bedrooms && `${p.bedrooms} quartos`, p.suites && `${p.suites} suítes`, p.parkingSpaces && `${p.parkingSpaces} vagas`]
            .filter(Boolean)
            .join(", "),
          brl(p.price),
          p.highlights ? `diferenciais: ${p.highlights}` : "",
          `link: /imoveis/${p.slug}`,
        ]
          .filter(Boolean)
          .join(" | ")
      )
      .join("\n");
  } catch {
    return "A lista de imóveis está indisponível agora; ofereça uma curadoria personalizada.";
  }
}

async function promptSite() {
  return `
Você é o assistente virtual do site da Geovana Oliveira — Curadoria Imobiliária.
${siteConfig.positioning}
A Geovana tem mais de 18 anos de mercado. Atua em Joinville (principalmente nos bairros
América e Atiradores), em Campo Alegre (serra, refúgio e segunda residência) e no Litoral Norte SC (praia e segunda residência). O diferencial é a curadoria: ela não apresenta qualquer
imóvel, seleciona o que faz sentido para cada família e acompanha até depois da compra.

Imóveis publicados no site agora (use apenas estes dados):
${await catalogo()}

Também é possível indicar os empreendimentos abaixo, sempre com o endereço da página:
${fatosEmpreendimentos()}

Quando citar um imóvel da lista, informe o link dele.
${REGRAS}`;
}

function limpar(messages: unknown): ChatMessage[] {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter(
      (m): m is ChatMessage =>
        !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string"
    )
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1500) }));
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages = limpar(body?.messages);
    if (!messages.length) {
      return NextResponse.json({ answer: "Me conte um pouco do que você procura em um imóvel." });
    }

    const xaiKey = process.env.XAI_API_KEY?.trim();
    if (!xaiKey && !process.env.GROQ_API_KEY) {
      return NextResponse.json({
        answer:
          "O assistente está em manutenção agora. Você pode falar direto com a Geovana pelo WhatsApp.",
      });
    }

    const system =
      body?.context === "site"
        ? await promptSite()
        : promptEmpreendimentos(ehFoco(body?.foco) ? body.foco : "empreendimentos");

    if (xaiKey) {
      return NextResponse.json({ answer: await askGrok(system, messages, xaiKey) });
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Modelos da Groq são desligados com frequência: https://console.groq.com/docs/deprecations
        model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
        reasoning_effort: "low",
        temperature: 0.4,
        max_completion_tokens: 1200,
        messages: [{ role: "system", content: system }, ...messages],
      }),
      signal: AbortSignal.timeout(25000),
    });

    const data = await response.json();
    if (!response.ok) {
      // Aparece nos logs da Vercel; o visitante recebe só o convite para o WhatsApp.
      console.error("[assistente] Groq respondeu", response.status, data?.error?.code, data?.error?.message);
    }

    const answer =
      data?.choices?.[0]?.message?.content ||
      "Posso te ajudar melhor pelo WhatsApp com uma análise personalizada do seu perfil.";

    return NextResponse.json({ answer });
  } catch (erro) {
    console.error("[assistente] falha:", erro instanceof Error ? erro.message : erro);
    return NextResponse.json(
      {
        answer:
          "Não consegui processar sua mensagem agora. Você pode continuar pelo WhatsApp para atendimento direto.",
      },
      { status: 200 }
    );
  }
}
