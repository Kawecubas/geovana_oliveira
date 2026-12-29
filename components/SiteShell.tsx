"use client";

import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsapp } from "@/components/FloatingWhatsapp";
import { AssistenteChat } from "@/components/AssistenteChat";
import type { Foco } from "@/lib/empreendimentos";

// Páginas de empreendimento têm layout próprio, com o assistente já focado em cada uma.
const landings: Record<string, Foco> = {
  "/lp-empreendimentos": "empreendimentos",
  "/ara-entre-jardins": "ara-entre-jardins",
  "/cidade-das-aguas": "cidade-das-aguas",
  "/paraiso-das-araucarias": "paraiso-das-araucarias",
};

export function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const foco = landings[pathname];

  if (foco) {
    return (
      <>
        {foco !== "empreendimentos" && <a
          href="/"
          style={{ bottom: "max(20px, env(safe-area-inset-bottom, 0px))", minHeight: 44, zIndex: 60 }}
          className="fixed left-5 inline-flex items-center gap-2 rounded-full border border-areia bg-begeClaro px-5 text-sm font-semibold text-cafe shadow-lg transition hover:bg-champagne"
          onClick={(event) => {
            if (!document.referrer || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            const previous = new URL(document.referrer);
            if (previous.origin === window.location.origin && previous.pathname !== pathname) {
              event.preventDefault();
              window.location.assign(previous.href);
            }
          }}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Voltar
        </a>}
        {children}
        <div className="font-sans">
          <AssistenteChat key={foco} foco={foco} />
        </div>
      </>
    );
  }

  if (pathname.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <div className="brand-site flex min-h-screen flex-col">
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
      <FloatingWhatsapp />
      <AssistenteChat />
    </div>
  );
}
