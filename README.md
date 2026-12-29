# WNDU International website

A React 19 and TypeScript site, built with Vite.

## Run it

```bash
npm install
npm run dev      # local site, usually http://localhost:5173
npm test         # content and form tests
npm run build    # type check and production files in dist/
```

Node.js 22.12 or later is recommended.

## Where to make changes

| To change | Edit |
| --- | --- |
| Company name, menu and app store links | `src/content/site.ts` |
| Home page lists | `src/content/home.ts` |
| Products, heat figures, reference system | `src/content/products.ts` |
| Regions and projects | `src/content/projects.ts` |
| Certificates, warranties, safety | `src/content/assurance.ts` |
| Contacts, enquiry address, buyer questions | `src/content/contact.ts` |
| Brand colours, fonts and spacing | the top of `src/styles.css` |

## Quotation form

The form has no server. It validates the entries, then opens a completed email
to the address in `ENQUIRY_EMAIL` for the visitor to review and send.

## Hosting

`dist/` is a static site. The host must serve `index.html` for every path;
`vercel.json` already sets this for Vercel.

## Photographs

Both are free to use under the Unsplash License and shown in black and white
under a flat blue layer, set by `--photo-tint` in `src/styles.css`.

- `engineer-portrait.jpg`: Joseph Okon, unsplash.com/photos/hSD_Igxu4r0
- `trainee-technician.webp`: Sikwe Scarter, unsplash.com/photos/IH_9wWlo3UA

They illustrate the sector. The people shown are not WNDU staff.
The technician is cut out from the full-size original, with the black-and-white
treatment and blue layer already in the file. The engineer's file is 884 px wide.

## Brand

The logo files are `wnd-logo-black.svg` and `wnd-logo-white.svg` in `src/assets`.
The brand colours are black `#000000`, blue `#0183F3`, pale blue `#D9EDFF` and white.

The round pattern behind the key figures is an original drawing made by
`scripts/draw-curl-pattern.mjs`. Change `SEED` there for a new arrangement.
