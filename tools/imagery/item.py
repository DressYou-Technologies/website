"""Lifts a product off its shop's plain backdrop: the product exactly as photographed, its shadow, nothing else.

python3 -I item.py <photoDir> <maskDir> <outDir> [id ...]   (needs numpy and Pillow; the masks come from cut.swift)

What is lighter or darker than the backdrop keeps just as much opacity as it takes to look the same on a light ground, so
no edge is cut by hand: laces, wool and stitches stay whole, and no rim of the old backdrop comes along.
"""
import pathlib
import sys

import numpy as np
from PIL import Image

sys.path.insert(0, str(pathlib.Path(__file__).parent))   # -I leaves this folder out
from frame import around, backdrop, blur, step

LONG = 1600             # px, the product's longer side. A smaller photo is never enlarged.
PAPER = (.015, .045)    # under the first the backdrop is only its own grain, over the second it is a shadow
REACH = .05             # a shadow is gone this far from the product, as a share of its longer side
TINT = .08              # how unevenly a pixel darkens red, green and blue before it is a colour and not a shadow


def lift(photo, mask):
    left, top, right, bottom = mask.convert("L").point(lambda v: 255 * (v > 127)).getbbox()
    scale = min(1, LONG / max(bottom - top, right - left))
    size = (round(photo.width * scale), round(photo.height * scale))
    px = np.asarray(photo.convert("RGB").resize(size, Image.LANCZOS), float)
    product = np.asarray(mask.convert("L").resize(size, Image.LANCZOS)) > 127
    ys, xs = np.where(product)
    top, bottom, left, right = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    long = max(bottom - top, right - left)
    part = lambda share: max(2, round(long * share))
    back = np.minimum(backdrop(px, around(product, part(.03), part(.01)) <= .02), 254)

    # The mask may miss a pale cuff. A shadow only darkens the backdrop, so what tints it next to the product is the product.
    tint = blur(np.ptp(px / back, axis=-1), part(.0015))
    product = product | ((tint > TINT) & (around(product, part(.12), 1) > .5))
    ys, xs = np.where(product)
    top, bottom, left, right = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    # Nor does it hold a white label or a button: what the product closes around is the product too.
    whole = around(around(product, part(.012), 1) < .5, part(.012), 1) < .5
    inside = around(~whole, part(.002), 1) < .5
    # Brighter than the backdrop around the edge is the photo's sharpening, a pale rim on any other ground.
    px = np.where(inside[..., None], px, np.minimum(px, back))
    # The least opacity that gives each pixel back on its own backdrop.
    least = np.maximum(1 - px / back, (px - back) / (255 - back)).max(-1)

    # Away from the product only its shadow counts, without the grain of the paper, and it does not go far.
    free = (~whole).astype(float)
    dark = blur((1 - px / back).mean(-1) * free, part(.002)) / np.maximum(blur(free, part(.002)), .05)
    dark = dark * step(*PAPER, dark) * np.sqrt(around(whole, 2, part(REACH / 3)))
    near = around(whole, part(.0025), part(.0015))
    core = 1 - around(~product, part(.0015), part(.0008))
    alpha = np.clip(np.maximum(core, least * near + dark * (1 - near)), 0, 1)
    ink = np.where((near > .5)[..., None], px - (1 - alpha[..., None]) * back, 0)     # the colour, times its opacity

    # The product sits in the middle, with what its shadow needs on both sides.
    ys, xs = np.where(alpha > .012)
    dy, dx = max(top - ys.min(), ys.max() + 1 - bottom, 0), max(left - xs.min(), xs.max() + 1 - right, 0)
    alpha = (alpha * 255).round()
    colour = np.clip(ink * 255 / np.maximum(alpha, 1)[..., None], 0, 255).round()
    item = Image.fromarray(np.dstack([colour, alpha]).astype("uint8"), "RGBA")
    return item.crop((left - dx, top - dy, right + dx, bottom + dy))


if __name__ == "__main__":
    photos, masks, out = map(pathlib.Path, sys.argv[1:4])
    out.mkdir(exist_ok=True)
    for name in sys.argv[4:] or sorted(f.stem for f in masks.glob("*.png")):
        item = lift(Image.open(photos / f"{name}.jpg"), Image.open(masks / f"{name}.png"))
        item.save(out / f"{name}.webp", quality=94, method=6, alpha_quality=100)
        print(name, item.size)
