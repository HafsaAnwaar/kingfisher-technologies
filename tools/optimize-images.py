"""Prepare website images.

Usage (from the project root):  npm run images

1. Photos: every file in design-assets/originals/ whose name is listed in
   docs/redesign/image-plan.md becomes AVIF + WebP in client/public/media/site/.
   The page shows a photo as soon as it is listed in site-images.json.
2. Screens: every PNG in design-assets/screens/. These are photos of the real
   KingFisher app at double density, filled with invented sample data. Names
   ending in -phone are the narrow versions.
3. The social sharing image (logo on navy, or on the hero photo when present).
"""
import json
import re
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
ORIGINALS = ROOT / "design-assets" / "originals"
OUT = ROOT / "client" / "public" / "media" / "site"
MANIFEST = ROOT / "client" / "src" / "content" / "site-images.json"
SCREENS = ROOT / "design-assets" / "screens"
OUT.mkdir(parents=True, exist_ok=True)

PLANNED = set(re.findall(r"\d+\. `([a-z0-9-]+)`", (ROOT / "docs/redesign/image-plan.md").read_text("utf8")))
WIDTHS = {"home-hero-port-dusk": [1024, 1536], "home-hero-port-sunrise": [1024, 1536], "home-hero-port-dusk-mobile": [480, 900]}

def save(img: Image.Image, name: str, widths: list[int], quality: int, source: Path | None = None) -> dict:
    sizes = sorted({min(w, img.width) for w in widths})
    outputs = [OUT / f"{name}-{w}.{kind}" for w in sizes for kind in ("avif", "webp")]
    if source and all(o.exists() and o.stat().st_mtime > source.stat().st_mtime for o in outputs):
        return {"width": img.width, "height": img.height, "widths": sizes}  # unchanged
    for w in sizes:
        scaled = img.resize((w, round(img.height * w / img.width)), Image.LANCZOS) if w != img.width else img
        scaled.save(OUT / f"{name}-{w}.avif", quality=quality, speed=4)
        scaled.save(OUT / f"{name}-{w}.webp", quality=quality + 16, method=6)
    return {"width": img.width, "height": img.height, "widths": sizes}


manifest: dict[str, dict] = {}

if ORIGINALS.exists():
    for f in sorted(ORIGINALS.iterdir()):
        if f.suffix.lower() not in {".png", ".jpg", ".jpeg", ".webp"}:
            continue
        if f.stem not in PLANNED:
            print(f"SKIPPED {f.name}: this name is not in image-plan.md")
            continue
        photo = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
        manifest[f.stem] = save(photo, f.stem, WIDTHS.get(f.stem, [640, 1000, 1400]), 58, f)
        print("photo ", f.stem, photo.size)

for f in sorted(SCREENS.glob("*.png")):
    shot = Image.open(f).convert("RGB")
    if f.stem.startswith("page-"):  # inner pages
        manifest[f.stem] = save(shot, f.stem, [700, 1200, 2200], 60, f)
        continue
    if f.stem.startswith("film-"):  # these are enlarged on the page
        manifest[f.stem] = save(shot, f.stem, [900, 1500, 2400], 60, f)
        continue
    widths = [480, 800] if f.stem.endswith("-phone") else [640, 1150, 2200]
    manifest[f.stem] = save(shot, f.stem, widths, 64, f)
    print("screen", f.stem, shot.size)

MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n", "utf8")

# Social sharing image, 1200x630.
hero = next((p for p in ORIGINALS.glob("home-hero-port-dusk.*")), None) if ORIGINALS.exists() else None
logo = Image.open(ROOT / "client/src/assets/logo.webp").convert("RGBA")
if hero:
    card = ImageOps.fit(Image.open(hero).convert("RGB"), (1200, 630)).convert("RGBA")
    light = Image.open(ROOT / "client/src/assets/logo-on-dark.webp").convert("RGBA")
    card.alpha_composite(light.resize((430, round(light.height * 430 / light.width)), Image.LANCZOS), (64, 150))
else:
    # The logo lettering is dark, so it needs a light background.
    card = Image.new("RGBA", (1200, 630), "#FFFFFF")
    card.paste((10, 41, 66, 255), (0, 598, 1200, 630))
    big = logo.resize((720, round(logo.height * 720 / logo.width)), Image.LANCZOS)
    card.alpha_composite(big, (240, 156))
card.convert("RGB").save(ROOT / "client/public/social-share.jpg", quality=88)
print("missing photos:", len(PLANNED - set(manifest)), "of", len(PLANNED))
