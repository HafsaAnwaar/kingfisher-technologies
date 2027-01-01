"""Prepare every version of the logo from client/src/assets/logo.webp.

Usage (from the project root):  npm run logos

- logo-on-light.webp: the logo at the size the website needs.
- logo-on-dark.webp: for dark backgrounds. Same artwork, with the dark
  "by Crew Innovations" line in white and the navy lettering in a lighter blue.
- favicon.png and apple-touch-icon.png: the kingfisher on its own, because the
  full logo cannot be read at browser tab size.
"""
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "client/src/assets"
PUBLIC = ROOT / "client/public"
logo = Image.open(ASSETS / "logo.webp").convert("RGBA")
W, H = logo.size

# Outline of the bird and crown, in logo pixels.
BIRD = [
    (143, 0), (168, 10), (200, 30), (216, 44), (224, 31), (216, 10), (240, 0), (274, 10), (264, 31),
    (308, 30), (290, 40), (266, 47), (254, 58), (248, 78), (238, 92), (226, 103), (208, 112),
    (178, 130), (186, 112), (200, 100), (207, 90), (202, 86), (188, 85), (172, 70), (156, 52),
    (146, 38), (136, 8),
]
mask = Image.new("L", (W * 4, H * 4), 0)
ImageDraw.Draw(mask).polygon([(x * 4, y * 4) for x, y in BIRD], fill=255)
bird_mask = mask.resize((W, H), Image.LANCZOS)

BYLINE = 159  # first row of "by Crew Innovations"
light = logo.copy()
px = light.load()
in_bird = bird_mask.load()
for y in range(H):
    for x in range(W):
        r, g, b, a = px[x, y]
        if not a:
            continue
        if y >= BYLINE:
            if max(r, g, b) < 110:
                px[x, y] = (255, 255, 255, a)
        elif in_bird[x, y] < 128 and b >= r:
            # Lift navy towards a clear blue and keep the shading.
            px[x, y] = (min(255, int(r * 1.15 + 34)), min(255, int(g * 1.25 + 74)), min(255, int(b * 1.1 + 104)), a)


def for_web(picture: Image.Image, name: str) -> None:
    # Twice the largest size shown, so it stays sharp on dense screens.
    small = picture.resize((368, round(368 * H / W)), Image.LANCZOS)
    small.save(ASSETS / name, quality=75, alpha_quality=50, method=6)


for_web(logo, "logo-on-light.webp")
for_web(light, "logo-on-dark.webp")

bird = logo.copy()
bird.putalpha(ImageChops.multiply(logo.getchannel("A"), bird_mask))
bird = bird.crop(bird.getbbox())


def icon(size: int, margin: float, background: tuple) -> Image.Image:
    room = size * (1 - 2 * margin)
    scale = room / max(bird.size)
    small = bird.resize((round(bird.width * scale), round(bird.height * scale)), Image.LANCZOS)
    out = Image.new("RGBA", (size, size), background)
    out.alpha_composite(small, ((size - small.width) // 2, (size - small.height) // 2))
    return out


icon(96, 0, (0, 0, 0, 0)).save(PUBLIC / "favicon.png", optimize=True)
icon(180, 0.1, (255, 255, 255, 255)).convert("RGB").save(PUBLIC / "apple-touch-icon.png", optimize=True)
print("logos ready")
