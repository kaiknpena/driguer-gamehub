# Driguer GameHub

Site estático responsivo para apresentar os projetos próprios da Driguer, com foco em navegação pelo iPhone.

## Publicar no GitHub Pages

1. Crie um repositório público chamado `driguer-gamehub` (ou outro nome).
2. Envie todos os arquivos e pastas deste projeto para a raiz do repositório.
3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde a publicação. O endereço será semelhante a `https://SEU-USUARIO.github.io/driguer-gamehub/`.

## Adicionar projetos

Edite `games.json`. Cada projeto é um objeto da lista. Campos:
- `id`: identificador único.
- `name`: nome exibido.
- `monogram`: letras exibidas na capa provisória.
- `category`: categoria curta.
- `status`: `available` ou `soon`.
- `version`: versão apresentada.
- `description` e `longDescription`: textos do projeto.
- `installNote`: informação exibida na página de detalhes.
- `productPage`: opcional; URL externa da página do projeto.

## Sobre a instalação de aplicativos iOS

Esta primeira versão é o catálogo da loja, não um mecanismo que ignora a assinatura do iOS. O botão de instalação nativo deve ser implementado somente depois de confirmar a modalidade de assinatura, provisionamento e distribuição do IPA. Hospedar um IPA no GitHub, por si só, não autoriza sua instalação em qualquer iPhone.

O `manifest.json` prepara metadados básicos para a experiência de adicionar o site à tela inicial. Isso instala um atalho web da loja, não o jogo nativo.

## Personalização

- Cores e layout: `css/style.css`
- Conteúdo e filtros: `js/app.js`
- Catálogo: `games.json`
- Ícone: `assets/icon.svg`
