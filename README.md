# Multi-Language Documentation Portal (Next.js)

High-performance documentation site built with Next.js App Router, featuring:

- Incremental Static Regeneration (ISR) for docs pages (`revalidate = 60`)
- Locale routing for `en`, `es`, `fr`, `de`
- Versioned docs (`v1`, `v2`, `v3`)
- Sidebar, TOC, code-copy, feedback widget, theme toggle, language switcher, version selector
- Client-side full-text search
- Swagger UI API reference from `public/openapi.json`
- Docker + docker-compose setup

## Tech Stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS
- `next-themes`
- `gray-matter`, `react-markdown`, `remark-gfm`
- `swagger-ui-react`

## Project Structure

- `_docs/{locale}/{version}/*.md` - Markdown documentation source
- `public/locales/{locale}/common.json` - UI translations
- `public/openapi.json` - OpenAPI 3.0 sample spec
- `src/app/[locale]/docs/[version]/[slug]/page.tsx` - localized docs route (ISR)
- `src/app/docs/[version]/[slug]/page.tsx` - default docs route (ISR)
- `src/app/api/search/route.ts` - search index endpoint
- `src/app/api-reference/page.tsx` - Swagger UI page

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open:

- `http://localhost:3000/en/docs/v1/introduction`
- `http://localhost:3000/es/docs/v1/introduction`
- `http://localhost:3000/fr/docs/v1/introduction`
- `http://localhost:3000/api-reference`

## Docker

Build and run with docker-compose:

```bash
docker-compose up --build -d
```

Then open `http://localhost:3000`.

## Environment Variables

Documented in `.env.example`:

- `NODE_ENV`
- `NEXT_PUBLIC_SITE_URL`

## Requirement Notes

- Docs pages are statically generated with ISR (`60s`) via `revalidate = 60`.
- Language routing is available under `/en`, `/es`, `/fr`, `/de`.
- Required `data-testid` attributes are implemented for all mandatory UI elements.
