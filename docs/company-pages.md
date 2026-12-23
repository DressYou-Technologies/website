# Company pages: team and manifesto

`/team`, `/manifesto` and one page per open role, `/team/<role>` (and `/fr/...`), from the founder's sessions of 19–20 Dec 2026.

**The team page is off for now** (founder, 2026-12-22): it is not built, and nothing links or lists it. `TEAM_ONLINE` in
`src/i18n/company.ts` brings it back whole: the page, its open roles, its links in the footer, the manifesto
and the about page, the sitemap and llms.txt.

- Words: `src/i18n/company.ts` (English and French together). The team stays anonymous; open roles are as few as possible.
- Pages: `src/components/company/`, `src/pages/{,fr/}manifesto.astro`, `src/pages/{,fr/}team/`. They share the
  site's header, waitlist, footer and Manrope titles (`src/layouts/Company.astro`); the team's night ground, pictures, light and
  words are its own (founder, 2026-12-22).
- The manifesto was made again for phones first (founder, 2026-12-23). It opens on one jacket in three states, written with
  the words of its product page, as cloth, then worn. Each state rises over the last while the jacket keeps its place, in CSS
  alone (`src/styles/company/manifesto.css`). Then six short chapters on white, and black silk to end on. The chapters are
  for reading (founder, 2026-12-23): a claim, one small still picture that shows it, a few lines. Nothing moves there, and no
  picture is wider than the words. Its pictures are in `MANIFESTO` (`src/data/site.ts`) and `src/assets/company/`
  (`tools/imagery/jacket.py`). The jacket's words are set by the script, so nothing reads a product page as the manifesto's
  own text. The return rate links its source.
- Roles: none is open (founder, 2026-12-22). The ones written so far wait in `TEAM_COPY`, `jobs`. To open one, add its `slug` to
  `OPEN` with the day it goes online: it gets its card, its own page, a place in the sitemap and a JobPosting, which Google's job
  search and job boards read. Take it out of `OPEN` the day it is filled: a posting left up for a closed job gets a site dropped
  from job search.
- Scripts: `src/scripts/company/`. three.js (bundled, no CDN) draws the heroes from flat layers with a light pass
  (`light.js`) and the team cards (`cards.js`). A hero takes some 80 MB once decoded, so `pictures.js` keeps the downloads
  and decodes only what is about to show, at half width on phones. The manifesto's silk (`silk.js`) draws only while it is on
  the screen.
- Media: `public/media/company/`. Each hero is a front layer (the people and their ground, `_L0`), three layers behind
  cut by depth (`_L1`–`_L3`) and the people's mask (`_N`). Cards and role figures come with a depth map (`_depth`).
  Masters were made with the image model the app uses (gpt-image-2.6-sunburst, quality max); their prompts and
  full-size originals are kept outside the repository.
- `docs/company-pool/`: the figure pool for future open roles (every team's style on a wide mix of people, faces hidden).
  Not served. To use one, copy it to `public/media/company/` at 1024×1536 with a depth map, and add its head and feet
  lines to `FIT` in `src/scripts/company/cards.js`.
