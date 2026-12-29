"use client";

import { useEffect, useRef, useState } from "react";
import { captureTracking, type Tracking } from "@/lib/utm";

type LeadFormProps = {
  sourcePage: string;
  interest?: string;
  /** Use "dark" quando o formulário ficar sobre fundo oliva. */
  tone?: "light" | "dark";
};

function maskPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function LeadForm({ sourcePage, interest, tone = "light" }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [phone, setPhone] = useState("");
  const tracking = useRef<Tracking>({});

  useEffect(() => {
    tracking.current = captureTracking();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    // Campo invisível contra robôs de spam.
    if (formData.get("website")) {
      setStatus("success");
      return;
    }

    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      propertyType: String(formData.get("propertyType") || ""),
      investmentBand: String(formData.get("investmentBand") || ""),
      message: String(formData.get("message") || ""),
      sourcePage,
      interest,
      pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
      tracking: tracking.current,
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const firstError = data?.errors ? Object.values(data.errors).flat()[0] : null;
        throw new Error(typeof firstError === "string" ? firstError : "");
      }

      form.reset();
      setPhone("");
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        (error instanceof Error && error.message) ||
          "Não foi possível enviar agora. Tente novamente ou chame no WhatsApp."
      );
    }
  }

  const dark = tone === "dark";

  if (status === "success") {
    return (
      <div
        role="status"
        className={`p-8 text-center sm:p-10 ${dark ? "bg-begeClaro text-texto" : "border border-areia bg-white text-texto"}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/simbolo.svg" alt="" className="mx-auto h-12 w-auto" />
        <h3 className="mt-6 text-3xl">Recebi o seu contato.</h3>
        <p className="mt-3 leading-7 text-textoSuave">
          Em breve retorno pelo WhatsApp para entender com calma o que você procura.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-xs uppercase tracking-[0.2em] text-ouro underline underline-offset-4"
        >
          Enviar outro contato
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate={false}
      className={`p-6 text-texto sm:p-8 ${dark ? "bg-begeClaro" : "border border-areia bg-white"}`}
    >
      <div className="grid gap-5">
        <div>
          <label htmlFor={`${sourcePage}-name`} className="brand-label">Nome</label>
          <input
            id={`${sourcePage}-name`}
            name="name"
            required
            minLength={2}
            autoComplete="name"
            className="brand-input mt-2"
            placeholder="Seu nome"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${sourcePage}-phone`} className="brand-label">WhatsApp</label>
            <input
              id={`${sourcePage}-phone`}
              name="phone"
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(maskPhone(e.target.value))}
              className="brand-input mt-2"
              placeholder="(47) 99999-9999"
            />
          </div>
          <div>
            <label htmlFor={`${sourcePage}-email`} className="brand-label">E-mail</label>
            <input
              id={`${sourcePage}-email`}
              name="email"
              type="email"
              autoComplete="email"
              className="brand-input mt-2"
              placeholder="seuemail@exemplo.com"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${sourcePage}-type`} className="brand-label">Tipo de imóvel</label>
            <select id={`${sourcePage}-type`} name="propertyType" className="brand-input mt-2">
              <option value="">Selecione</option>
              <option value="Apartamento">Apartamento</option>
              <option value="Casa em condomínio">Casa em condomínio</option>
              <option value="Lançamento">Lançamento</option>
              <option value="Refúgio na serra">Refúgio na serra (Campo Alegre)</option>
              <option value="Casa ou apartamento na praia">Na praia (Litoral Norte SC)</option>
              <option value="Investimento">Investimento</option>
            </select>
          </div>
          <div>
            <label htmlFor={`${sourcePage}-band`} className="brand-label">Faixa de investimento</label>
            <select id={`${sourcePage}-band`} name="investmentBand" className="brand-input mt-2">
              <option value="">Selecione</option>
              <option value="Até R$ 800 mil">Até R$ 800 mil</option>
              <option value="R$ 800 mil a R$ 1,5 mi">R$ 800 mil a R$ 1,5 mi</option>
              <option value="R$ 1,5 mi a R$ 3 mi">R$ 1,5 mi a R$ 3 mi</option>
              <option value="Acima de R$ 3 mi">Acima de R$ 3 mi</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={`${sourcePage}-msg`} className="brand-label">Conte um pouco do que você procura</label>
          <textarea
            id={`${sourcePage}-msg`}
            name="message"
            rows={4}
            className="brand-input mt-2 resize-y"
            placeholder="Rotina da família, bairro desejado, número de quartos, prazo..."
          />
        </div>

        {/* honeypot */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

        <button
          disabled={status === "sending"}
          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "sending" ? "Enviando..." : "Quero uma curadoria"}
        </button>

        {status === "error" && (
          <p role="alert" className="border-l-2 border-ouro bg-bege px-4 py-3 text-sm text-texto">
            {errorMessage}
          </p>
        )}

        <p className="text-xs leading-5 text-textoSuave">
          Seus dados são usados apenas para o atendimento da Geovana Oliveira.
        </p>
      </div>
    </form>
  );
}
