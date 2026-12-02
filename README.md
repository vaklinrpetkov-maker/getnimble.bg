# getnimble.bg

Homepage for Нимбъл ЕООД, built with Next.js as a static site.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for hosting

```bash
npm run build
```

This writes a plain static website to `out/`. You can:

- **Vercel:** import the repo; it detects Next.js and deploys automatically.
- **SuperHosting / any cPanel host:** upload the contents of `out/` to `public_html`.

## Where things are

The site exists in Bulgarian (`/`) and English (`/en/`). Both use the same components. Only the text differs.

| File | What it holds |
| --- | --- |
| `app/i18n.ts` | Languages, the address of every page in each language, and short interface texts (menu, buttons, form) |
| `app/content/home.ts` | All homepage text, one object per language |
| `app/components/HomePage.tsx` | The homepage layout |
| `app/(bg)/…/page.tsx`, `app/(en)/en/…/page.tsx` | The service pages. Each file holds only that page's text |
| `app/components/ServicePage.tsx` | Layout and structured data shared by the service pages |
| `app/components/SiteChrome.tsx`, `HeaderMenu.tsx` | Header, collapsible menu, language switch and footer |
| `app/components/RootShell.tsx` | The `<html>` shell, homepage title and description, company structured data |
| `app/components/ConsultDialog.tsx`, `public/contact.php` | The consultation form and the script that emails it |
| `app/components/og.tsx`, `app/og/<lang>.png/route.tsx` | Social preview images, generated at build time |
| `app/globals.css` | Animations, menu, form and hover styles |
| `app/accent.ts` | The accent colour (`#7A2E24`); change it once to restyle every accent |
| `public/robots.txt`, `sitemap.xml`, `llms.txt`, `.htaccess` | Crawler rules, page list, summary for AI assistants, server rules |

## Adding a page

1. Add its address for both languages to `ROUTES` in `app/i18n.ts`.
2. Create the page file in `app/(bg)/` and in `app/(en)/en/`.
3. Add both addresses to `public/sitemap.xml` and `public/llms.txt`.

## Hidden until real content is ready

The client quote and case-study figures appear when `caseStudy.testimonial` is filled in for a language in `app/content/home.ts`. It is left out for now.

The four headline figures in `stats` in the same file are illustrative. Replace them with measured results.
