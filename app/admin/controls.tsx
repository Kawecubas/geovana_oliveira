"use client";
import { useState, useEffect } from "react";
import { UploadContext } from "./Photos";
import { save } from "./actions";
export function Editor({ children }: { children: React.ReactNode }) {
  const [uploading, setUploading] = useState(false);
  const [error, set] = useState(""),
    [busy, wait] = useState(false);
  return (
    <form
      className="edit"
      onSubmit={(e) => {
        if (uploading) e.preventDefault();
      }}
      action={async (f) => {
        if (
          f.has("delete") &&
          !confirm("Excluir este registro definitivamente?")
        )
          return;
        wait(true);
        try {
          set(await save(f));
        } finally {
          wait(false);
        }
      }}
    >
      <UploadContext.Provider value={setUploading}>
        <fieldset disabled={busy || uploading}>{children}</fieldset>
      </UploadContext.Provider>
      <p role="alert" className="text-red-800">
        {busy ? "Salvando…" : error}
      </p>
    </form>
  );
}
export function Copy({ url }: { url: string }) {
  const [label, set] = useState("Copiar link");
  return (
    <button
      onClick={async () => {
        const link = new URL(url, location.origin).href;
        try {
          await navigator.clipboard.writeText(link);
          set("Copiado!");
        } catch {
          prompt("Copie o link", link);
        }
      }}
    >
      {label}
    </button>
  );
}
export function Picker({
  options,
}: {
  options: { id: number; label: string; note?: string }[];
}) {
  const [ready, enable] = useState(false);
  useEffect(() => enable(true), []);
  const [selected, set] = useState(
    options.filter((o) => o.note !== undefined).map((o) => o.id),
  );
  const [query, search] = useState("");
  return (
    <div className="col-span-full">
      <strong>Imóveis selecionados · {selected.length}</strong>
      {selected.map((id, i) => (
        <div key={id} className="py-3 border-b border-areia">
          <input type="hidden" name="property" value={id} />
          {i + 1}. {options.find((o) => o.id === id)?.label}
          {i > 0 && (
            <button
              type="button"
              onClick={() => {
                const next = [...selected];
                next.splice(i, 1);
                next.splice(i - 1, 0, id);
                set(next);
              }}
            >
              ↑ Subir
            </button>
          )}
          <button
            type="button"
            onClick={() => set(selected.filter((n) => n !== id))}
          >
            Remover
          </button>
          <input
            name={"note" + id}
            aria-label={"Comentário " + (i + 1)}
            placeholder="Por que escolhi este imóvel para você"
            defaultValue={options.find((o) => o.id === id)?.note}
          />
        </div>
      ))}
      <input
        placeholder="Buscar por imóvel, cidade ou bairro"
        aria-label="Buscar imóvel"
        value={query}
        onChange={(e) => search(e.target.value)}
      />
      <div className="max-h-52 overflow-auto">
        {options
          .filter(
            (o) =>
              !selected.includes(o.id) &&
              o.label.toLowerCase().includes(query.toLowerCase()),
          )
          .map((o) => (
            <button
              disabled={!ready}
              type="button"
              className="block text-left"
              key={o.id}
              onClick={() => set([...selected, o.id])}
            >
              ＋ {o.label}
            </button>
          ))}
      </div>
    </div>
  );
}
