import Link from "next/link";
import { getWhatsappUrl } from "@/lib/site";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image = "/brand/fotos/interior-poltrona.webp",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-oliva text-begeClaro">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-[1.25fr_0.75fr]">
        <div className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
          <p className="brand-eyebrow text-salvia">{eyebrow}</p>
          <h1 className="mt-6 max-w-3xl text-[1.9rem] sm:text-4xl lg:text-[3.1rem]">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-champagne/90 sm:text-lg">
            {description}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={getWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              Falar com a Geovana
            </a>
            <Link href="/curadoria-imobiliaria" className="btn btn-outline text-begeClaro">
              Entender a curadoria
            </Link>
          </div>
        </div>

        <div
          aria-hidden
          className="hidden bg-cover bg-center lg:block"
          style={{ backgroundImage: `url('${image}')` }}
        />
      </div>
    </section>
  );
}
