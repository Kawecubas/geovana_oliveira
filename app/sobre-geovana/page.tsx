import Link from "next/link";
import { CtaSection } from "@/components/CtaSection";
import { getWhatsappUrl } from "@/lib/site";

export const metadata = {
  title: "Sobre a Geovana Oliveira | Curadoria Imobiliária",
  description:
    "Mais de 18 anos no mercado imobiliário, com olhar criterioso e atendimento próximo em Joinville, Campo Alegre e Litoral Norte SC.",
};

const percebe = [
  { titulo: "Experiência", texto: "Conheço o mercado e sei orientar uma decisão importante." },
  { titulo: "Escuta", texto: "Entendo a rotina, as prioridades e os desejos da família." },
  { titulo: "Critério", texto: "Não apresento qualquer imóvel: seleciono o que realmente faz sentido." },
  { titulo: "Transparência", texto: "Mostro qualidades e limitações de cada opção, sem pressionar." },
  {
    titulo: "Comprometimento",
    texto: "Acompanho a compra e construo uma relação que continua nas próximas fases da vida.",
  },
];

const observo = [
  "Plantas, acabamentos, arquitetura e qualidade construtiva",
  "Por que imóveis parecidos têm valores diferentes",
  "Pontos positivos e também as ressalvas de cada imóvel",
  "Construtora, localização, rotina e potencial de valorização",
];

export default function Page() {
  return (
    <main className="bg-begeClaro text-texto">
      {/* Abertura */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-[1fr_0.9fr] lg:gap-20 lg:px-10 lg:py-24">
        <div>
          <p className="brand-eyebrow">Sobre a Geovana</p>
          <h1 className="mt-7 text-[2.1rem] text-cafe sm:text-5xl lg:text-[3.4rem]">
            Seleciono imóveis que fazem sentido para <em>você.</em>
          </h1>
          <p className="mt-7 text-base leading-8 text-textoSuave sm:text-lg">
            Sou Geovana Oliveira e atuo há mais de 18 anos no mercado imobiliário. Agora, em uma nova fase, minha marca
            traduz o que sempre guiou o meu trabalho: o cuidado com cada cliente e um olhar
            criterioso para encontrar as opções que realmente fazem sentido para cada pessoa.
          </p>
          <p className="mt-4 text-base leading-8 text-textoSuave sm:text-lg">
            Quero ser lembrada não apenas na hora de comprar um imóvel, mas sempre que surgir
            uma nova necessidade na sua família.
          </p>
          <a
            href={getWhatsappUrl("Olá, Geovana. Li sobre o seu trabalho e gostaria de conversar.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-9"
          >
            Conversar com a Geovana
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/fotos/geovana-retrato.webp"
            alt="Retrato de Geovana Oliveira"
            className="aspect-[4/5] w-full object-cover object-top"
            fetchPriority="high"
          />
          <p className="absolute -bottom-5 left-5 right-5 bg-oliva px-6 py-4 text-center font-serif text-lg italic text-begeClaro sm:left-auto sm:right-[-1.5rem] sm:max-w-[16rem] sm:text-left">
            Corretora de imóveis · CRECI 43844
          </p>
        </div>
      </section>

      {/* Posicionamento */}
      <section className="bg-oliva text-begeClaro">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 lg:py-24">
          <p className="brand-eyebrow brand-eyebrow-center justify-center text-salvia">Meu compromisso</p>
          <h2 className="mt-8 text-[1.6rem] leading-snug sm:text-4xl">
            A segurança de quem conhece o mercado, o <em>olhar</em> de quem sabe selecionar e a{" "}
            <em>proximidade</em> de quem se importa com a sua escolha.
          </h2>
        </div>
      </section>

      {/* O que você pode esperar */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <p className="brand-eyebrow">Para você confiar</p>
        <h2 className="mt-6 max-w-3xl text-3xl text-cafe sm:text-4xl lg:text-5xl">
          Cinco coisas que guiam cada <em>atendimento</em>
        </h2>
        <div className="mt-12 grid gap-px border border-areia bg-areia sm:grid-cols-2 lg:grid-cols-5">
          {percebe.map((item, index) => (
            <div key={item.titulo} className="bg-begeClaro p-7">
              <span className="font-serif text-xl italic text-ouro">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-2xl text-cafe">{item.titulo}</h3>
              <p className="mt-3 text-sm leading-7 text-textoSuave">{item.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Olhar */}
      <section className="bg-bege">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/fotos/sala-mar.webp"
            alt="Ambiente com vista para o mar"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover md:order-2"
          />
          <div>
            <p className="brand-eyebrow">Meu olhar</p>
            <h2 className="mt-6 text-3xl text-cafe sm:text-4xl">
              O que eu observo ao <em>conhecer</em> um imóvel
            </h2>
            <ul className="mt-8 divide-y divide-areia border-y border-areia">
              {observo.map((item) => (
                <li key={item} className="py-4 leading-7 text-textoSuave">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 leading-8 text-textoSuave">
              Atuo em Joinville, Campo Alegre e Litoral Norte SC. Em Joinville, meu foco está nos bairros América e Atiradores.
            </p>
            <Link href="/curadoria-imobiliaria" className="btn btn-outline-dark mt-8">
              Como funciona a curadoria
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
