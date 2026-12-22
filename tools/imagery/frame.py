"""Puts every person at one size on one even ground, with the same room above the head as below the feet.

python3 -I frame.py <genDir> <maskDir> <outDir> [id ...]   (needs numpy and Pillow; the masks come from cut.swift)
"""
import pathlib
import sys

import numpy as np
from PIL import Image

# --studio in src/styles/tokens.css: the pages' panels have the same colour. AVIF, WebP and JPEG all give this one back
# exactly, in Safari too. One level more red and Safari shows the picture's edge.
GROUND = np.array([0xF0, 0xF0, 0xEE], float)
WIDTH, HEIGHT, PERSON = 1600, 2400, .80
NEAR = (10, 8)          # px around the person that stay as photographed, so hair and wool keep their edge, and their fade
FLOOR = .16             # a shadow may lie this far up from the soles, as a share of the person's height
PAPER = (.02, .05)      # under the first the backdrop is only its own grain, over the second it is a shadow
FADE = .16              # a shadow that runs to the photo's side is gone before it, over this share of the width


def average(plane, radius, axis):
    """Each value with its neighbours along one axis."""
    line, size = np.moveaxis(plane, axis, 0), 2 * radius + 1
    total = np.cumsum(np.pad(line, [(radius, radius), (0, 0)], mode="edge"), 0)
    total[size:] -= total[:-size].copy()
    return np.moveaxis(total[size - 1:] / size, 0, axis)


def blur(plane, radius):
    """Three averages, which is close to a gaussian blur: Pillow has none for fractions."""
    for axis in (0, 1) * 3:
        plane = average(plane, radius, axis)
    return plane


def step(low, high, value):
    t = np.clip((value - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


def around(shape, grow, fade):
    """The shape, larger by `grow` px on every side, with an edge that fades over `fade` px."""
    for axis in (0, 1):
        shape = (average(shape.astype(float), grow, axis) > 1e-6)
    return blur(shape.astype(float), fade)


def backdrop(px, bare):
    """The backdrop's own tone, a gentle curve fitted where it is bare, leaving out whatever is darker: the shadow."""
    h, w, _ = px.shape
    rows, cols = np.mgrid[4:h:8, 4:w:8]
    x, y = cols / w - .5, rows / h - .5
    terms = np.stack([x ** i * y ** j for i in range(4) for j in range(4 - i)], -1)
    pick = bare[rows, cols]
    at, tone = terms[pick], px[rows, cols][pick]
    # Apple's own algebra library warns of overflows that do not happen.
    with np.errstate(all="ignore"):
        for _ in range(12):
            fit = np.linalg.lstsq(at, tone, rcond=None)[0]
            lit = (at @ fit - tone).mean(-1) < 1.5
            at, tone = at[lit], tone[lit]
        curve = terms @ fit
    return np.dstack([Image.fromarray(plane.astype("float32")).resize((w, h), Image.BICUBIC) for plane in np.moveaxis(curve, -1, 0)])


def frame(photo, mask):
    px = np.asarray(photo.convert("RGB"), float)
    person = np.asarray(mask.convert("L"), float) / 255 > .5
    ys, xs = np.where(person)
    top, bottom, middle = ys.min(), ys.max() + 1, xs.mean()
    h, w = person.shape

    # 1 is the backdrop. Whites are brighter: they close up towards 255 instead of burning out.
    light = px / backdrop(px, around(person, 28, 12) <= .02)
    light = np.where(around(person, 2, 2)[..., None] > .02, light, np.minimum(light, 1))
    room = 255 - GROUND
    even = np.where(light <= 1, GROUND * light, GROUND + room * (1 - np.exp((1 - light) * GROUND / room)))

    # The floor's shadow, without the grain of the paper and without the person's own colour bleeding into it.
    free = (~person).astype(float)
    dark = blur((1 - light.mean(-1)) * free, 4) / np.maximum(blur(free, 4), .05)
    y, x = np.mgrid[0:h, 0:w]
    dark *= step(*PAPER, dark) * step(bottom - FLOOR * (bottom - top), bottom - FLOOR / 2 * (bottom - top), y)
    dark *= step(0, FADE * w, x) * step(0, FADE * w, w - 1 - x)
    near = around(person, *NEAR)[..., None]
    even = even * near + GROUND * (1 - dark[..., None]) * (1 - near)
    # Nor may the photo's lower side show: what lies in front of the soles is gone when it gets there.
    front = np.where(person, 1, step(0, h - bottom, h - 1 - y))[..., None]
    even = np.clip(GROUND + (even - GROUND) * front, 0, 255).round().astype("uint8")

    scale = PERSON * HEIGHT / (bottom - top)
    placed = Image.fromarray(even).resize((round(w * scale), round(h * scale)), Image.LANCZOS)
    page = Image.new("RGB", (WIDTH, HEIGHT), tuple(int(v) for v in GROUND))
    page.paste(placed, (round(WIDTH / 2 - middle * scale), round((1 - PERSON) / 2 * HEIGHT - top * scale)))
    return page


if __name__ == "__main__":
    photos, masks, out = map(pathlib.Path, sys.argv[1:4])
    out.mkdir(exist_ok=True)
    for name in sys.argv[4:] or sorted(f.stem for f in masks.glob("*.png")):
        photo = next(f for f in (photos / f"{name}.png", photos / f"{name}.jpg") if f.exists())
        frame(Image.open(photo), Image.open(masks / f"{name}.png")).save(out / f"{name}.jpg", quality=95, subsampling=0, optimize=True, progressive=True)
        print(name)
