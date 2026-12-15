# Implementação SEO, GEO e AEO — ReeCell

Data: 15/12/2026. Escopo: revisão técnica de indexação e revisão editorial de cinco artigos existentes, com reforço do catálogo comercial. Implementação local para revisão, sem commit, push ou deploy. Skills aplicadas: `seo` e `ai-seo` (marketing).

## Resumo da análise

As cinco intenções já possuíam conteúdo equivalente. Nenhum artigo ou URL foi criado. Foram preservados slugs, permalinks, datas originais, canonicals, arquivos de imagens, mensagens e eventos dos CTAs. Os backlinks externos continuam apontando para as mesmas URLs; não foi feito inventário de backlinks nem consulta autenticada ao Search Console.

O padrão anterior colocava a meta description imediatamente após o H1, antes do corpo. O campo opcional `answerFirst` permite apresentar a resposta direta nesse ponto sem repetir a abertura no texto. Os cinco artigos receberam respostas de aproximadamente 40–60 palavras, causas, tabelas, testes seguros, condutas a evitar, critérios de assistência e FAQs visíveis. O layout utiliza `BlogPosting` (subtipo de Article) e mantém `BreadcrumbList`. Não foi adicionado FAQPage nem promessa de rich results ou citações por IA.

A autoria histórica de Gabriel Souza foi preservada conforme o arquivo de autor e o acervo WordPress já usados pelo projeto. Não foi inventado revisor técnico nem atribuída experiência profissional. `datePublished` permanece original e `dateModified` passou a 2026-12-15 nos cinco textos revisados. Os demais artigos conservam suas datas.

## Dados do Search Console e decisão editorial

Dados fornecidos pelo usuário; período, cliques, CTR, país, dispositivo e relação consulta–URL não foram informados. Impressões não equivalem a visitas e as consultas podem compartilhar impressões: não foram somadas como audiência única.

| Consulta fornecida | Impressões | Posição | Destino |
| --- | ---: | ---: | --- |
| celular desligando sozinho mesmo com carga o que fazer | 4.015 | 6,7 | A1 |
| celular desligando sozinho o que pode ser | 2.121 | 7,3 | A1 |
| tela trincada | 1.285 | 5,4 | A2 |
| celular carregando lentamente | 962 | 8,9 | A3 |
| porque o celular fica desligando sozinho | 710 | 8,5 | A1 |
| celular desligando sozinho mesmo com carga | 641 | 5,5 | A1 |
| alto falante do celular não funciona | 329 | 6,9 | A4 |
| loja de celular bombinhas | 63 | 3,0 | Catálogo |
| como fazer a camera do iphone parar de tremer | 2 | 3,0 | A5 |

| ID / decisão | URL preservada | Palavra-chave principal | Intenções secundárias |
| --- | --- | --- | --- |
| A1 — ATUALIZAR | /2026/06/08/celular-desligando-sozinho-bateria-sistema-placa/ | celular desligando sozinho mesmo com carga o que fazer | o que pode ser; por que fica desligando; por que desliga mesmo com carga |
| A2 — ATUALIZAR | /2026/06/08/tela-trincada-do-celular-posso-continuar-usando-ou-devo-trocar/ | tela trincada | continuar usando; vidro, display e touch; película; troca apenas do vidro |
| A3 — ATUALIZAR | /2026/06/15/celular-carregando-lentamente/ | celular carregando lentamente | cabo ou carregador; conector; temperatura; limite de carga |
| A4 — ATUALIZAR | /2026/06/16/alto-falante-ou-microfone-do-celular-nao-funciona/ | alto falante do celular não funciona | microfone; auricular; Bluetooth; software e hardware |
| A5 — EXPANDIR foco iPhone na URL equivalente | /2026/06/16/camera-do-celular-embacada-ou-tremendo/ | como fazer a camera do iphone parar de tremer | câmera embaçada; foco; estabilização; ímãs; outras marcas |
| Catálogo — REFORÇAR | /celulares-em-bombinhas/ | loja de celular em Bombinhas | celulares novos e seminovos; loja em Bombas; orçamento e retirada |

Prioridade comercial: A1–A4 concentram as maiores oportunidades informacionais fornecidas; A5 é uma expansão de uma página existente com somente duas impressões informadas, não uma justificativa para criar várias páginas de iPhone.

## Robots anterior e atual

O corpo público foi mantido exatamente igual:

```txt
User-agent: *
Allow: /

Sitemap: https://reecell.com.br/sitemap.xml
```

Foi acrescentado apenas um comentário de manutenção no código TypeScript. `/sitemap.xml` retornou 200 na produção; `/sitemap-index.xml` retornou 404 e não deve ser anunciado. O endpoint gera `dist/robots.txt` na raiz após o build. Não existem grupos específicos contraditórios, bloqueios administrativos no arquivo anterior ou restrições de treinamento que precisassem ser removidas. A política aberta existente foi preservada também para treinamento; não se adicionou um bloqueio de GPTBot ou ClaudeBot sem solicitação.

### Funções verificadas em documentação oficial

| Agente | Finalidade documentada |
| --- | --- |
| Googlebot | Rastreamento para a Pesquisa Google |
| Bingbot | Rastreamento do Bing, seguindo robots.txt |
| OAI-SearchBot | Descoberta para resultados de pesquisa do ChatGPT |
| ChatGPT-User | Acessos solicitados pelo usuário; não é rastreamento automático de pesquisa |
| PerplexityBot | Descoberta e links nos resultados da Perplexity; separado de treinamento |
| Perplexity-User | Busca de páginas a pedido do usuário |
| Claude-SearchBot | Rastreamento voltado à qualidade dos resultados de pesquisa |
| Claude-User | Acessos a páginas a pedido do usuário |

Fontes oficiais consultadas: [Google](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers), [Bing](https://www.bing.com/webmasters/help/how-to-report-an-issue-with-bingbot-25c19802), [OpenAI](https://developers.openai.com/api/docs/bots), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) e [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).

GPTBot e ClaudeBot têm finalidade de treinamento distinta. Google-Extended é um controle separado do Googlebot. OpenAI e Perplexity informam que acessos iniciados por usuários podem não seguir robots.txt da mesma forma que crawlers automáticos. Portanto, robots.txt aberto permite o rastreamento, mas não garante busca, citação ou recomendação.

## Indexação, hospedagem e evidência pública

- Confirmado: build estático sem middleware; nenhuma regra local por User-Agent ou X-Robots-Tag bloqueando páginas públicas foi encontrada. As regras existentes de redirecionamento em `vercel.json` foram preservadas.
- Confirmado: todas as 77 URLs finais indexáveis do contrato local estão no sitemap, com canonical próprio. A página 404 permanece fora e com noindex. Rascunhos não entram no sitemap.
- Confirmado: o artigo A1 público retornou 200 para requisições com cada um dos oito User-Agents, `index, follow`, canonical correto e sem X-Robots-Tag. Evidência: `seo-geo-aeo-public-check.json`.
- Limite: essas requisições simulam nomes de agentes, não IPs autenticados de crawlers. Não provam ausência de bloqueios geográficos, por IP, reputação ou taxa em toda a CDN.
- Não confirmado: firewall privado da Vercel. A busca pelo projeto `reecell`, inclusive no único time disponível ao conector, não retornou projetos. Nenhuma regra remota foi alterada.
- Produção tinha 75 URLs no sitemap; build local tem 77. As duas rotas locais de novos/seminovos já existiam como alterações pendentes antes deste trabalho. Não são artigos criados nesta implementação. A publicação das alterações permanece pendente.

## Clusters e links internos adicionados

Todos os links abaixo estão no corpo estático, além da navegação e dos CTAs existentes:

| Origem | Destinos contextuais |
| --- | --- |
| A1: bateria e desligamento | troca de bateria; conserto; artigo de superaquecimento; A3 |
| A2: tela e display | troca de tela; artigos de manchas/linhas e touch sem resposta |
| A3: carregamento e conector | conserto; troca de bateria; artigo de conector com defeito; A1 |
| A4: áudio | conserto; artigo sobre celular na água; A5 |
| A5: câmera e estabilização | conserto; artigo sobre celular na água; A4 |
| Guias da categoria Compras em Bombinhas | catálogo `/celulares-em-bombinhas/`, por curadoria compartilhada |

As URLs completas dos links adicionados por artigo estão em `seo-geo-aeo-validation.json`. Não há página comercial exclusiva de áudio ou câmera no projeto; seus textos levam à página geral de diagnóstico. Nenhum serviço específico, prazo, preço ou estoque foi inventado.

O catálogo recebeu title comercial e abertura com loja em Bombinhas, bairro Bombas, consulta dos aparelhos e orçamento no WhatsApp. Seu H1 visual e suas condições comerciais existentes foram mantidos. Fotos, filtros, códigos de produto, links de orçamento e eventos não foram substituídos.

### Possíveis conflitos de intenção

- O guia `/2026/11/26/onde-comprar-celular-em-bombinhas/` e o artigo histórico de melhores lojas podem compartilhar consultas comerciais com o catálogo. Foram preservados; os guias de compra agora encaminham ao catálogo. Confirmar no GSC a distribuição de consultas por página antes de qualquer consolidação adicional.
- A1 mantém foco em desligamentos; o artigo de bateria cobre sinais de desgaste e a página de serviço atende orçamento. O mesmo princípio separa A3 do artigo específico de conector.
- A2 cobre risco de uso com trinca; artigos de touch e manchas aprofundam sintomas distintos.
- A4 conserva a explicação de microfone e A5 conserva embaçamento e outras marcas. Assim, as novas prioridades não eliminam completamente as intenções históricas mais amplas.

## Arquivos modificados nesta implementação

- Cinco Markdown em `src/content/blog/`, identificados pela tabela A1–A5.
- `src/content.config.ts`: campo opcional de resposta inicial.
- `src/layouts/BlogLayout.astro`: resposta logo após o H1 e BlogPosting em todos os artigos.
- `src/pages/robots.txt.ts`: comentário explicativo, sem mudar o corpo servido.
- `src/components/conversion/CatalogPage.astro`: title e abertura comerciais sobre o catálogo já existente localmente.
- `src/data/editorial.ts`: destino comercial dos guias de compra.
- `scripts/verify-seo-migration.mjs`: revisões explícitas com hashes anterior e atual; não removeu a proteção dos demais conteúdos.
- `scripts/verify-optimization.mjs`: títulos autorizados, nomenclatura do relatório e suporte a BlogPosting.
- `scripts/verify-local-commerce.mjs` e `scripts/test-migration.mjs`: validação do tipo semântico BlogPosting.
- `scripts/content-hash.test.mjs`: considera as cinco revisões autorizadas, validando também os hashes históricos e rejeitando alterações adicionais.
- Novo `scripts/verify-seo-geo-aeo.mjs`: validação dos cinco artigos e robots.
- Novos `docs/seo-geo-aeo-revisions.json`, `docs/seo-geo-aeo-validation.json`, `docs/seo-geo-aeo-public-check.json` e este relatório.
- Relatórios existentes regenerados pelos testes: `docs/otimizacao-2026-11-25/validation.json`, `docs/seo-comercial-2026-11-26/articles.json`, `docs/seo-migration/http-contract-validation.json`, `docs/seo-migration/local-validation.json`.

Já havia alterações locais em roteamento, catálogo/sitelinks, Footer, BaseLayout, componentes de WhatsApp, verificadores e Vercel ao iniciar. Foram preservadas; o diff total do workspace não representa somente esta implementação. `docs/seo-migration/content-baseline.json` e a captura histórica de títulos públicos não foram reescritos: o manifesto de revisões documenta as cinco exceções exatas.

## Validação e problemas encontrados

| Verificação | Resultado |
| --- | --- |
| Astro build | 78 páginas HTML; saída estática; robots.txt e sitemap.xml na raiz |
| `npm.cmd run verify` | Canonicals, robots, JSON-LD, links, âncoras, fontes e integrações aprovados |
| `npm.cmd run verify:seo` | 77 URLs finais no sitemap; 28 hashes validados, dos quais cinco são revisões explícitas |
| `npm.cmd run verify:optimization` | 77 títulos únicos; 23 autorias históricas; cinco autorias organizacionais; zero páginas órfãs |
| `npm.cmd run test:seo:http` | 203 verificações do contrato HTTP local; não é prova de Vercel |
| `npm.cmd run test:migration` | Aprovado após atualizar a asserção de Article para BlogPosting; fixtures removidas e build final limpo |
| `node --test scripts/content-hash.test.mjs` | 28 verificações de integridade, preservando a referência histórica e reconhecendo somente as cinco revisões autorizadas |
| `git diff --check` | Sem erros de whitespace |
| `node scripts/verify-blog-editorial.mjs` | 36 artigos com imagens locais e CTAs contextuais |
| `node scripts/verify-local-commerce.mjs` | Cinco guias comerciais com metadados, autoria e CTAs válidos |
| `node scripts/verify-product-catalog.mjs` | 33 códigos, filtros, condições, CTAs e quatro âncoras válidos |
| `node scripts/verify-seo-geo-aeo.mjs` | Cinco artigos com resposta após H1, datas, fontes, imagens, links, autoria e JSON-LD válidos |

O teste de migração inicialmente esperava literalmente Article e falhou após a alteração semântica para BlogPosting. A asserção foi atualizada para BlogPosting, mantendo as verificações de permalink, datas, canonical, rascunhos e limpeza de fixtures. O teste de integridade continua aceitando somente diferenças de CRLF/LF e revisões explicitamente registradas.

O teste unitário de hashes também identificou inicialmente os cinco textos como alterações da versão histórica. Foi integrado ao mesmo manifesto de revisões, sem regravar o baseline original; continua verificando a identidade do hash anterior e rejeitando qualquer nova edição fora do hash revisado.

Não foram adicionados scripts de frontend nem bibliotecas; estilos e identidade visual permanecem os existentes. Não houve medição de Core Web Vitals, teste visual responsivo ou confirmação de recebimento de eventos no GA4 nesta tarefa. A validação de dados estruturados é local e não constitui aprovação de rich results pelo Google.

## Referências técnicas dos artigos

As fontes aparecem junto às orientações correspondentes no HTML: Apple sobre [bateria](https://support.apple.com/pt-br/101575), [segurança e vidro danificado](https://support.apple.com/pt-br/guide/iphone/iph301fc905/ios), [velocidade de carga](https://support.apple.com/pt-br/120619), [falhas na carga](https://support.apple.com/pt-br/108805), [áudio](https://support.apple.com/pt-br/118432), [ímãs](https://support.apple.com/pt-br/102434), [câmera](https://support.apple.com/pt-br/102514) e [vibrações](https://support.apple.com/pt-br/102175); Google sobre [reinicializações no Android](https://support.google.com/android/answer/7664448?hl=pt-BR). Orientações de iPhone foram identificadas como específicas da plataforma. Consultadas também as documentações Astro de componentes e content collections antes das alterações.

## URLs para solicitar novo rastreamento após publicação aprovada

1. https://reecell.com.br/2026/06/08/celular-desligando-sozinho-bateria-sistema-placa/
2. https://reecell.com.br/2026/06/08/tela-trincada-do-celular-posso-continuar-usando-ou-devo-trocar/
3. https://reecell.com.br/2026/06/15/celular-carregando-lentamente/
4. https://reecell.com.br/2026/06/16/alto-falante-ou-microfone-do-celular-nao-funciona/
5. https://reecell.com.br/2026/06/16/camera-do-celular-embacada-ou-tremendo/
6. https://reecell.com.br/celulares-em-bombinhas/

Depois da publicação, conferir HTML e headers públicos dessas URLs, o sitemap e o acesso real dos crawlers nos logs. Solicitar indexação pela inspeção de URL; acompanhar consultas por página, cliques, CTR e posição em períodos comparáveis. Nenhum pedido de indexação foi enviado nesta tarefa e nenhum aumento de tráfego ou citação foi presumido.
