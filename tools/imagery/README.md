# Imagery

The scripts that made the site's images with `gpt-image-2.5-sunburst`, and with `gpt-image-2.6-sunburst` from v11 on. The look, its references, the posing research and every step are in the DressYou repository: `docs/specs/2026-10-30-image-look.md`.

- `generate.py`: runs a job list against the Images API, skipping images already on disk. It reads `OPENAI_API_KEY` from `~/Startup/DressYou/api/.env` and never prints it.
- `jobs_vN.py`: writes `jobs-vN.json`, one step each. v3 and v4 are the hero recipe, v5 the flat lays, v6 the phone's try-ons, v7 the compact form, v8 the bento's looks, v9 the friends' avatars, v11 the information pages' looks.
- `cut.swift`: the subject of a photo on transparency, for a shop's packshot, or its mask, for `frame.py`. macOS only.
- `frame.py`: puts every look at 80% of the picture's height on one flat ground, the pages' `--studio`, with the same room above and below. `tests/data.test.mjs` measures it.
- `pad.py`, `pad_canvas.mjs`: outpainting from v2, superseded.

Run from this folder: `python3 -I jobs_v6.py && python3 -I generate.py jobs-v6.json <outDir>`. Masters are trimmed and saved into `src/assets/` as JPEG (people, posts) or alpha WebP (garments), with their entry in `src/assets/manifest.json`.

A garment is a real shop's own photo of it alone, never of its model, and its entry names the shop, the product and the address it came from.
