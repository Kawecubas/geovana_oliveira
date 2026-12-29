export type DadosCapa = {
  /** Bairro e cidade, exibidos sob o logo. */
  local: string;
  /** Características do imóvel; a primeira recebe o destaque no centro da lista. */
  itens: string[];
};

const contar = (n: number | null | undefined, um: string, varios: string) =>
  n ? `${n} ${n === 1 ? um : varios}` : null;

/** Monta a capa a partir dos dados do cadastro; campos vazios ficam de fora. */
export function dadosCapa(p: {
  local: string;
  area?: number | null;
  quartos?: number | null;
  suites?: number | null;
  vagas?: number | null;
  banheiros?: number | null;
}): DadosCapa {
  return {
    local: p.local,
    itens: [
      p.area ? `${p.area.toLocaleString("pt-BR")} m²` : null,
      contar(p.quartos, "quarto", "quartos"),
      contar(p.suites, "suíte", "suítes"),
      contar(p.vagas, "vaga", "vagas"),
      contar(p.banheiros, "banheiro", "banheiros"),
    ].filter((i): i is string => !!i),
  };
}

/** Primeira tela da galeria: foto nítida de um lado, foto desfocada com o resumo do outro. */
export function CapaImovel({
  foto,
  titulo,
  capa,
  aoVerFotos,
  aoFalhar,
}: {
  foto: string;
  titulo: string;
  capa: DadosCapa;
  aoVerFotos: () => void;
  aoFalhar: React.ReactEventHandler<HTMLImageElement>;
}) {
  const [destaque, ...resto] = capa.itens;
  const meio = Math.ceil(resto.length / 2);
  const lista = destaque ? [...resto.slice(0, meio), destaque, ...resto.slice(meio)] : [];

  return (
    <div className="capa-imovel">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="capa-foto" src={foto} alt={`${titulo} · capa`} onError={aoFalhar} />
      <div className="capa-painel">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="capa-fundo" src={foto} alt="" onError={aoFalhar} />
        <div className="capa-texto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="capa-logo" src="/brand/logo-vertical-claro.svg" alt="Geovana Oliveira" />
          <p className="capa-local">{capa.local}</p>
          <p className="capa-titulo">{titulo}</p>
          {!!lista.length && (
            <ul>
              {lista.map((item) => (
                <li key={item} className={item === destaque ? "capa-destaque" : undefined}>
                  {item}
                </li>
              ))}
            </ul>
          )}
          <button type="button" onClick={aoVerFotos}>
            Ver fotos
          </button>
        </div>
      </div>
    </div>
  );
}
