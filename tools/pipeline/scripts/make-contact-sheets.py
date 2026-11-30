# Run with: C:\Python311\python.exe make-contact-sheets.py
# One sheet per cinematic: the newest frame of each shot, labelled with the shot ID.
import glob
import json
import os

from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
os.chdir(HERE)
shots = json.load(open("shots.json", encoding="utf-8"))
os.makedirs("contact-sheets", exist_ok=True)
W, H, BAR = 640, 360, 24
for c in sorted({s["cinematic"] for s in shots}):
    items = []
    for s in [x for x in shots if x["cinematic"] == c]:
        files = sorted(glob.glob(f'{s["id"]}/output/*.png'))
        if files:
            items.append((s["id"], os.path.basename(files[-1]), files[-1]))
    cols = 2
    rows = (len(items) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * W, rows * (H + BAR)), (20, 20, 20))
    d = ImageDraw.Draw(sheet)
    for i, (sid, name, f) in enumerate(items):
        im = Image.open(f).convert("RGB").resize((W, H))
        x, y = (i % cols) * W, (i // cols) * (H + BAR)
        sheet.paste(im, (x, y + BAR))
        d.text((x + 6, y + 6), name, fill=(255, 255, 255))
    sheet.save(f"contact-sheets/cine_{c:02d}.jpg", quality=85)
print("ok")
