import { ContactLinks } from "@/components/ContactLinks";
import Link from "next/link";
import { getWhatsappUrl, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-oliva text-champagne">
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-16 sm:px-8 lg:px-10 lg:pb-12 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo-vertical-claro.svg"
              alt="Geovana Oliveira Curadoria Imobiliária"
              className="h-24 w-auto"
            />
            <p className="mt-8 max-w-sm font-serif text-xl italic leading-snug text-begeClaro/90">
              A corretora de confiança que acompanha sua família em cada fase da vida.
            </p>
            <ContactLinks />
          </div>

          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.3em] text-salvia">Navegação</p>
            <ul className="mt-5 grid gap-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-champagne/80 transition hover:text-begeClaro">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-4 border-t border-champagne/20 pt-4 text-sm">
              <Link href="/imoveis">Todos os imóveis</Link>
              <Link href="/privacidade">Privacidade</Link>
            </div>
          </div>

          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.3em] text-salvia">Onde atuo</p>
            <p className="mt-5 text-sm leading-7 text-champagne/80">
              {siteConfig.regions.map((region) => <span key={region} className="block">{region}</span>)}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={getWhatsappUrl("Olá, Geovana. Vim pelo site e gostaria de conversar.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light"
              >
                WhatsApp
              </a>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-champagne/20 pt-6 text-xs text-champagne/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Geovana Oliveira · Curadoria Imobiliária · CRECI 43844</p>
          <a href={"tel:+"+siteConfig.whatsappNumber}>+{siteConfig.whatsappNumber}</a><p>{siteConfig.instagramHandle}</p>
        </div>
      </div>
    </footer>
  );
}
