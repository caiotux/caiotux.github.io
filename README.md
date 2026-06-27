# personalsite

Landing page pessoal (Caio — ciclo de vida de software). Construída com
[Astro](https://astro.build) + TypeScript e publicada como **site estático** no
GitHub Pages via GitHub Actions.

## Estrutura

```
src/
  i18n/content.ts        # TODO o conteúdo (textos EN/PT + listas). Edite aqui.
  styles/global.css      # Estilos (classes; mesmo visual do original)
  layouts/Base.astro     # <html>/<head>, fontes, meta tags
  components/             # Uma seção por componente
    Nav · Hero · Lifecycle · About · Services · Stack · Contact · Footer
  pages/index.astro      # Monta a página + script do toggle EN/PT
.github/workflows/deploy.yml   # CI: build + deploy no GitHub Pages
_legacy/index.html       # Bundle antigo gerado (só referência; não é usado)
```

A página é renderizada em **inglês no servidor** (bom pra SEO e funciona sem
JavaScript). O botão **EN/PT** troca os textos no cliente, sem recarregar, lendo
de `src/i18n/content.ts`. A preferência fica salva no `localStorage`.

## Editar textos

Tudo em **`src/i18n/content.ts`**:

- Textos das duas línguas: objeto `CONTENT.en` / `CONTENT.pt`
- Listas (estágios, serviços): `stageList` / `serviceList`
- Stack de ferramentas (compartilhada): `STACK`
- **Número do WhatsApp:** constante `WHATSAPP_NUMBER` (formato internacional, só
  dígitos — ex.: `5511999998888`)

## Rodar localmente

Precisa de [Node.js](https://nodejs.org) 18+ (não é necessário para o deploy,
só para preview local):

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera /dist
npm run preview  # serve /dist localmente
```

## Deploy (GitHub Pages)

1. Faça push do projeto para um repositório no GitHub (branch `main`).
2. No repositório: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**.
3. Pronto. Cada push na `main` dispara `.github/workflows/deploy.yml`, que builda
   e publica automaticamente.

### Ajuste obrigatório em `astro.config.mjs`

- Troque `site` por `https://SEU_USUARIO.github.io`.
- Se o repositório **não** se chamar `SEU_USUARIO.github.io` (ou seja, é um
  "project page" servido em `/<nome-do-repo>`), **descomente** a linha `base`
  com o nome do repo (ex.: `base: "/personalsite"`), senão CSS e JS quebram.
