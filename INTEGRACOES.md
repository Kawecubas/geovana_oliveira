# Integrações do site

## 1. Kommo CRM (leads)

Todos os formulários do site (`/api/leads`) enviam o contato para o Kommo:

- cria o **lead** com o **contato** vinculado (telefone e e-mail);
- se o telefone já existir no Kommo, reaproveita o contato existente;
- etiquetas: `site`, `site:<página>`, `utm:<origem>` e as de `KOMMO_TAGS`;
- uma **nota** no lead com tudo o que a pessoa preencheu + UTMs / gclid / fbclid;
- o lead também é gravado no banco do site; se o banco estiver fora do ar, o
  envio para o Kommo continua acontecendo.

### Como configurar
1. No Kommo: **Configurações → Integrações → Criar integração** (integração privada).
2. Na aba **Chaves e escopos**, gere o **token de longa duração**.
3. Na Vercel (Settings → Environment Variables), preencha:
   `KOMMO_SUBDOMAIN`, `KOMMO_ACCESS_TOKEN` e, se quiser, `KOMMO_PIPELINE_ID` /
   `KOMMO_STATUS_ID` (IDs aparecem na URL do funil no Kommo).
4. Faça um novo deploy e envie um teste pelo formulário da página **Contato**.

## 2. Bitrix24 — Catálogo de Produtos (imóveis)

Conta: https://b24-1q6ovw.bitrix24.com.br — catálogo **"Catálogo de produtos do CRM"** (ID 15),
seção **Imóveis** (ID 3). Cada produto da seção vira um imóvel do site.

### Como cadastrar um imóvel no Bitrix24
CRM → Catálogo → seção **Imóveis** → Criar produto:

| No produto do Bitrix24                         | No site                                   |
|------------------------------------------------|-------------------------------------------|
| Nome                                           | Título do imóvel                          |
| Preço (preço base)                             | Valor (vazio = "Valor sob consulta")      |
| Descrição                                      | Texto da página do imóvel                 |
| Imagem principal + Imagem (galeria)            | Fotos (a primeira é a capa)               |
| Cidade · Bairro · Endereço · Tipo              | Localização e tipo                        |
| Área privativa · Quartos · Suítes · Banheiros · Vagas | Ficha técnica                      |
| Diferenciais (vários valores)                  | Lista de diferenciais                     |
| Status = Reservado/Vendido                     | Sai do site                               |
| Publicar no site = Não  ·  Ativo = Não         | Sai do site                               |
| Destaque no site = Sim                         | Aparece na página inicial                 |
| Lançamento = Sim / Alto padrão = Sim           | Aparece nas páginas Lançamentos / Alto padrão |

### Enviar os imóveis ao site (plano gratuito — botão de favoritos)
O plano atual do Bitrix24 não tem webhook de entrada, então o envio é feito por um
botão de favoritos que roda dentro do Bitrix24, com o seu login:

1. Na Vercel, crie a variável `BITRIX24_SYNC_SECRET` (uma senha sua) e faça o deploy.
2. Abra `https://geooliveiraimoveis.com.br/sincronizar-bitrix24`, digite a senha e
   arraste o botão **Enviar imóveis ao site** para a barra de favoritos.
3. Sempre que cadastrar ou alterar imóveis: abra o Bitrix24 e clique no favorito.
   O resultado (novos, atualizados, retirados) abre em uma nova aba.

As fotos ficam no CDN público do Bitrix24 (cdn.bitrix24.com.br) e são exibidas direto de lá.
Imóveis cadastrados direto no banco (sem vínculo com o Bitrix24) não são alterados.

### Se um dia assinar um plano com API (opcional)
Com um plano que tenha **webhook de entrada**, a sincronização pode ser automática:
preencha `BITRIX24_WEBHOOK_URL` (permissões catalog e crm). O `vercel.json` agenda uma
sincronização diária em `/api/bitrix24/sync`, e `/api/bitrix24/campos?secret=...` mostra
o mapeamento dos campos. O botão de favoritos continua funcionando nos dois modos.

## Grok no Assistente de Soluções

Configure XAI_API_KEY no arquivo .env.local ou nas variáveis do servidor e reinicie a aplicação. Na Vercel, faça um novo deploy após configurar a variável. XAI_MODEL permite escolher outro modelo disponível na conta. O chat do site e o dos empreendimentos passam a usar a xAI. Enquanto a chave estiver ausente, a aplicação usa a configuração existente da Groq.
