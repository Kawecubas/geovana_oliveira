import { MapPin, House, Wallet, Search } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { publicado } from "@/lib/retirados";
import { PropertyCard } from "./PropertyCard";
import { siteConfig } from "@/lib/site";
export const regions = siteConfig.regions;
const bands = [
  "Até R$ 1 milhão",
  "R$ 1 a 2 milhões",
  "R$ 2 a 3 milhões",
  "Acima de R$ 3 milhões",
];
export type Query = Record<string, string>;
export function inventory() {
  return prisma.property.findMany({
    where: publicado,
    include: { images: { orderBy: { order: "asc" }, take: 1 } },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
  });
}
type List = Awaited<ReturnType<typeof inventory>>;
const unique = (v: (string | null)[]) =>
  Array.from(new Set(v.filter((s): s is string => !!s))).sort();
export function SearchBar({
  list,
  q = {},
  full = false,
}: {
  list: List;
  q?: Query;
  full?: boolean;
}) {
  function select(
    name: string,
    label: string,
    options: string[],
    icon?: React.ReactNode,
  ) {
    return (
      <label key={name}>
        {icon}
        <select name={name} defaultValue={q[name] || ""} aria-label={label}>
          <option value="">{label}</option>
          {options.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <form action="/imoveis" className={full ? "filters" : "quick"}>
      {select("regiao", "Região", regions, <MapPin />)}
      {select(
        "tipo",
        "Tipo de imóvel",
        unique(list.map((p) => p.propertyType)),
        <House />,
      )}
      {select("valor", "Valor", bands, <Wallet />)}
      {full && (
        <>
          {select("cidade", "Cidade", unique(list.map((p) => p.city)))}
          {select("bairro", "Bairro", unique(list.map((p) => p.neighborhood)))}
          {select("categoria", "Estágio", unique(list.map((p) => p.category)))}
          {Object.entries({
            area: "Área mínima (m²)",
            bedrooms: "Quartos mín.",
            suites: "Suítes mín.",
            parkingSpaces: "Vagas mín.",
          }).map(([key, label]) => (
            <label key={key}>
              <input
                type="number"
                min="0"
                name={key}
                placeholder={label}
                aria-label={label}
                defaultValue={q[key]}
              />
            </label>
          ))}
          {select("ordem", "Relevância", [
            "Menor preço",
            "Maior preço",
            "Novidades",
          ])}
        </>
      )}
      <button className="olive">
        <Search size={18} />
        Buscar
      </button>
    </form>
  );
}
export function Cards({ list }: { list: List }) {
  return (
    <div className="cards">
      {list.map((p) => (
        <PropertyCard property={p} key={p.id} />
      ))}
    </div>
  );
}
export function filter(list: List, q: Query) {
  const index = bands.indexOf(q.valor);
  const result = list.filter((p) => {
    const price = Number(p.price);
    return (
      (!q.regiao ||
        (q.regiao === "Litoral Norte SC"
          ? /piçarras|penha|barra velha|navegantes|itajaí|camboriú|itapema|bombinhas|porto belo|itapoá|são francisco|barra do sul|litoral norte/i.test(
              p.city,
            )
          : p.city === q.regiao)) &&
      (!q.cidade || q.cidade === p.city) &&
      (!q.tipo || q.tipo === p.propertyType) &&
      (!q.bairro || q.bairro === p.neighborhood) &&
      (!q.categoria || q.categoria === p.category) &&
      (index < 0 ||
        (price > index * 1e6 && (index === 3 || price <= (index + 1) * 1e6))) &&
      (["area", "suites", "bedrooms", "parkingSpaces"] as const).every(
        (k) => (p[k] ?? 0) >= Number(q[k] || 0),
      )
    );
  });
  if (q.ordem === "Novidades")
    result.sort((a, b) => +b.createdAt - +a.createdAt);
  if (["Menor preço", "Maior preço"].includes(q.ordem))
    result.sort((a, b) =>
      !a.price
        ? Number(!!b.price)
        : !b.price
          ? -1
          : (Number(a.price) - Number(b.price)) *
            (q.ordem === "Menor preço" ? 1 : -1),
    );
  return result;
}
