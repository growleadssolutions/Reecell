# Catálogo Reecell — revisão local de 08/12/2026

## Atualização de imagens — 09/12/2026

### Ajuste da grade mobile

### Filtros de categoria

- Menu do catálogo substituído por Todos (padrão), Celulares, Tablets e Acessórios. Item “Retirada na loja” removido desse menu.
- Os filtros exibem apenas as seções correspondentes, com estado `aria-pressed` e contagem anunciada por região de status. Links existentes para categorias continuam revelando a seção correta.
- Navegador em 390 e 1440 px: Todos 33, Celulares 16, Tablets 4 e Acessórios 13; retorno a Todos aprovado; apenas um filtro ativo; sem overflow horizontal. Enter e Espaço acionam os filtros. Build e verificações aprovados; sem publicação.

- Duas colunas entre 360 e 1023 px; uma abaixo de 360 px; três no desktop. Cards mobile com título de 16 px e até duas linhas, armazenamento resumido, espaçamento compacto e botão “Consultar preço”. Mensagens e códigos do WhatsApp preservados.
- Aviso geral de imagens ilustrativas acima da grade de cada categoria. Seminovos continuam com aviso individual solicitando fotos da unidade.
- Navegador conferido em 320, 360, 390, 430, 768 e 1440 px: colunas corretas, sem overflow da página ou dos cards, botões com altura mínima de 44 px. Navegação por Tab entre CTAs com contorno de foco visível. Capturas: `artifacts/catalog-grid-390.png` e `artifacts/catalog-grid-1440.png`.
- Build, verificação geral e verificação do catálogo aprovados. Sem publicação.

- Os 33 cards agora têm imagens ilustrativas de catálogo, em 28 arquivos WebP locais de 640 × 480. Modelos repetidos compartilham o arquivo. O registro anterior sobre placeholders descreve a versão de 08/12 e foi superado por esta atualização.
- As duas planilhas foram relidas somente nas colunas de código e descrição. Preços e especificações existentes foram preservados; nenhum preço interno foi publicado.
- Busca no Google Imagens e pesquisa complementar na web; fontes de fabricante e varejistas registradas por código em `docs/catalogo-imagens-fontes.json`. Não são fotos das unidades da loja, nem confirmação de estoque ou de cor. A procedência está registrada; a busca não comprova licença comercial das fotos de terceiros.
- Cada card informa que a imagem é ilustrativa. Os seminovos pedem fotos da unidade pelo WhatsApp. As ambiguidades de memória/conectividade continuam pendentes.
- Arquivos conferidos em painel visual. Um resultado incorreto do Infinix Hot 30i foi descartado e substituído por imagem correspondente ao modelo.
- Build de 76 páginas, `npm.cmd run verify` e `node scripts/verify-product-catalog.mjs` aprovados. Navegador em 1440 × 1000 e 390 × 844: 33 imagens carregadas, nenhuma quebrada e nenhum overflow horizontal. Capturas: `artifacts/catalog-images-desktop.png` e `artifacts/catalog-images-mobile.png`.
- Sem commit, push ou deploy. Prévia local: http://localhost:4321/celulares-em-bombinhas/.

Prévia: http://localhost:4321/celulares-em-bombinhas/

Não existia `src/pages/celulares-em-bombinhas.astro` neste checkout. Página criada com BaseLayout, tokens, Button, WhatsAppCTA, FloatingWhatsApp e ContactEvents existentes. Navegação do cabeçalho e mensagens genéricas de WhatsApp adaptadas apenas nesta rota; links de assistência no rodapé preservados. Rota adicionada à lista do sitemap para futura publicação. Sem push, deploy ou ativação de campanha.

## Fontes e tratamento

- `C:\Users\gab\Downloads\produtos_2026-12-07-16-36-21.xls`: Worksheet, linhas 2–17, colunas A–B: 16 celulares.
- `C:\Users\gab\Downloads\Pasta Gabriel.xlsx`: Planilha1, linhas 1–20, colunas A–B (ignorando linhas vazias): 4 tablets e 13 acessórios. A primeira linha é produto, não cabeçalho.
- Leitura sem salvar ou modificar os arquivos. Preços não foram copiados para o catálogo, HTML, JSON-LD ou arquivos públicos. Não há Offer nem afirmação de estoque/pronta entrega.
- Códigos preservam zeros iniciais, removendo apenas tabulações no exportador XLS. Cores omitidas; códigos no card e na mensagem distinguem variantes visualmente iguais.
- “Usado” foi apresentado como “Seminovo (usado)”, sem alegação de revisão, garantia, bateria ou estado de conservação. RAM Plus aparece separada da RAM física.
- Nenhuma fotografia identificável dos produtos e com origem autorizada foi encontrada no projeto. Os 33 cards têm espaço neutro “Foto em breve”. Não se reutilizou a imagem ilustrativa de celulares de outro site.

## Pendências de produto

Todos os códigos abaixo precisam de foto autorizada e confirmação de estoque atual; as planilhas não têm coluna de estoque. Para 03839 e 11521, priorizar foto da unidade e confirmar conservação.

| Grupo | Códigos e modelos |
| --- | --- |
| Celulares Motorola | 03839 Moto E7; 09695 Moto G15; 11225 Moto G06 64 GB; 11226 Moto G06 128 GB; 11538 Moto G06 256 GB; 11539 Moto G67 |
| Celulares Xiaomi | 09281 Redmi 15C; 09731 Redmi Note 15; 10413 Poco X8 Pro |
| Celulares Samsung | 11170 e 11223 Galaxy A07; 11207, 11536 e 11537 Galaxy A17; 11208 Galaxy A27 |
| Celular Infinix | 11521 Hot 30i |
| Tablets | 09698 Galaxy Tab A9; 09699 Redmi Pad 2; NB414 Multi Minnie; NB412 Multi Kid |
| Acessórios Samsung | 11534 carregador 15 W com cabo; 11535 carregador 45 W com cabo |
| Acessórios Apple | 03145 carregador 20 W; 01889 EarPods Lightning; 05755 cabo USB-C 60 W |
| Acessórios Multilaser | CB168 carregador 20 W; WI452 cabo USB-C; WI443 cabo tipo C para USB; WI444 cabo Lightning para USB |
| Outros acessórios | 10460 Kaidi KD-671CC; 10863 JBL GO5; 11171 JBL Tune 530BT; 11232 HP DHE-8001 |

Confirmações específicas:

- **09281 e 11208:** descrições registram “8GB ROM 256GB RAM”. Armazenamento e RAM omitidos, com aviso de confirmação. LTE mantido literalmente no 09281; 5G somente onde escrito na fonte.
- **11207, 11536, 11537:** “4GB + 4GB PLUS ROM 128GB RAM”; armazenamento e RAM omitidos. Fonte não distingue 4G/5G, portanto essa versão também precisa de confirmação.
- **09698:** fonte não define Wi-Fi/4G/5G; conectividade omitida.
- **NB414, NB412:** condição não declarada, sinalizada no card. Condição dos acessórios também não foi inferida.
- Modelos como Galaxy A27, Moto G67, Poco X8 Pro e JBL GO5 foram transcritos da fonte, sem validar nomenclatura contra catálogo externo. Confirmar o SKU físico com a loja antes da campanha.

## Validação executada

- `npm.cmd run build`: 76 páginas, sucesso.
- `npm.cmd run verify`: canonical, robots, JSON-LD, links e âncoras aprovados.
- `node --test scripts/content-hash.test.mjs`: 28 testes aprovados.
- `node scripts/verify-product-catalog.mjs`: inventário dos códigos, mensagens no HTML final, campos públicos permitidos, variantes ambíguas, cores e placeholders.
- Chromium local: desktop 1440 × 1000 e larguras 768, 390 e 320; nenhum elemento do conteúdo ultrapassa a largura. Inspeção visual do hero desktop, hero mobile e card sem foto. Capturas em `artifacts/catalog-*.png` (ignoradas pelo Git).
- 38 links de WhatsApp (33 de produto e 5 gerais): número oficial validado, 33 mensagens comparadas integralmente com modelo/variante/código. Com navegação externa interceptada, zero eventos sem consentimento; um evento por clique após consentimento, mesmo repetindo o sinal de autorização; zero após revogação.
- Evento inclui `page_category: catalog`, `content_context` igual ao código do card e `button_position: catalog-phone`, `catalog-tablet` ou `catalog-accessory`.
- Emulação touch mobile: toque real no CTA 03839 gerou um único evento; menu oculta o botão flutuante; “Ver aparelhos” leva a `#aparelhos`.

## Validação pendente

- GTM Preview não estava aberto/conectado no navegador disponível. GTM externo bloqueado somente no navegador automatizado para evitar envio de dados de teste. Disparo no container, recepção no GA4/Google Ads e Consent Mode não foram comprovados.
- O projeto contém o receptor de `reecell:analytics-consent`, mas nenhum emissor/CMP local. Os testes dispararam o evento por simulação. É necessário validar a integração real de consentimento antes da campanha. Não foi acrescentado consentimento automático.
- Abertura no aplicativo WhatsApp de um celular físico e envio/recepção de mensagem não testados. Nenhuma mensagem enviada à loja.
- Imagens reais, estoque e ambiguidades acima dependem da loja. Endereço e horário foram reutilizados de `src/data/business.ts`.

## Arquivos alterados

- `src/pages/celulares-em-bombinhas.astro` (novo)
- `src/data/products.ts` (novo catálogo público sem preços)
- `src/components/conversion/ProductCard.astro` (novo)
- `src/components/conversion/WhatsAppCTA.astro`
- `src/components/conversion/FloatingWhatsApp.astro`
- `src/components/layout/Header.astro`
- `src/layouts/BaseLayout.astro`
- `src/data/site-pages.ts`
- `scripts/verify-product-catalog.mjs` (novo)
- `docs/catalogo-celulares-revisao.md` (este registro)

Servidor iniciado com `npm.cmd run dev -- --background`. Gerenciar com `npm.cmd run dev -- status`, `npm.cmd run dev -- logs` e `npm.cmd run dev -- stop`.
