# munimo.online

The Munimo marketing site. Plain static HTML, served by GitHub Pages from `main`
at the custom domain in `CNAME`. No framework, no build step needed to *view* it.

## Editing the site

The `.html` files in the root are **generated**. Edit the source in `build/` and run:

```bash
node build/build.mjs      # rewrites every page, the redirects, sitemap.xml and robots.txt
```

| I want to change… | Edit |
| --- | --- |
| Header, footer, the enquiry form, the call-to-action band | `build/site.mjs` |
| Any page's words or screens | `build/pages.mjs` |
| The opening map's words, the Munimo AI questions, the Munimo Hand replay | `build/pieces.mjs` |
| The trains and sites on the opening map | `build/stage.mjs` (makes `assets/stage.json`), drawn by `assets/stage.js` |
| The small pages behind our posts (`/s/…`) | `build/share.mjs`, run it after `build.mjs` |
| Guides (one search question per page) | `build/guides.mjs` |
| Facts for AI assistants (`llms.txt`) | `build/llms.mjs` (built from the same prices) |
| Prices | `build/pricing-data.mjs` |
| Customer quotes (real people only) | `build/clients-data.mjs` |
| Colours, type, components | `assets/m.css` |
| Menu, pricing toggle, calculator, form sending | `assets/m.js` |

The enquiry form posts straight to `https://live.munimo.online/site-lead` (the Munimo
server); every enquiry appears in the Awdhex Control Center under **Leads**. Nothing
opens a mail app or WhatsApp. Old addresses (ownership, engines, clinic-erp, …) are
small redirect pages so old links keep working.

The old in-browser demo apps (web-app, lite-app, demos) were removed on 16 Dec 2026:
only what is real and available is on the site. Live demos are links from the
Control Center (live.munimo.online).

## Counting visitors

`assets/count.js` tells our own server which page was opened, where the visitor came from, and presses on
WhatsApp, call, email and film. No cookie, no name. The numbers are in the Control Center, *Growth agent*.
A link with `?from=g12` is one of the agent's own posts (number 12).

## Being found (Google and AI assistants)

- Every page carries one JSON-LD graph (organisation, page, breadcrumb, products with prices, FAQ).
- `robots.txt` allows every search and AI crawler by name; `llms.txt` / `llms-full.txt` are the facts.
- Guides answer one question each, answer first — add one per real question customers ask.
- After publishing: `node build/indexnow.mjs` tells Bing and others at once. Google: add the site
  in Search Console (owner's Google account) and submit `sitemap.xml`.
