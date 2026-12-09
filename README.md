# Palestra: Liara Store no meetup do Devin

Apresentação local com slides sobre a origem da Liara Store, o primeiro MVP, a migração de hospedagem e a evolução da vitrine. O fechamento mostra a operação atual, o papel da IA e os aprendizados do projeto.

Abra `apresentacao.html` em um navegador. Use **← / →**, **Page Up / Page Down** ou **Espaço** para navegar. Pressione **N** para ver ou esconder as notas de fala. Use o modo de tela cheia do navegador para apresentar. Para gerar PDF, use a função **Imprimir** do navegador e escolha **Salvar como PDF**; a versão de impressão coloca um slide por página.

O roteiro e a distribuição sugerida de tempo estão em `roteiro.md`. A pasta `assets/` precisa permanecer ao lado do HTML.

## Publicar na Vercel

A raiz do projeto da apresentação é `pr-artifacts/meetup-deck`. O arquivo `vercel.json` configura o site estático e abre a apresentação na página inicial. As imagens são servidas pela pasta `assets/`.

Para importar este repositório na Vercel, defina **Root Directory** como `pr-artifacts/meetup-deck`. Use **Framework Preset** como **Other**, **Build Command** vazio e **Output Directory** como `.`.

Para publicar pelo terminal, execute dentro da pasta da apresentação:

```powershell
npx vercel --prod
```

O arquivo `liara-store-meetup-deck.zip` contém a versão atual pronta para publicação. Extraia o pacote e execute o comando na pasta extraída. O pacote inclui a apresentação, as imagens utilizadas e a configuração da Vercel.

As notas de fala ficam no HTML e podem ser abertas com **N**. Ao publicar, elas também ficam acessíveis a quem abrir a apresentação.

Documentação da plataforma em [configuração de sites estáticos](https://vercel.com/docs/builds/configure-a-build) e [configuração do projeto](https://vercel.com/docs/project-configuration/vercel-json).

Os slides da história pessoal usam `assets/bottons-oracle.jpg` e `assets/max.jpg`. O slide de planejamento usa o desenho original em `assets/planejamento.png`, seguido da captura da sessão em `assets/sessao-do-devin.png`. A apresentação termina com o agradecimento, o QR code do Linktree (`assets/linktree-qr.png`) e a oferta com o QR code da loja (`assets/loja-qr.png`).

## Escopo factual

- A venda inicial na Oracle, a porta bolsinha, o encontro com Max, o planejamento sem IA e o uso dos créditos do Devin vêm do relato da Liara. A captura da sessão do Devin mostra o pedido para seguir a arquitetura da imagem fornecida e construir um MVP fullstack. O valor dos créditos e a data do encontro não foram informados.
- O histórico Git mostra 8 merges de branches `devin/` no frontend e 11 no backend, em `main`, entre 24/08 e 06/09/2026.
- A arquitetura foi conferida no código dos repositórios. As imagens de “A loja hoje” são capturas da vitrine e de uma página de produto em produção, feitas em 08/12/2026.
- A imagem da primeira home é uma reconstrução do commit `ed985f8`; os produtos vêm de uma captura posterior. As outras imagens são capturas locais preservadas no projeto.
- A implementação de SSR da home depende de um runtime de servidor. A documentação registra que o deploy estático não o executa.
- O resultado de SEO vem da auditoria local com Lighthouse mobile de 31/08/2026. O slide de Analytics descreve os eventos implementados em novembro, com consentimento e confirmação de compra PIX no backend.

## Fontes principais

- `liara-store-frontend-angular/README.md`, `src/app/app.routes.ts`, `mobile-ux-fixes.md`, `docs/ga4.md`, `docs/ssr-home.md`
- `liara-store-backend-node/README.md`, rotas em `src/modules/`
- Histórico Git de `main` em ambos os repositórios
- `AGENTS.md`, `agents/`, `qa-report.md`, `code-review-report.md`
- Capturas locais em `pr-artifacts/carousel/` e `pr-artifacts/home-timeline/`
