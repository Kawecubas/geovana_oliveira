import { Photos } from "./Photos";
import { authorized } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { retirados } from "@/lib/retirados";
import { login, logout } from "./actions";
import { Editor, Copy, Picker } from "./controls";
import "./panel.css";
export const metadata = {
  title: "Painel | Geovana Oliveira",
  robots: { index: false, follow: false },
};
const tabs = {
  imoveis: "Imóveis",
  clientes: "Clientes",
  curadorias: "Curadorias",
  cases: "Cases",
  landings: "Landing pages",
};
export default async function Admin({
  searchParams: q,
}: {
  searchParams: Record<string, string>;
}) {
  const logo = (
    <a href="/">
      <img
        src="/brand/logo-horizontal.svg"
        alt="Geovana Oliveira"
        width="195"
      />
    </a>
  );
  if (!authorized())
    return (
      <main className="panel max-w-sm mx-auto py-24">
        <form action={login}>
          {logo}
          <h1>Área administrativa</h1>
          <label>
            Senha
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
            />
          </label>
          <button className="primary">Entrar</button>
          {!process.env.ADMIN_PASSWORD
            ? "Configure ADMIN_PASSWORD no servidor."
            : q.erro && "Senha incorreta."}
        </form>
      </main>
    );
  const tab = Object.hasOwn(tabs, q.aba)
    ? (q.aba as keyof typeof tabs)
    : "imoveis";
  const base = "/admin?aba=" + tab;
  const orderBy = { id: "desc" as const };
  const [properties, clients, stories, selections, landings] =
    await Promise.all([
      prisma.property.findMany({
        orderBy,
        include: { images: { orderBy: { order: "asc" } } },
      }),
      prisma.client.findMany({ orderBy }),
      prisma.story.findMany({ orderBy }),
      prisma.selection.findMany({
        orderBy,
        include: { client: true, items: { orderBy: { position: "asc" } } },
      }),
      prisma.landing.findMany({
        orderBy: [{ position: "asc" }, { id: "asc" }],
      }),
    ]);
  const rows = {
    imoveis: properties,
    clientes: clients,
    cases: stories,
    curadorias: selections,
    landings,
  }[tab];
  const id = Number(q.editar);
  const row = rows.find((x) => x.id === id);
  const cur = selections.find((x) => x.id === id);
  const prop = properties.find((x) => x.id === id);
  const values: Record<string, unknown> = { ...row };
  function field(
    name: string,
    label: string,
    type = "text",
    required = false,
    value = String(values[name] ?? ""),
  ) {
    return (
      <label key={name} className={type === "area" ? "col-span-full" : ""}>
        {label}
        {required ? " *" : ""}
        {type === "area" ? (
          <textarea
            name={name}
            required={required}
            defaultValue={value}
            rows={4}
          />
        ) : (
          <input
            name={name}
            type={type}
            min={type === "number" ? 0 : undefined}
            step={name === "price" ? 0.01 : undefined}
            required={required}
            defaultValue={value}
          />
        )}
      </label>
    );
  }
  const check = (name: string, label: string, on = !!values[name]) => (
    <label>
      <input type="checkbox" name={name} defaultChecked={on} /> {label}
    </label>
  );
  return (
    <main className="panel max-w-5xl mx-auto py-10">
      <header className="flex justify-between">
        {logo}
        <form action={logout}>
          <button>Sair</button>
        </form>
      </header>
      <nav>
        {Object.entries(tabs).map(([key, label]) => (
          <a
            key={key}
            className={tab === key ? "primary" : ""}
            href={"/admin?aba=" + key}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="flex justify-between items-center">
        <h1>
          {tabs[tab]} <small className="text-lg">({rows.length})</small>
        </h1>
        <a className="primary" href={q.editar ? base : base + "&editar=novo"}>
          {q.editar ? "Voltar" : "＋ Cadastrar"}
        </a>
      </div>
      {q.ok && <p role="status">Alterações salvas.</p>}
      {q.editar ? (
        row || q.editar === "novo" ? (
          <Editor>
            <input type="hidden" name="section" value={tab} />
            <input type="hidden" name="id" value={row?.id ?? ""} />
            {tab === "clientes" ? (
              <>
                {field("name", "Nome", "text", true)}
                {field("phone", "Telefone", "tel")}
                {field("email", "E-mail", "email")}
                {field("notes", "Anotações privadas", "area")}
              </>
            ) : (
              <>
                {field(
                  "title",
                  tab === "curadorias" ? "Título público da página" : "Título",
                  "text",
                  true,
                )}
                {tab === "landings" ? (
                  <>
                    {field("href", "Link da página ou seção", "text", true)}
                    {field(
                      "position",
                      "Ordem no menu (menor primeiro)",
                      "number",
                      true,
                      String(values.position ?? landings.length + 1),
                    )}
                    {check("published", "Exibir no menu Destaques")}
                    <p className="col-span-full">
                      Use um caminho do site, como /ara-entre-jardins, ou um
                      link HTTPS público. Esta opção controla o menu. A página
                      de destino continua disponível no endereço original.
                    </p>
                  </>
                ) : tab === "imoveis" ? (
                  <>
                    {field("propertyType", "Tipo", "text", true)}
                    <label>
                      Estágio ou categoria
                      <select name="category" defaultValue={prop?.category}>
                        {Array.from(
                          new Set([
                            "Pronto",
                            "Lançamento",
                            "Em construção",
                            "Revenda",
                            prop?.category,
                          ]),
                        )
                          .filter(Boolean)
                          .map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                      </select>
                    </label>
                    {field("city", "Cidade", "text", true)}
                    {field("neighborhood", "Bairro")}
                    {Object.entries({
                      price: "Preço em R$ (vazio para consulta)",
                      area: "Área em m²",
                      bedrooms: "Quartos",
                      suites: "Suítes",
                      parkingSpaces: "Vagas",
                      bathrooms: "Banheiros",
                    }).map(([k, l]) => field(k, l, "number"))}
                    {field("description", "Descrição e condições", "area")}
                    {field(
                      "highlights",
                      "Diferenciais e infraestrutura",
                      "area",
                    )}
                    <Photos initial={prop?.images.map((i) => i.url) ?? []} />
                    {check("isFeatured", "Destaque na página inicial")}
                    {check("isLuxury", "Alto padrão")}
                    {check(
                      "published",
                      "Disponível no catálogo",
                      prop?.status === "available",
                    )}
                  </>
                ) : tab === "cases" ? (
                  <>
                    {field("image", "URL HTTPS da foto")}
                    {field("body", "História para publicação", "area", true)}
                    {check("published", "Publicar na página inicial")}
                  </>
                ) : (
                  <>
                    <label>
                      Cliente *
                      <select
                        required
                        name="clientId"
                        defaultValue={cur?.clientId ?? q.cliente ?? ""}
                      >
                        <option value="">Selecione</option>
                        {clients.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    {cur?.legacyPath && (
                      <p className="col-span-full">
                        O link original mantém o mapa de escolas enquanto a
                        seleção original estiver intacta. Ao mudar a lista, a
                        ordem ou os comentários, ele abrirá a curadoria
                        personalizada por bairro.
                      </p>
                    )}
                    {field("message", "Apresentação pública", "area", true)}
                    <Picker
                      options={properties
                        .map((p) => ({
                          id: p.id,
                          label: [
                            p.title,
                            p.neighborhood,
                            p.city,
                            p.status !== "available"
                              ? "Indisponível (oculto)"
                              : "",
                          ]
                            .filter(Boolean)
                            .join(" · "),
                          note: cur?.items.find((i) => i.propertyId === p.id)
                            ?.note,
                        }))
                        .sort(
                          (a, b) =>
                            (cur?.items.find((i) => i.propertyId === a.id)
                              ?.position ?? Infinity) -
                            (cur?.items.find((i) => i.propertyId === b.id)
                              ?.position ?? Infinity),
                        )}
                    />
                    <p className="col-span-full">
                      Cadastre primeiro o cliente e pelo menos um imóvel.
                      Qualquer pessoa com o link ativo pode ver a apresentação,
                      os comentários e os imóveis disponíveis.
                    </p>
                    {check("published", "Ativar link")}
                    {cur &&
                      !cur.legacyPath &&
                      check("rotate", "Trocar link e invalidar o anterior")}
                  </>
                )}
              </>
            )}
            <div className="col-span-full">
              <button className="primary">Salvar</button>
              {row && !("legacyPath" in row && row.legacyPath) && (
                <button formNoValidate name="delete" className="text-red-800">
                  Excluir
                </button>
              )}
            </div>
          </Editor>
        ) : (
          <p>Registro não encontrado.</p>
        )
      ) : (
        <>
          {tab === "landings" && (
            <p>
              Marque “Exibir no menu Destaques” para mostrar um link no
              cabeçalho. Os links privados ficam em Curadorias.
            </p>
          )}
          {tab === "curadorias" && (
            <p className="mb-3">
              <a href="/imoveis-perto-de-escolas" target="_blank">
                Curadoria pública · Imóveis perto de escolas ↗
              </a>
              <a href="/curadoria-imobiliaria" target="_blank">
                Curadoria imobiliária ↗
              </a>
            </p>
          )}
          <form>
            <input type="hidden" name="aba" value={tab} />
            <input
              type="search"
              placeholder="Buscar pelo nome ou título e pressionar Enter"
              name="busca"
              defaultValue={q.busca}
            />
          </form>
          {!rows.length && <p>Nenhum registro ainda.</p>}
          {rows.map((x) => {
            const label =
              "name" in x
                ? x.name
                : "client" in x
                  ? x.client.name + " · " + x.title
                  : x.title;
            if (!label.toLowerCase().includes((q.busca || "").toLowerCase()))
              return null;
            const url =
              "href" in x
                ? x.href
                : "token" in x
                  ? (x.legacyPath ?? "/curadoria/" + x.token)
                  : "";
            return (
              <article key={x.id}>
                <div className="flex-1 min-w-48">
                  {label}
                  {"slug" in x && (
                    <small className="block">
                      {x.city} · {x.images.length} fotos
                    </small>
                  )}
                  <small className="block">
                    {"href" in x
                      ? (x.published
                          ? "Destaques · ordem " + x.position
                          : "Fora do menu") +
                        " · " +
                        x.href
                      : "published" in x
                        ? x.published
                          ? "Publicado"
                          : "Rascunho"
                        : "status" in x
                          ? retirados.includes(x.slug)
                            ? "Retirado do site"
                            : x.status === "available"
                            ? "Disponível"
                            : "Inativo"
                          : x.phone}
                  </small>
                </div>
                {"name" in x && (
                  <a href={"/admin?aba=curadorias&editar=novo&cliente=" + x.id}>
                    Criar curadoria
                  </a>
                )}
                {"legacyPath" in x && x.legacyPath && x.published && (
                  <a href={x.legacyPath + "/consulta-guiada"} target="_blank">
                    Consulta guiada
                  </a>
                )}
                {("href" in x || ("token" in x && x.published)) && (
                  <>
                    <a target="_blank" rel="noopener noreferrer" href={url}>
                      Abrir
                    </a>
                    <Copy url={url} />
                  </>
                )}
                <a href={base + "&editar=" + x.id}>Editar</a>
              </article>
            );
          })}
        </>
      )}
    </main>
  );
}
