"""Puts every person at one size on one even ground, with the same room above the head as below the feet.

python3 -I frame.py <genDir> <maskDir> <outDir> [id ...]   (needs numpy and Pillow; the masks come from cut.swift)

A `look-` stands on the pages' flat ground. A `wall-` or a `render-` keeps a studio's depth: its paper is a little darker
behind the person than on the floor. The wall's papers are here, so its colours are chosen side by side.
"""
import pathlib
import sys

import numpy as np
from PIL import Image

# --studio in src/styles/tokens.css: the pages' panels have the same colour. AVIF, WebP and JPEG all give this one back
# exactly, in Safari too. One level more red and Safari shows the picture's edge.
STUDIO = "f0f0ee"
# The soft coloured papers of the first hero (founder, 2026-12-23), as they are on the floor, no neighbours on the same.
# The try-ons' twins keep their own.
PAPERS = {"grey": "d8d5d1", "oat": "ddd3c7", "stone": "d2cabf", "sage": "cfd1c9", "blue": "c4cad6", "blush": "e4d0ca",
          "sand": "decfc0", "taupe": "cabfb7", "concrete": "cbcbca", "clay": "dccbbf", "twin": "dedbd7"}
WALL = {
    "wall-w-bluejeans": "grey", "wall-w-glacierpolo": "blue", "wall-w-fatigues": "sage",
    "wall-w-putty": "sand", "wall-w-yellowshirt": "oat", "wall-w-rubydress": "taupe",
    "wall-w-longtrench": "blush", "wall-w-velvet": "clay", "wall-w-greencoat": "concrete",
    "wall-w-conker": "stone", "wall-w-pleats": "blue", "wall-w-shearling": "sand",
    "wall-w-trackpants": "concrete", "wall-w-cardigan": "oat", "wall-m-blackpolo": "grey",
    "wall-m-stripedpolo": "oat", "wall-m-greyknit": "sage", "wall-m-navyovershirt": "sand",
    "wall-m-shearlingcoat": "taupe", "wall-m-denimjacket": "blue", "wall-m-yellowhoodie": "concrete",
    "wall-m-rustsuede": "clay", "wall-m-flannelsuit": "stone", "wall-m-leather": "blush",
    "wall-m-cordcoat": "stone", "wall-m-camo": "sage", "wall-m-rugby": "blush",
}
# (width, height), the person's share of the height, how much darker the paper is behind the person than on the floor
KINDS = {"wall": ((1200, 2400), .80, .1), "render": ((1536, 2048), .86, .07)}
LOOK = ((1600, 2400), .80, 0)
NEAR = (10, 8)          # px around the person that stay as photographed, so hair and wool keep their edge, and their fade
FLOOR = .16             # a shadow may lie this far up from the soles, as a share of the person's height
PAPER = .03             # the backdrop is this uneven by itself: only what is darker is a shadow
LOOSE = (70, 10)        # px around the person where a loose curl or the inside of a hem is still theirs, and their fade
FADE = .16              # a shadow that runs to the photo's side is gone before it, over this share of the width
WHITE = 230             # a cloth keeps its light up to here, even on a dark paper, then closes up towards 255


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


def depth(size, dim):
    """How much light the paper gets: all of it on the floor, less behind the person and least in the corners."""
    w, h = size
    y, x = np.mgrid[0:h, 0:w]
    wall = 1 - step(.70, .96, y / h)
    corner = np.clip(np.hypot((x / w - .45) * .9, (y / h - .42) * .8), 0, 1) ** 2
    return 1 - dim * wall - .5 * dim * step(0, .3, corner) * wall


def frame(photo, mask, ground=STUDIO, kind=LOOK):
    (width, height), share, dim = kind
    ground = np.array([int(ground[i:i + 2], 16) for i in (0, 2, 4)], float)
    px = np.asarray(photo.convert("RGB"), float)
    person = np.asarray(mask.convert("L"), float) / 255 > .5
    ys, xs = np.where(person)
    top, bottom, middle = ys.min(), ys.max() + 1, xs.mean()
    h, w = person.shape

    # 1 is the backdrop. Whites are brighter: past WHITE they close up towards 255 instead of burning out.
    paper = backdrop(px, around(person, 28, 12) <= .02)
    light = px / paper
    light = np.where(around(person, 2, 2)[..., None] > .02, light, np.minimum(light, 1))
    # Only the paper changes colour: inside the person's edge the clothes keep theirs, and take only how light the new one is.
    inside = (1 - around(~person, 3, 2))[..., None]
    even, knee = ground * light, np.maximum(ground, WHITE)
    even = even * (1 - inside) + px * (ground.mean() / paper.mean(-1, keepdims=True)) * inside
    even = np.where(even <= knee, even, knee + (255 - knee) * (1 - np.exp((knee - even) / (255 - knee))))

    # The floor's shadow, without the grain of the paper and without the person's own colour bleeding into it.
    free = (~person).astype(float)
    dark, wide = (blur((1 - light.mean(-1)) * free, r) / np.maximum(blur(free, r), .05) for r in (4, 20))
    # Darkness on both sides of a row is where the paper bends from wall to floor. A shadow lies on one side.
    bend = np.minimum(np.median(wide[:, :max(xs.min(), 1)], 1), np.median(wide[:, min(xs.max(), w - 1):], 1)).clip(0)[:, None]
    dark, wide, shade = dark - bend, wide - bend, wide.clip(0, .1)
    y, x = np.mgrid[0:h, 0:w]
    floor = bottom - FLOOR * (bottom - top)
    dark = np.maximum(dark - PAPER, 0) * step(PAPER / 2, PAPER * 2, wide) * step(floor, (floor + bottom) / 2, y)
    dark *= step(0, FADE * w, x) * step(0, FADE * w, w - 1 - x)
    # What differs from the paper so close to the person is theirs. On the floor it may be their shadow, unless it is darker than one.
    least = np.where(y < floor, PAPER, .5)
    theirs = around(person, *LOOSE) * step(least, least + .05, np.abs(1 - light).max(-1) - shade)
    near = np.maximum(around(person, *NEAR), theirs)[..., None]
    even = even * near + ground * (1 - dark[..., None]) * (1 - near)
    # Nor may the photo's lower side show: what lies in front of the soles is gone when it gets there.
    front = np.where(person, 1, step(0, h - bottom, h - 1 - y))[..., None]
    even = np.clip(ground + (even - ground) * front, 0, 255).round().astype("uint8")

    scale = share * height / (bottom - top)
    size, place = (round(w * scale), round(h * scale)), (round(width / 2 - middle * scale), round((1 - share) / 2 * height - top * scale))
    page = Image.new("RGB", (width, height), tuple(int(v) for v in ground))
    page.paste(Image.fromarray(even).resize(size, Image.LANCZOS), place)
    if not dim:
        return page
    body = Image.new("L", (width, height))
    body.paste(Image.fromarray((blur(person.astype(float), 1) * 255).round().astype("uint8")).resize(size, Image.LANCZOS), place)
    body = np.asarray(body, float) / 255
    lit = np.asarray(page, float) * (body + (1 - body) * depth((width, height), dim))[..., None]
    # A grain finer than one level keeps the soft paper from banding.
    return Image.fromarray(np.clip(lit + np.random.default_rng(1).uniform(-.5, .5, (height, width, 1)), 0, 255).round().astype("uint8"))


def picture(name):
    kind = KINDS.get(name.split("-")[0], LOOK)
    return (STUDIO if kind is LOOK else PAPERS[WALL.get(name, "twin")]), kind


if __name__ == "__main__":
    photos, masks, out = map(pathlib.Path, sys.argv[1:4])
    out.mkdir(exist_ok=True)
    for name in sys.argv[4:] or sorted(f.stem for f in masks.glob("*.png")):
        photo = next(f for f in (photos / f"{name}.png", photos / f"{name}.jpg") if f.exists())
        frame(Image.open(photo), Image.open(masks / f"{name}.png"), *picture(name)).save(out / f"{name}.jpg", quality=95, subsampling=0, optimize=True, progressive=True)
        print(name)
