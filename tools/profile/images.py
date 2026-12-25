"""Compress the tiles, or colour and encode the rendered hero frames. Usage: python3 images.py tiles|hero"""
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / "assets" / "light"
FRAMES, FIRST, MS = 120, 42, 80  # FIRST: the well-lit frame the loop opens on

# Brightness of the white render -> GitHub colour. The wall outside the light takes the theme's
# own greys, so the picture sits on the page it is shown on.
THEMES = {
    "light": [(0.48, "#818b98"), (0.62, "#aab4bf"), (0.723, "#dbe1e7"), (0.82, "#e3e8ed"), (0.878, "#eef1f4"), (0.899, "#ffffff")],
    "dark": [(0.48, "#010409"), (0.66, "#05080d"), (0.735, "#0d1117"), (0.80, "#3d444d"), (0.88, "#c3cad3"), (0.90, "#d1d7e0"), (0.93, "#ffffff")],
}
HEROES = [(shape, device, theme) for shape, device in (("wide", "desktop"), ("tall", "mobile")) for theme in THEMES]


def tile(path):
    image = Image.open(path).convert("RGBA")
    image.quantize(255, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(path, optimize=True)


def colour(path, stops):
    light = np.asarray(Image.open(path).convert("RGB"), np.float32) @ np.float32([0.299, 0.587, 0.114]) / 255
    at = [position for position, _ in stops]
    rgb = [[int(value[i:i + 2], 16) for i in (1, 3, 5)] for _, value in stops]
    channels = [np.interp(light, at, [c[i] for c in rgb]) for i in range(3)]
    return Image.fromarray(np.stack(channels, -1).round().astype(np.uint8))


def hero(item):
    shape, device, theme = item
    files = sorted((HERE / ".frames" / shape).glob("*.png"))
    if len(files) != FRAMES:
        raise SystemExit(f"{shape}: expected {FRAMES} frames, found {len(files)}. Run node hero.js first.")
    frames = [colour(f, THEMES[theme]) for f in files[FIRST:] + files[:FIRST]]
    name = OUT / f"hero-{theme}-{device}"
    frames[0].save(f"{name}.webp", save_all=True, append_images=frames[1:], duration=MS, loop=0, quality=74, method=3)
    frames[0].save(f"{name}.jpg", quality=88, optimize=True, progressive=True)


if __name__ == "__main__":
    jobs = {"tiles": (tile, sorted(OUT.glob("*/*.png"))), "hero": (hero, HEROES)}
    if len(sys.argv) != 2 or sys.argv[1] not in jobs:
        raise SystemExit(__doc__)
    work, items = jobs[sys.argv[1]]
    with ProcessPoolExecutor(4) as pool:
        list(pool.map(work, items))
    print(f"{sys.argv[1]}: {len(items)} done")
