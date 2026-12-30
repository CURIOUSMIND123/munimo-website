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
| The opening film, "Who is it for", the tenders band, the language wall | `build/pieces.mjs` (`opener`, `whoFor`, `tenderBand`, `langWall`) |
| **Railway tenders: the list itself** | `build/tenders-data.mjs` (rows, portals, `READ` = the day they were read) |
| Railway tender pages and the "how to apply" guide | `build/tenders.mjs` |
| Pages in Indian languages (`/hi/`, `/bn/`, `/as/`, `/or/`, `/ta/`, `/te/`, `/kn/`, `/ml/`, `/mr/`, `/gu/`, `/pa/`) | `build/languages.mjs` |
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

## Refreshing the tenders (once a week)

1. Open the public notices one by one, as a reader. No robot: IREPS forbids it in its robots file.
2. In `build/tenders-data.mjs` add the new rows and set `READ` to the day. Leave the closed ones in: the lists drop them, but
   each tender has its own page (`/tender/<number>.html`) and its number is still searched for.
   Two notices that disagree on a value: write 0, the page then says "in the paper".
   The file checks itself (links, dates, deposit against value, doubles) and stops the build if a row is wrong.
3. Build, share, push, then `node build/indexnow.mjs`. The build also writes the list as a sheet (`railway-tenders.csv`) and as a feed (`tenders.xml`).

A closed tender disappears by itself in the visitor's browser on the day after its last date (India time).
Every rule quoted on these pages has its source linked beside it. A figure without a source does not go on.

## Languages

The words were written by Claude and not yet read by a native speaker of each language. The product itself
speaks English, Hindi, Bengali and Assamese, and every language page says so. The build stops if the price
in `pricing-data.mjs` changes and the language pages still say the old one. The phone's own fonts are used.

## Pictures and films behind the pages (`assets/bg/`)

Free to use, from Pexels (no credit needed): films 29639924 (night train), 29639922 (yard), 29639910 (coach);
pictures 30439431, 29644171, 33675462, 15059760, 8273515, 34954625, 31902663, 33029453. No face can be recognised.
`assets/video/app.mp4` is the real worker app, recorded on made-up names. Films load only after the page is
ready, stop when off the screen, and do not load at all on data saver, 2G or "reduce motion".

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
