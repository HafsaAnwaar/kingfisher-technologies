"""Makes see-through customer logos: one for light pages and one for dark pages.
Run from the project folder: python tools/make-voice-logos.py"""
from pathlib import Path

import numpy as np
from PIL import Image

A = Path("client/src/assets")


def cut_white(path):
    """Turn a white background into transparency, keeping soft edges clean."""
    rgb = np.asarray(Image.open(path).convert("RGB")).astype(float) / 255
    dark = 1 - rgb.min(axis=2)
    alpha = np.clip((dark - 0.03) / 0.6, 0, 1)
    colour = np.where(alpha[..., None] > 0, (rgb - (1 - alpha[..., None])) / np.maximum(alpha[..., None], 1e-3), 0)
    return np.dstack([np.clip(colour, 0, 1), alpha])


def save(px, name):
    img = Image.fromarray((px * 255).round().astype("uint8"), "RGBA")
    box = img.getchannel("A").point(lambda v: 255 if v > 12 else 0).getbbox()
    img = img.crop(box)
    img.thumbnail((640, 400), Image.LANCZOS)
    img.save(A / name, "WEBP", quality=92, method=6)
    print(name, img.size)


def greys_to_light(px):
    """Dark grey lettering becomes near white. Brand colours stay."""
    out = px.copy()
    grey = (px[..., :3].max(axis=2) - px[..., :3].min(axis=2)) < 0.16
    out[grey, :3] = (0.93, 0.95, 0.97)
    return out


cargo = cut_white(A / "cargo-connect-logo.jpg")
save(cargo, "voice-cargo-connect.webp")
save(greys_to_light(cargo), "voice-cargo-connect-dark.webp")

red = cut_white(A / "redwood-logistics-logo.webp")
save(red, "voice-redwood.webp")
light = greys_to_light(red)
# Keep the R in the round seal white on dark pages.
ys, xs = np.where(red[..., 3] > 0.5)
split = next(y for y in range(ys.min() + 20, ys.max()) if not (red[y, :, 3] > 0.5).any())
sy, sx = np.where(red[:split, :, 3] > 0.5)
cy, cx, r = (sy.min() + sy.max()) / 2, (sx.min() + sx.max()) / 2, (sx.max() - sx.min()) / 2
yy, xx = np.mgrid[: red.shape[0], : red.shape[1]]
seal = (yy - cy) ** 2 + (xx - cx) ** 2 < (r * 0.85) ** 2
a = light[..., 3:4]
light[seal] = np.concatenate([light[..., :3] * a + (1 - a), np.ones_like(a)], axis=2)[seal]
save(light, "voice-redwood-dark.webp")

wings = np.asarray(Image.open(A / "kf-wings-logistics-logo.png").convert("RGBA")).astype(float) / 255
save(wings, "voice-kf-wings.webp")
# The navy lettering would vanish on a dark page, so lift it to a pale blue.
r, g, b = wings[..., 0], wings[..., 1], wings[..., 2]
lum = 0.3 * r + 0.59 * g + 0.11 * b
h, w = lum.shape
yy, xx = np.mgrid[:h, :w]
bird = (xx > w * 0.38) & (xx < w * 0.565)
letters = (yy > h * 0.33) & (yy < h * 0.80) & ~bird & (b >= r) & (lum < 0.5)
lift = wings.copy()
lift[letters, :3] = np.stack([0.98 - lum * 0.9, 0.99 - lum * 0.7, 1 - lum * 0.35], axis=2)[letters]
save(lift, "voice-kf-wings-dark.webp")
