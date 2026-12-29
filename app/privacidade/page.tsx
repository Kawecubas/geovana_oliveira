import { getWhatsappUrl } from "@/lib/site";
export default function Privacy() {
  return (
    <main className="wrap showcase space-y-5">
      <h1>Privacidade</h1>
      <p>
        Usamos seu nome, contato e preferências para responder solicitações,
        organizar visitas e preparar seleções. O atendimento pode envolver
        nossos serviços de CRM, hospedagem, assistente de IA e WhatsApp. Evite
        enviar documentos ou dados sensíveis pelo chat.
      </p>
      <p>
        Os favoritos ficam neste navegador. Mapas e fotos externos podem receber
        dados de conexão ao carregar. Uma curadoria pode ser lida por quem tiver
        seu link. Compartilhe com cuidado.
      </p>
      <a
        className="olive"
        href={getWhatsappUrl(
          "Quero consultar, corrigir ou excluir meus dados.",
        )}
      >
        Solicitar acesso, correção ou exclusão
      </a>
    </main>
  );
}
