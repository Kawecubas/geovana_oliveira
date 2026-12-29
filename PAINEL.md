# Painel de Geovana Oliveira

Abra /admin e entre com a senha definida em ADMIN_PASSWORD. A sessão dura oito horas. Use Sair ao terminar.

## Preparar uma curadoria

1. Em Imóveis, confira os dados e marque Disponível no catálogo para cada opção que será compartilhada. Em Fotos do imóvel, selecione vários arquivos JPG, PNG ou WebP de até 25 MB cada. Aguarde o envio e confira as prévias. Use as setas para ordenar, Usar como capa para destacar uma foto e Remover para tirar uma imagem da galeria. A primeira será a capa. Também é possível adicionar links HTTPS. Salve o imóvel para confirmar. Use Destaque para priorizar a exibição na página inicial.
2. Em Clientes, cadastre a pessoa e salve. Telefone, e-mail e anotações permanecem internos.
3. Ao lado do nome, clique em Criar curadoria. Escreva o título e a apresentação como o cliente deve lê-los. Para personalizar, inclua o primeiro nome no título.
4. Busque os imóveis, adicione pelo sinal de mais, escreva seus comentários e use Subir para ordenar. Para guardar um rascunho, salve com Ativar link desligado.
5. Marque Ativar link e salve. Em Curadorias, confira em Abrir e use Copiar link. Qualquer pessoa com o link pode ver a página. Confira o domínio antes de enviar. Links de localhost ou 127.0.0.1 só funcionam no próprio computador.
6. Para suspender, edite e desmarque Ativar link. Para substituir um link compartilhado, marque Trocar link e salve. Retirar um imóvel do catálogo também o oculta das novas curadorias.

A consulta guiada usa os bairros dos imóveis selecionados. Distâncias aproximadas de escolas dependem das coordenadas do acervo original. A página pública de escolas mantém seu próprio acervo.

## Cases

Cadastre o título, a história e, se desejar, a URL da imagem. Marque Publicar na página inicial apenas para conteúdo autorizado.

## Ambiente

- Localmente, use npm run db:local e npm run dev -- --hostname 127.0.0.1 --port 3047. A senha local fica em .env.local. Não envie esse arquivo nem as credenciais ao repositório.
- Para produção, configure DATABASE_URL para PostgreSQL persistente e uma ADMIN_PASSWORD longa, aleatória e exclusiva no ambiente do servidor. Use HTTPS. Faça backup e revise a diferença do esquema Prisma antes de aplicar npm run db:push. Execute npm run build e publique pelo fluxo do projeto.
- O comando opcional node --env-file=.env prisma/importar-acervo.mjs usa Node 24 ou superior e importa o acervo de Joinville, os três empreendimentos, os links iniciais e a Curadoria Bianca. Ele preserva registros existentes com o mesmo slug. Verifique duplicatas com o CRM, preços, fotos e disponibilidade antes de usar em produção. A sincronização do Bitrix pode substituir edições em imóveis vinculados ao CRM.
Quando há fotos enviadas pelo painel, a galeria passa a ser administrada localmente. A sincronização do Bitrix continua atualizando os dados do imóvel e preserva essa galeria.
## Menu Destaques

Abra Landing pages, cadastre o título e o caminho de uma página existente ou um endereço HTTPS, informe a ordem, marque Exibir no menu Destaques e salve. O menor número vem primeiro. Para ocultar um link, desmarque a opção. Excluir o link não apaga a página. Atualize a página do site para ver a nova ordem.

Cidade das Águas e Paraíso das Araucárias têm links individuais para as galerias de /lp-empreendimentos. ARA Entre Jardins tem página própria. Os cartões na aba Imóveis são cadastros separados, inicialmente inativos. A edição de um anúncio não altera o conteúdo das páginas de campanha.

A Curadoria Bianca fica na aba Curadorias. O botão Ativar link controla a página original e a consulta guiada. A seleção original preserva o mapa escolar. Mudanças nos imóveis selecionados, na ordem ou nos comentários levam o visitante à versão personalizada com filtros por bairro.

