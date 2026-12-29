import { getWhatsappUrl } from "@/lib/site";

type CtaProps = {
  title?: string;
  description?: string;
};

export function CtaSection({
  title = "Você me conta o que procura. Eu cuido da sua busca.",
  description = "Atendimento direto, com escuta, critério e transparência — sem pressa e sem pressão.",
}: CtaProps) {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto grid max-w-7xl overflow-hidden bg-cafe text-begeClaro md:grid-cols-[1fr_0.6fr]">
        <div className="p-8 sm:p-12 lg:p-16">
          <p className="brand-eyebrow text-salvia">Atendimento personalizado</p>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-champagne/85 sm:text-lg">{description}</p>
          <a
            href={getWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light mt-9 w-full sm:w-auto"
          >
            Conversar no WhatsApp
          </a>
        </div>
        <div
          aria-hidden
          className="min-h-64 bg-cover bg-center md:min-h-full"
          style={{ backgroundImage: "url('/brand/fotos/janela-mar.webp')", backgroundPosition: "center 40%" }}
        />
      </div>
    </section>
  );
}
