# AGENTS.md

The dressyou site (https://dressyouapp.com), built with Astro into a static `dist/`. No backend.

## Workflow

- `main` is production: Vercel builds and deploys every merge. Each pull request gets a Vercel preview, which is staging.
- Short-lived branches `<type>/<slug>` from `main`; squash-merged, so the PR title is the commit:
  `type(scope): subject`, lowercase, no trailing period, ≤ 72 characters. CI checks it.
- Comments only for the non-obvious why.

## Commands

```sh
npm ci                     # install (exact versions, lockfile)
npm run dev                # http://127.0.0.1:4321
npm run build              # dist/
npm run check              # astro check (TypeScript strict)
npm test                   # node:test over src/data and the built dist/ — build first
node scripts/shots.mjs <url> <outDir> <desktop|mobile> [reduce|noscript]   # real-time screenshots over CDP
node scripts/og-image.mjs  # regenerate the share images: public/og-image.jpg and, in public/og/, the manifesto's and one per information page
node scripts/manifesto-phone.mjs   # with npm run preview running: retake the manifesto's picture of the app
node scripts/indexnow.mjs [--all]   # tell Bing and the other IndexNow engines what changed (CI does it after each production deploy)
node scripts/brand.mjs <logo kit>   # regenerate the header wordmark and the footer's traced one (needs potrace)
```

## Layout

- `src/data/site.ts` — every image slot on the page, the site's name, tagline, description and store links.
- `src/components/` — one component per section, scoped CSS. `How.astro` draws the app's own screens in iOS points, 402 × 874 (`phone/`:
  the parts they share): when the app's change, change them too, then retake the manifesto's picture of them.
- `src/info/` — the pages people find by searching: the app's features, the about page and the guides, both languages side by side in one file each. Adding a page: the last section.
- `src/lib/schema.ts` — every page's JSON-LD.
- `src/motion/` — one GSAP module per section, started from `index.ts` under `gsap.matchMedia`.
- `src/assets/{people,feed,garments,company}/` — image masters; Astro serves AVIF/WebP at each slot's size.
- `src/assets/manifest.json` — where every master comes from: its model and prompt, or its shop and product. All are temporary.
- `public/` — served as-is: fonts with their OFL licences, icons, crawler files, the share images, the IndexNow key (`<key>.txt`).
- `tests/` — Node's built-in runner. No framework.

## Conventions

- Versions are exact in `package.json`; the lockfile is committed.
- No runtime request to a third-party origin: no CDN script, font or stylesheet.
- Without the `motion` class on `<html>` (reduced motion, or no JS) every section shows its end state, still.
- No `href="#"`: a link without a destination is not rendered.
- `/` opens in the browser's language (`vercel.json`). The footer, never the header, lists every language (`LANGS`, `LANG_NAMES` in
  `src/i18n/lang.ts`).
- A section on a dark ground says so with `data-tone="dark"`: the header reads it to choose its colours (`src/scripts/chrome.ts`).
- The information pages, the support page and the legal ones are white, with no dark block, and stand on two vertical lines,
  the page's edge and its middle (`src/styles/info.css`).

## Assets

- The logo mark is white on transparency. Anything that may sit on a light background (favicons,
  touch icons) needs the black plate baked in, or it disappears.
- The information pages' people (`look-*`) stand on one flat ground, the `--studio` token, so no frame shows around them.
  The hero's (`wall-*`) stand on soft papers of ten colours, in every style. They are fit, hold one of four calm poses and never smile.
  Everyone wears real products, named in the manifest. How they and the shops' garments are made: `tools/imagery/README.md`.
- Fonts are latin and latin-ext subsets. Keep each OFL licence beside its font.

## Metadata

`src/layouts/Base.astro` (head), `src/lib/schema.ts` (JSON-LD), `src/pages/sitemap.xml.ts` and `src/pages/llms.txt.ts`
read the canonical URL, the name, the tagline and the description from `src/data/site.ts` and `src/i18n/copy.ts`.
`public/site.webmanifest` repeats them by hand: if they change, change it too. `tests/page.test.mjs` checks they agree.

DressYou's own profiles elsewhere (App Store, Instagram, LinkedIn…) go in `PROFILES` in `src/data/site.ts` as they open:
search engines use them to tell this DressYou from others of the same name.

## Adding an information page

1. Copy a page of `src/info/` (a guide: `src/info/guides/`). One question a page, answered in its first 65 words, with
   only facts of the app’s first release. Sentence case, DressYou by its name, never "we".
2. List it in `src/info/index.ts`, its French address in `src/i18n/lang.ts`, any new picture's description in `src/info/alt.ts`.
   Its looks and its items are each of a clearly different style, from real shops.
3. `node scripts/og-image.mjs`, then build and test. The sitemap, llms.txt, the guides page and its feed follow by themselves.

Move `updated` when the words change, and only then: it is shown, and search engines read it.
