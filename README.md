# @pxg-tools/voidmania-guide

Guia local, passo a passo e com spoilers, da Voidmania (Nightmare Rift) do PokeXGames: pré-requisitos, como conseguir o Voidmania Rift Crystal (capturas, Strange Ores, itens de giants, Black Star Pieces e crafts), a rift inteira (caminhos, orbes, contenção, Base Galáctica, Alakazam, Saturn, Distortion World e Giratina), recompensas, baús secretos, Turnback Cave e o estado atual segundo a comunidade.

Publicado em https://vitorluizc.github.io/pxg-voidmania-guide/ (GitHub Pages, deploy da pasta `public/` pelo workflow `.github/workflows/pages.yml` a cada push na `main`). Este repositório também é submódulo de `packages/voidmania-guide` no monorepo `pokexgames-tools`.

```bash
npm run start:voidmania   # no monorepo, na raiz; ou, aqui: node server.mjs [porta]. http://127.0.0.1:8082/
npm install               # só para os testes (puppeteer-core), fora do monorepo
npm test
```

- Dados em `public/data.mjs` (fases, etapas e blocos de spoiler tipados com JSDoc). O app só renderiza; para corrigir ou ampliar o conteúdo, edite esse arquivo e ajuste `UPDATED`.
- Cada etapa mostra o resumo e um `<details>` com o passo a passo detalhado. "Mostrar todos os spoilers" abre todos.
- Etiquetas `wiki` (wiki oficial, consultada em 06/12/2026) e `forum` (relato de jogador, pode estar desatualizado). Quando wiki e fórum divergem (tempo de espera após morrer, tentativas diárias, fenda a escolher depois de Saturn), o texto avisa e a wiki prevalece.
- Progresso (etapas marcadas e opção de spoilers) fica no `localStorage`, chave `pxg-tools:voidmania-guide:v1` (`{done: string[], reveal: boolean}`). Ids desconhecidos são descartados; "Limpar progresso" só apaga as marcações e pede confirmação.
- Sem dependências de runtime nem recursos remotos. As imagens e vídeos da wiki e do fórum não são embutidos: as rotas do Distortion World e os mapas ficam nos links de fonte.
- Servidor Node nativo, só em `127.0.0.1`, porta 8082 (argumento ou `PORT`), só GET/HEAD. `PUBLIC_DIR` troca a pasta servida.

Limitações conhecidas: as imagens dos caminhos do Distortion World (setas de cada passo) não estão no texto da wiki; baús do fórum têm coordenadas aproximadas; custos e disponibilidade de rifts variam por servidor e mudam rápido.
