"""Puts every person at one size on one even ground, with the same room above the head as below the feet.

python3 -I frame.py <genDir> <maskDir> <outDir> [id ...]   (needs numpy and Pillow; the masks come from cut.swift)
"""
import pathlib
import sys

import numpy as np
from PIL import Image, ImageFilter

# --studio in src/styles/tokens.css: the pages' panels have the same colour. AVIF, WebP and JPEG all give this one back
# exactly, in Safari too. One level more red and Safari shows the picture's edge.
GROUND = np.array([0xF0, 0xF0, 0xEE], float)
WIDTH, HEIGHT, PERSON = 1024, 1536, .80
FEET = 90  # px above and below the soles where a shadow may lie, and how far to the sides
REACH = 330


def backdrop(px, free):
    """The backdrop's own tone, a gentle curve fitted to where it is bare: dividing by it leaves one even ground."""
    h, w, _ = px.shape
    y, x = np.mgrid[0:h, 0:w]
    x, y = x / w - .5, y / h - .5
    terms = np.stack([np.ones_like(x), x, y, x * x, y * y, x * y, x ** 3, y ** 3], -1)
    pick = np.zeros_like(free)
    pick[::6, ::6] = True
    pick &= free
    return np.stack([terms @ np.linalg.lstsq(terms[pick], px[..., c][pick], rcond=None)[0] for c in range(3)], -1)


def soft(mask, grow, blur):
    small = Image.fromarray((mask * 255).astype("uint8")).resize((WIDTH // 4, HEIGHT // 4), Image.BILINEAR)
    small = small.filter(ImageFilter.MaxFilter(2 * (grow // 4) + 1)).filter(ImageFilter.GaussianBlur(blur / 4))
    return np.asarray(small.resize(mask.shape[::-1], Image.BILINEAR), float) / 255


def frame(photo, mask):
    px = np.asarray(photo.convert("RGB"), float)
    person = np.asarray(mask.convert("L"), float) / 255 > .5
    ys, xs = np.where(person)
    top, bottom, middle = ys.min(), ys.max() + 1, xs.mean()

    feet = np.zeros_like(person)
    feet[max(0, bottom - FEET):min(px.shape[0], bottom + FEET)] = True
    bare = (soft(person, 28, 12) <= .02) & ~feet
    flat = px / backdrop(px, bare) * GROUND
    shadow = feet & (GROUND.mean() - flat.mean(-1) > 2.5) & (np.abs(np.arange(px.shape[1]) - middle) < REACH)

    # The person keeps the light they were given: only the backdrop's cast goes. The rest is the ground and their shadow.
    even = np.where(person[..., None], px / px[bare].mean(0) * GROUND, flat)
    keep = np.clip(np.maximum(soft(person, 12, 10), soft(shadow, 16, 18)) * 1.6, 0, 1)[..., None]
    even = np.clip(even * keep + GROUND * (1 - keep), 0, 255).round().astype("uint8")

    scale = PERSON * HEIGHT / (bottom - top)
    placed = Image.fromarray(even).resize((round(px.shape[1] * scale), round(px.shape[0] * scale)), Image.LANCZOS)
    page = Image.new("RGB", (WIDTH, HEIGHT), tuple(int(v) for v in GROUND))
    page.paste(placed, (round(WIDTH / 2 - middle * scale), round((1 - PERSON) / 2 * HEIGHT - top * scale)))
    return page


if __name__ == "__main__":
    photos, masks, out = map(pathlib.Path, sys.argv[1:4])
    out.mkdir(exist_ok=True)
    for name in sys.argv[4:] or sorted(f.stem for f in masks.glob("*.png")):
        frame(Image.open(photos / f"{name}.jpg"), Image.open(masks / f"{name}.png")).save(out / f"{name}.png")
        print(name)
