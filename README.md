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
| Prices | `build/pricing-data.mjs` |
| Customer quotes (real people only) | `build/clients-data.mjs` |
| Colours, type, components | `assets/m.css` |
| Menu, pricing toggle, calculator, form sending | `assets/m.js` |

The enquiry form posts straight to `https://live.munimo.online/site-lead` (the Munimo
server); every enquiry appears in the Awdhex Control Center under **Leads**. Nothing
opens a mail app or WhatsApp. Old addresses (ownership, engines, clinic-erp, …) are
small redirect pages so old links keep working.

## The live demos

`/web-app/` and `/lite-app/` are the **real applications**, running entirely in
the browser with no server behind them:

- `web-app/demo-data.js` — a snapshot of genuine API responses captured from a
  seeded demo company (58 operations, 226 calls).
- `web-app/demo-backend.js` — replays that snapshot and applies writes in memory,
  so a visitor who adds a payment sees balances move. Resets on reload.
- `web-app/erp-web.js` — the app's own bridge, patched at build time so its single
  `fetch` chokepoint routes to the demo backend.

To refresh the demo after the product changes, re-run the capture and rebuild
scripts against a locally running server (see the ERP repo), then commit the
regenerated `web-app/`.

Both are excluded in `robots.txt` so the app screens don't compete with the
marketing pages in search results. That does not affect the embeds.
