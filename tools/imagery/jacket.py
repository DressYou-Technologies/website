# The manifesto's jacket (src/components/company/Manifesto.astro), as light and as worn.
#
# python3 -I jacket.py light <cut-out> <out.webp>   the folds and seams as opacity, nothing around: the mask its words are seen through
# python3 -I jacket.py worn <photo> <out.jpg>       the photo, its edges turned to the plain ground the page goes on with
import sys
from PIL import Image
import numpy as np

# The studio's ground from top to bottom, as in Manifesto.astro's stylesheet.
GROUND = [(0, '#c9c5c2'), (.2, '#cbc7c4'), (.42, '#ccc9c5'), (.62, '#cbc8c4'), (.71, '#cac6c3'), (.76, '#cccac6'), (.8, '#d0ccc9'), (.85, '#d5d2cd'), (.9, '#dbd8d3'), (.95, '#dedbd6'), (1, '#dedbd6')]


def blur(x, s):
    r = max(1, int(s * 3))
    k = np.exp(-.5 * (np.arange(-r, r + 1) / s) ** 2).astype(np.float32)
    k /= k.sum()
    p = np.pad(x, r, mode='constant')
    p = np.apply_along_axis(lambda v: np.convolve(v, k, 'valid'), 1, p)
    return np.apply_along_axis(lambda v: np.convolve(v, k, 'valid'), 0, p).astype(np.float32)


def light(src, out, width=900, gamma=1.5, seam=.34):
    im = Image.open(src).convert('RGBA')
    a = np.asarray(im).astype(np.float32) / 255
    rgb, alpha = a[..., :3], a[..., 3]
    inside = (alpha > .96).astype(np.float32)
    lum = np.where(inside > 0, rgb.max(axis=2) * .6 + (rgb @ np.array([.299, .587, .114], np.float32)) * .4, 0)
    level = lambda x, s: blur(x * inside, s) / np.maximum(blur(inside, s), 1e-3)
    folds = level(lum, 9) / np.maximum(level(lum, 85), .02)
    seams = level(lum, 1.3) - level(lum, 7)
    lo, hi = np.percentile(folds[inside > 0], [1.5, 98])
    t = np.clip((folds - lo) / (hi - lo), 0, 1) ** gamma
    t = np.clip(t * .82 + .06 + seam * seams / np.percentile(np.abs(seams[inside > 0]), 97), 0, 1)
    t *= np.clip((alpha - .6) / .4, 0, 1) * (blur(inside, 1.2) > .5)
    mask = Image.fromarray((t * 255).astype(np.uint8)).resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    white = Image.new('L', mask.size, 255)
    Image.merge('RGBA', (white, white, white, mask)).save(out, quality=90, method=6)


def worn(src, out):
    im = Image.open(src).convert('RGB')
    a = np.asarray(im).astype(np.float32)
    h, w, _ = a.shape
    rgb = np.array([[int(c[i:i + 2], 16) for i in (1, 3, 5)] for _, c in GROUND], np.float32)
    y, x = np.linspace(0, 1, h), np.linspace(0, 1, w)
    ground = np.stack([np.interp(y, [s for s, _ in GROUND], rgb[:, i]) for i in range(3)], 1)[:, None]
    smooth = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
    keep = smooth(np.minimum(x, 1 - x) / .16)[None] * smooth(y / .055)[:, None]
    # A little of the photo's own grain, so a screen's 256 greys draw no bands in the plain part.
    grain = np.random.default_rng(1).normal(0, .8, (h, w, 1))
    Image.fromarray(np.clip(ground + grain + (a - ground - grain) * keep[..., None], 0, 255).round().astype(np.uint8)).save(out, quality=94, subsampling=0, optimize=True)


{'light': light, 'worn': worn}[sys.argv[1]](sys.argv[2], sys.argv[3])
