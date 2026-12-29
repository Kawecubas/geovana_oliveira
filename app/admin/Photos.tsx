"use client";
import { createContext, useContext, useState } from "react";

export const UploadContext = createContext<(busy: boolean) => void>(() => {});

async function prepare(file: File) {
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 25 * 1024 * 1024
  )
    throw Error("Use JPG, PNG ou WebP de até 25 MB.");
  const image = await createImageBitmap(file).catch(() => {
    throw Error("Imagem ilegível.");
  });
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 2200 / Math.max(image.width, image.height));
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  for (const quality of [0.88, 0.72, 0.55]) {
    const blob = await new Promise<Blob | null>((done) =>
      canvas.toBlob(done, "image/jpeg", quality),
    );
    if (blob && blob.size <= 4 * 1024 * 1024) return blob;
  }
  throw Error("Reduza a resolução desta foto.");
}

export function Photos({ initial }: { initial: string[] }) {
  const [photos, set] = useState(initial),
    [links, edit] = useState(""),
    [status, report] = useState(""),
    [errors, warn] = useState<string[]>([]),
    [busy, wait] = useState(false);
  const lock = useContext(UploadContext);
  async function upload(files: File[]) {
    if (!files.length || busy) return;
    wait(true);
    lock(true);
    warn([]);
    let count = 0;
    try {
      for (const [i, file] of files.entries()) {
        report("Enviando " + (i + 1) + " de " + files.length + "…");
        try {
          const blob = await prepare(file);
          const res = await fetch("/admin/fotos", {
            method: "POST",
            body: blob,
          });
          if (!res.ok)
            throw Error(
              res.status === 401
                ? "Sessão expirada."
                : "Falha no envio. Tente novamente.",
            );
          const { url } = await res.json();
          set((old) => [...old, url]);
          count++;
        } catch (e) {
          warn((old) => [
            ...old,
            file.name +
              " · " +
              (e instanceof Error ? e.message : "Falha no envio."),
          ]);
        }
      }
    } finally {
      wait(false);
      lock(false);
      report(
        count +
          " de " +
          files.length +
          " foto(s) enviadas. Salve o imóvel para confirmar.",
      );
    }
  }
  function move(from: number, to: number) {
    const next = photos.slice();
    next.splice(to, 0, ...next.splice(from, 1));
    set(next);
  }
  return (
    <section className="col-span-full min-w-0">
      <h2 className="text-xl">Fotos do imóvel ({photos.length})</h2>
      <label className="block mt-3">
        Selecione uma ou várias fotos · JPG, PNG ou WebP até 25 MB cada
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          disabled={busy}
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            e.target.value = "";
            void upload(files);
          }}
        />
      </label>
      <p role="status">{status}</p>
      {errors.map((error, i) => (
        <p key={i} className="text-red-800" role="alert">
          {error}
        </p>
      ))}
      <div className="photo-grid">
        {photos.map((url, i) => (
          <div key={url + i}>
            <img
              src={url.startsWith("/fotos/") ? "/admin" + url : url}
              alt={"Foto " + (i + 1)}
              loading="lazy"
            />
            <div>
              {i === 0 ? (
                <strong>Capa</strong>
              ) : (
                <button type="button" onClick={() => move(i, 0)}>
                  Usar como capa
                </button>
              )}
            </div>
            <button
              type="button"
              disabled={!i}
              aria-label={"Mover foto " + (i + 1) + " para trás"}
              onClick={() => move(i, i - 1)}
            >
              ←
            </button>
            <button
              type="button"
              disabled={i === photos.length - 1}
              aria-label={"Mover foto " + (i + 1) + " para frente"}
              onClick={() => move(i, i + 1)}
            >
              →
            </button>
            <button
              type="button"
              className="text-red-800"
              onClick={() => set(photos.filter((_, j) => i !== j))}
            >
              Remover
            </button>
          </div>
        ))}
      </div>
      <details>
        <summary className="cursor-pointer">Adicionar fotos por link</summary>
        <label>
          Uma URL HTTPS por linha
          <textarea value={links} onChange={(e) => edit(e.target.value)} />
        </label>
        <button
          type="button"
          onClick={() => {
            set((old) => [...old, ...links.split(/\s+/).filter(Boolean)]);
            edit("");
          }}
        >
          Adicionar à galeria
        </button>
      </details>
      <input
        type="hidden"
        name="photos"
        value={[...photos, links].join("\n")}
      />
    </section>
  );
}
