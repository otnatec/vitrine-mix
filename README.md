# Vitrine Mix

Site profissional de afiliados para o Mercado Livre, construído com [Astro](https://astro.build/) como site estático, rápido e pronto para SEO.

## Visão geral

- **Marca:** Vitrine Mix
- **Segmento:** vitrine multicategorias de produtos
- **Objetivo:** atrair visitantes e direcionar para o Mercado Livre via links de afiliado
- **Stack:** Astro + TypeScript + dados em JSON + CSS moderno

> **Importante:** os produtos incluídos são **exemplos/demonstração**. Substitua por produtos reais, com seus próprios links de afiliado, antes de divulgar.

## Estrutura do projeto

```text
.
├── public/
│   ├── images/
│   │   └── og-default.svg
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── ProductCard.astro
│   │   └── SeoHead.astro
│   ├── data/
│   │   ├── categories.json        # Categorias do site
│   │   └── products.json          # Produtos (cadastro/edição aqui)
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── busca/index.astro
│   │   ├── categoria/[slug].astro
│   │   ├── categorias/index.astro
│   │   ├── ofertas/index.astro
│   │   ├── produto/[slug].astro
│   │   ├── 404.astro
│   │   ├── aviso-de-afiliados.astro
│   │   ├── contato.astro
│   │   ├── index.astro
│   │   ├── politica-de-privacidade.astro
│   │   └── sobre.astro
│   ├── styles/
│   │   └── global.css
│   ├── utils/
│   │   ├── data.ts                # Carregamento/filtros/formatação
│   │   └── types.ts
│   └── env.d.ts
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Requisitos

- Node.js 18+ (recomendado 20+)
- npm

## Instalação e execução local

```bash
npm install
npm run dev
```

O site ficará disponível em `http://localhost:4321`.

### Outros comandos

```bash
npm run build     # Gera a versão estática em dist/
npm run preview   # Visualiza o build localmente
npm run check     # Checagem de tipos/diagnósticos Astro
```

## Como cadastrar e gerenciar produtos

Os produtos ficam em `src/data/products.json`. Cada produto deve ter:

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---:|---|
| `id` | string | sim | Identificador exclusivo (ex: `prod-001`) |
| `name` | string | sim | Nome do produto |
| `slug` | string | sim | URL amigável, única (ex: `fone-bluetooth-x`) |
| `category` | string | sim | Slug de categoria existente em `categories.json` |
| `description` | string | sim | Descrição resumida/honesta |
| `image` | string | sim | URL da imagem ou caminho local em `public/` |
| `priceCurrent` | number | sim | Preço atual (ex: `199.90`) |
| `priceOriginal` | number \| null | não | Preço anterior; use `null` se não houver |
| `affiliateLink` | string | sim | **Seu link de afiliado do Mercado Livre** |
| `active` | boolean | sim | `true` exibe, `false` oculta |
| `featured` | boolean | sim | `true` destaca na home |

### Exemplo

```json
{
  "id": "prod-001",
  "name": "Nome real do produto",
  "slug": "nome-real-do-produto",
  "category": "eletronicos-tecnologia",
  "description": "Descrição objetiva do produto.",
  "image": "https://.../imagem.jpg",
  "priceCurrent": 199.9,
  "priceOriginal": 249.9,
  "affiliateLink": "https://mercadolivre.com/sec/SEU_CODIGO",
  "active": true,
  "featured": false
}
```

### Cadastrar seu link de afiliado

1. Gere seu link no programa de afiliados do Mercado Livre.
2. Abra `src/data/products.json`.
3. Cole o link no campo `affiliateLink` do produto correspondente.
4. Salve e rode `npm run build` para validar.

**Nunca** invente preços, descontos, avaliações ou disponibilidade. O botão "Confira no Mercado Livre" usa exclusivamente o `affiliateLink` cadastrado.

## Como gerenciar categorias

Edite `src/data/categories.json`. Cada categoria precisa de `slug`, `name` e `description`. Ao criar uma categoria nova, use o mesmo `slug` no campo `category` dos produtos.

## Configurações importantes antes do deploy

1. **Domínio/URL:** atualize `site` em `astro.config.mjs` e `src/utils/data.ts`.
2. **Robots/Sitemap:** atualize a URL do sitemap em `public/robots.txt`.
3. **Contatos:** atualize e-mail/Instagram/WhatsApp em `src/utils/data.ts`.
4. **Políticas:** revise `politica-de-privacidade.astro` e `aviso-de-afiliados.astro` conforme sua operação.
5. **Produtos demo:** remova ou substitua os itens com `id` começando em `demo-`.

## Deploy gratuito

### Cloudflare Pages

1. Suba o projeto para um repositório Git (GitHub/GitLab).
2. No Cloudflare Dashboard, vá em **Workers & Pages > Create > Pages > Connect to Git**.
3. Selecione o repositório.
4. Configurações de build:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** defina `NODE_VERSION=20` (variável de ambiente) se necessário.
5. Deploy. A cada push, o site é atualizado.

### Netlify

1. Suba o projeto para um repositório Git.
2. No Netlify, **Add new site > Import an existing project**.
3. Configurações:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy. O formulário de contato já possui `data-netlify="true"`; ative Forms no painel se quiser receber envios.

## Domínio próprio

- **Cloudflare Pages:** Pages > seu projeto > Custom domains > adicione o domínio e siga os registros DNS indicados.
- **Netlify:** Site settings > Domain management > Add custom domain e configure DNS.
- Após apontar o domínio, atualize `site` em `astro.config.mjs`, `src/utils/data.ts` e `public/robots.txt`.

## Google Search Console

1. Acesse [Google Search Console](https://search.google.com/search-console).
2. Adicione a propriedade (domínio ou prefixo de URL).
3. Verifique a propriedade via DNS (recomendado) ou arquivo HTML.
4. Envie o sitemap: `https://seu-dominio.com/sitemap-index.xml`.
5. Use "Inspeção de URL" para solicitar indexação das páginas principais.

## SEO e qualidade incluídos

- Títulos/meta descriptions por página
- Canonical, Open Graph e Twitter Cards
- Sitemap XML (`@astrojs/sitemap`) e `robots.txt`
- JSON-LD: Organization, WebSite, BreadcrumbList e Product (quando aplicável)
- HTML semântico, breadcrumbs, links internos, imagens com `alt` e lazy loading
- Página 404 personalizada

## Observações sobre painel administrativo

Este projeto usa **gerenciamento por arquivo JSON** (`src/data/products.json`), que é simples, versionável e seguro para site estático. 

Se você quiser um painel administrativo com login, será necessário um backend/autenticação real (ex: CMS headless, Git-based CMS como Decap/Keystatic, ou backend próprio). **Não implemente autenticação apenas com senha no JavaScript do navegador** — isso não é seguro, pois o código fica exposto ao cliente.
