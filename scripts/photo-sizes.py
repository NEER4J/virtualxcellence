#!/usr/bin/env python3
"""Makes smaller copies of the site photos so phones don't download desktop files.

Run from the project root after adding or replacing a photo in public/assets/imgs/site:
    python3 scripts/photo-sizes.py        (needs Pillow: pip install Pillow)

Writes <name>-<width>.webp next to the site photos in the "sized" folder and lists every
photo with its dimensions and a tiny preview in src/content/photo-sizes.ts. The preview is
shown, blurred by the browser, until the photo arrives.
"""
import base64, glob, io, os
from PIL import Image

SRC, OUT, WIDTHS = "public/assets/imgs/site", "public/assets/imgs/site/sized", (480, 800, 1080, 1440, 1800)
os.makedirs(OUT, exist_ok=True)
rows = []
for path in sorted(glob.glob(f"{SRC}/*.webp")):
    name = os.path.basename(path)[:-5]
    im = Image.open(path).convert("RGB")
    w, h = im.size
    made = [x for x in WIDTHS if x < w] or [w]
    for x in made:
        target = f"{OUT}/{name}-{x}.webp"
        if not os.path.exists(target) or os.path.getmtime(target) < os.path.getmtime(path):
            im.resize((x, round(h * x / w)), Image.LANCZOS).save(target, "WEBP", quality=74 if x < 1200 else 68, method=6)
    tiny = io.BytesIO()
    im.resize((14, max(1, round(14 * h / w))), Image.LANCZOS).save(tiny, "WEBP", quality=20, method=6)
    preview = base64.b64encode(tiny.getvalue()).decode()
    rows.append(f'  "{name}": [{w}, {h}, [{", ".join(map(str, made))}], "{preview}"],')
with open("src/content/photo-sizes.ts", "w") as f:
    f.write("/** Written by scripts/photo-sizes.py. Photo name to [width, height, widths available, tiny preview]. */\n")
    f.write("export const photoSizes: Record<string, [number, number, number[], string]> = {\n" + "\n".join(rows) + "\n};\n")
print(len(rows), "photos")
