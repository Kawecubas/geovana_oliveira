import {
  inventory,
  filter,
  SearchBar,
  Cards,
  Query,
} from "@/components/Catalogo";
import { getWhatsappUrl } from "@/lib/site";
export const dynamic = "force-dynamic";
export const metadata = { title: "Imóveis à venda | Geovana Oliveira" };
export default async function Page({
  searchParams: q,
}: {
  searchParams: Query;
}) {
  const list = await inventory(),
    results = filter(list, q);
  return (
    <main className="showcase wrap">
      <h1>Imóveis à venda</h1>
      <SearchBar list={list} full q={q} />
      <div className="flex justify-between my-6">
        {results.length} resultado(s)<a href="/imoveis">Limpar filtros ×</a>
      </div>
      {results.length ? (
        <Cards list={results} />
      ) : (
        <p>
          Não encontrei imóveis com esses critérios. Experimente ampliar a busca
          ou{" "}
          <a className="underline" href={getWhatsappUrl()}>
            fale comigo pelo WhatsApp
          </a>
          .
        </p>
      )}
    </main>
  );
}
