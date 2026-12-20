# Company pages: team and manifesto

`/team` and `/manifesto` (and `/fr/...`), from the founder's sessions of 19–20 Dec 2026.

- Words: `src/i18n/company.ts` (English and French together). The team stays anonymous; open roles are as few as possible.
- Pages: `src/components/company/` (own header and footer), `src/pages/{,fr/}{team,manifesto}.astro`.
- Scripts: `src/scripts/company/`. three.js (bundled, no CDN) draws the heroes from flat layers with a light pass
  (`light.js`), the team cards (`cards.js`) and the manifesto's live plates and light (`mf-fx.js`).
- Media: `public/media/company/`. Each hero is a front layer (the people and their ground, `_L0`), three layers behind
  cut by depth (`_L1`–`_L3`) and the people's mask (`_N`). Cards and role figures come with a depth map (`_depth`).
  Masters were made with the image model the app uses (gpt-image-2.6-sunburst, quality max); their prompts and
  full-size originals are kept outside the repository.
- `docs/company-pool/`: the figure pool for future open roles (every team's style on a wide mix of people, faces hidden).
  Not served. To use one, copy it to `public/media/company/` at 1024×1536 with a depth map, and add its head and feet
  lines to `FIT` in `src/scripts/company/cards.js`.
