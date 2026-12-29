"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getWhatsappUrl } from "@/lib/site";
import type { Foco } from "@/lib/empreendimentos";

type Message = { role: "user" | "assistant"; content: string };

const SUGESTOES = [
  "Quero morar no América ou no Atiradores",
  "Busco uma casa na praia no Litoral Norte SC",
  "Quais lançamentos você indica?",
  "Quero investir, por onde começo?",
];

const BOAS_VINDAS: Message = {
  role: "assistant",
  content:
    "Olá! Sou o assistente da Geovana Oliveira. Me conte o que você procura — bairro, momento da família, número de quartos — e eu indico os imóveis que fazem sentido para você.",
};

const POR_FOCO: Record<Foco, { ola: string; sugestoes: string[] }> = {
  "cidade-das-aguas": {
    ola: "Olá! Sou o assistente da Geovana Oliveira. Posso explicar os residenciais da Cidade das Águas, as metragens, o lazer e a localização. O que você quer saber?",
    sugestoes: ["Qual a diferença entre Arium, Arbo e Nola?", "Quando ficam prontos os residenciais?", "Tem estúdio para investir?", "Quero marcar uma visita"],
  },
  "paraiso-das-araucarias": {
    ola: "Olá! Sou o assistente da Geovana Oliveira. Posso falar sobre os lotes, a estrutura e a localização do Paraíso das Araucárias. O que você quer saber?",
    sugestoes: ["Qual o tamanho dos lotes?", "Ainda há lotes disponíveis?", "O que tem no condomínio?", "Qual a diferença para o ARA?"],
  },
  "ara-entre-jardins": {
    ola: "Olá! Sou o assistente da Geovana Oliveira. Posso explicar a casa, as frações e o uso do ARA Entre Jardins. O que você quer saber?",
    sugestoes: ["Como funciona a compra por fração?", "Quantas noites por ano eu posso usar?", "Quem cuida da casa?", "Como são divididos os custos?"],
  },
  empreendimentos: {
    ola: "Olá! Sou o assistente da Geovana Oliveira. Me conte sua rotina e o que você imagina, e eu ajudo a comparar Cidade das Águas, Paraíso das Araucárias e ARA Entre Jardins.",
    sugestoes: ["Quero morar em Joinville", "Procuro um terreno na serra", "Quero uma casa de campo pronta", "Quero investir, por onde começo?"],
  },
};

const EVENTO = "assistente:abrir";

/** Abre o assistente de qualquer lugar da página; com texto, já envia a pergunta. */
export function abrirAssistente(pergunta?: unknown) {
  window.dispatchEvent(new CustomEvent(EVENTO, { detail: typeof pergunta === "string" ? pergunta : "" }));
}

/** Transforma links internos (/imoveis/...) em links clicáveis. */
function Texto({ content }: { content: string }) {
  const parts = content.split(/(\/(?:imoveis\/[a-z0-9-]+|lp-empreendimentos|ara-entre-jardins|cidade-das-aguas|paraiso-das-araucarias))/g);
  return (
    <>
      {parts.map((part, i) =>
        /^\/(imoveis\/|lp-empreendimentos$|ara-entre-jardins$|cidade-das-aguas$|paraiso-das-araucarias$)/.test(part) ? (
          <Link key={i} href={part} className="underline underline-offset-2">
            {part.startsWith("/imoveis/") ? "ver imóvel" : "ver página"}
          </Link>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export function AssistenteChat({ foco }: { foco?: Foco }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    foco ? { role: "assistant", content: POR_FOCO[foco].ola } : BOAS_VINDAS,
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  async function send(text?: string) {
    const value = (text ?? input).trim();
    if (!value || loading) return;
    const next: Message[] = [...messages, { role: "user", content: value }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/assistente-imoveis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context: foco ? "empreendimentos" : "site", foco, messages: next.slice(1) }),
      });
      const data = await res.json();
      setMessages([...next, { role: "assistant", content: data.answer }]);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "Tive uma instabilidade agora. Você pode falar direto com a Geovana pelo WhatsApp.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const enviar = useRef(send);
  enviar.current = send;
  useEffect(() => {
    const abrir = (ev: Event) => {
      setOpen(true);
      const pergunta = (ev as CustomEvent<string>).detail;
      if (pergunta) enviar.current(pergunta);
    };
    window.addEventListener(EVENTO, abrir);
    return () => window.removeEventListener(EVENTO, abrir);
  }, []);

  const resumo = messages
    .filter((m) => m.role === "user")
    .map((m) => `- ${m.content}`)
    .join("\n");

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir o Assistente de Soluções"
          className={`fixed z-30 flex h-14 items-center gap-2 rounded-full bg-begeClaro px-4 text-oliva shadow-[0_12px_30px_rgba(58,55,43,0.25)] ring-1 ring-areia transition hover:bg-white ${
            foco ? "bottom-[5.5rem] right-5" : "bottom-3 left-3 sm:bottom-[6.25rem] sm:left-auto sm:right-6"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/simbolo.svg" alt="" className="h-7 w-auto" />
          <span className={`hidden text-[0.68rem] uppercase tracking-[0.18em] ${foco === "empreendimentos" ? "" : "sm:inline"}`}>Assistente de Soluções</span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Assistente de imóveis"
          className="fixed inset-0 z-[60] flex flex-col bg-begeClaro sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[600px] sm:max-h-[calc(100vh-3rem)] sm:w-[400px] sm:shadow-[0_24px_80px_rgba(58,55,43,0.25)] sm:ring-1 sm:ring-areia"
        >
          <div className="flex items-center justify-between bg-oliva px-5 py-4 text-begeClaro">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/simbolo-claro.svg" alt="" className="h-8 w-auto" />
              <div>
                <p className="font-serif text-lg leading-tight">Assistente de Soluções</p>
                <p className="text-[0.62rem] uppercase tracking-[0.2em] text-salvia">Curadoria imobiliária</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar o assistente"
              className="flex h-10 w-10 items-center justify-center text-2xl leading-none"
            >
              ×
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-5">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] whitespace-pre-line px-4 py-3 text-sm leading-6 ${
                  m.role === "user"
                    ? "ml-auto bg-oliva text-begeClaro"
                    : "border border-areia bg-white text-texto"
                }`}
              >
                <Texto content={m.content} />
              </div>
            ))}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {(foco ? POR_FOCO[foco].sugestoes : SUGESTOES).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="border border-areia bg-white px-3 py-2 text-left text-xs text-textoSuave transition hover:border-oliva hover:text-oliva"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="w-fit border border-areia bg-white px-4 py-3 text-sm text-textoSuave">
                Pensando na sua busca…
              </div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length > 2 && (
            <a
              href={getWhatsappUrl(
                `Olá, Geovana. Conversei com o assistente do site e procuro:\n${resumo}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-4 mb-2 text-center text-[0.68rem] uppercase tracking-[0.18em] text-oliva underline underline-offset-4"
            >
              Continuar com a Geovana no WhatsApp
            </a>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex gap-2 border-t border-areia p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escreva sua mensagem…"
              aria-label="Mensagem para o assistente"
              className="brand-input min-w-0 flex-1"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="btn btn-primary min-h-0 px-5 py-3 disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      )}
    </>
  );
}
