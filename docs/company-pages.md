# Company pages: team and manifesto

`/team`, `/manifesto` and one page per open role, `/team/<role>` (and `/fr/...`), from the founder's sessions of 19–20 Dec 2026.

**The team page is off for now** (founder, 2026-12-22): it is not built, and nothing links or lists it. `TEAM_ONLINE` in
`src/i18n/company.ts` brings it back whole: the page, its open roles, its links in the footer and the about page, the sitemap
and llms.txt.

- Words: `src/i18n/company.ts` (English and French together). The team stays anonymous; open roles are as few as possible.
- Pages: `src/components/company/`, `src/pages/{,fr/}manifesto.astro`, `src/pages/{,fr/}team/`. They have the site's header,
  waitlist, footer and Manrope titles. The team's night ground (`src/layouts/Company.astro`), pictures, light and words are its
  own (founder, 2026-12-22).
- The manifesto says the mission in plain words: elegant, simple, nothing that takes the whole screen, no grid, and not a
  letter, so no greeting, date or signature (founder, 2026-12-23). One narrow column on white, as wide as the header's plate.
  Its pictures show DressYou and nothing else: a jumper as its shop shows it, then the same one on someone, on the app's
  try-on screen (`MANIFESTO` in `src/data/site.ts`). Nothing moves and nothing waits for a script. The return rate links its source.
- Roles: none is open (founder, 2026-12-22). The ones written so far wait in `TEAM_COPY`, `jobs`. To open one, add its `slug` to
  `OPEN` with the day it goes online: it gets its card, its own page, a place in the sitemap and a JobPosting, which Google's job
  search and job boards read. Take it out of `OPEN` the day it is filled: a posting left up for a closed job gets a site dropped
  from job search.
- Scripts: `src/scripts/company/`. three.js (bundled, no CDN) draws the heroes from flat layers with a light pass
  (`light.js`) and the team cards (`cards.js`). A hero takes some 80 MB once decoded, so `pictures.js` keeps the downloads
  and decodes only what is about to show, at half width on phones.
- Media: `public/media/company/`. Each hero is a front layer (the people and their ground, `_L0`), three layers behind
  cut by depth (`_L1`–`_L3`) and the people's mask (`_N`). Cards and role figures come with a depth map (`_depth`).
  Masters were made with the image model the app uses (gpt-image-2.6-sunburst, quality max); their prompts and
  full-size originals are kept outside the repository.
- `docs/company-pool/`: the figure pool for future open roles (every team's style on a wide mix of people, faces hidden).
  Not served. To use one, copy it to `public/media/company/` at 1024×1536 with a depth map, and add its head and feet
  lines to `FIT` in `src/scripts/company/cards.js`.
