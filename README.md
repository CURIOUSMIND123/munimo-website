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

The old in-browser demo apps (web-app, lite-app, demos) were removed on 16 Dec 2026:
only what is real and available is on the site. Live demos are links from the
Control Center (live.munimo.online).
