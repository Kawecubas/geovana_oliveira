import Link from "next/link";

type PropertyImage = {
  url: string;
  alt: string | null;
  isCover: boolean;
};

type PropertyCardProps = {
  property: {
    title: string;
    slug: string;
    propertyType: string;
    category: string;
    city: string;
    neighborhood: string | null;
    price: any;
    area: number | null;
    bedrooms: number | null;
    suites: number | null;
    parkingSpaces: number | null;
    images: PropertyImage[];
  };
};

function formatPrice(price: any) {
  if (!price || Number(price) === 0) return "Valor sob consulta";

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(Number(price));
}

export function PropertyCard({ property }: PropertyCardProps) {
  const cover =
    property.images.find((image) => image.isCover) || property.images[0];

  const specs = [
    property.area ? `${property.area} m²` : null,
    property.bedrooms ? `${property.bedrooms} quartos` : null,
    property.suites ? `${property.suites} suítes` : null,
    property.parkingSpaces ? `${property.parkingSpaces} vagas` : null,
  ].filter(Boolean);

  return (
    <article className="group flex h-full flex-col bg-white">
      <Link href={`/imoveis/${property.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-bege">
        {cover?.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover.url}
            alt={cover.alt || property.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/simbolo.svg" alt="" className="h-14 w-auto opacity-40" />
          </div>
        )}
        <span className="absolute left-4 top-4 bg-begeClaro/95 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-oliva">
          {property.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col border border-t-0 border-areia p-6">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-ouro">
          {property.neighborhood ? `${property.neighborhood} · ` : ""}
          {property.city}
        </p>

        <h3 className="mt-3 text-2xl text-texto">{property.title}</h3>

        {specs.length > 0 && (
          <p className="mt-3 text-sm text-textoSuave">{specs.join("  ·  ")}</p>
        )}

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <p className="font-serif text-xl text-cafe">{formatPrice(property.price)}</p>
          <Link
            href={`/imoveis/${property.slug}`}
            className="text-[0.7rem] uppercase tracking-[0.2em] text-oliva underline decoration-areia underline-offset-[6px] transition hover:decoration-oliva"
          >
            Ver imóvel
          </Link>
        </div>
      </div>
    </article>
  );
}
