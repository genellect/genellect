"""Compress the tiles, or encode the rendered hero frames. Usage: python3 images.py tiles|hero"""
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / "assets" / "light"
HEROES = {"wide-day": "light-desktop", "wide-night": "dark-desktop", "tall-day": "light-mobile", "tall-night": "dark-mobile"}
FRAMES, FIRST, MS = 120, 42, 80  # FIRST: the well-lit frame the loop opens on


def tile(path):
    image = Image.open(path).convert("RGBA")
    image.quantize(255, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(path, optimize=True)


def hero(item):
    source, name = item
    files = sorted((HERE / ".frames" / source).glob("*.png"))
    if len(files) != FRAMES:
        raise SystemExit(f"{source}: expected {FRAMES} frames, found {len(files)}. Run node hero.js first.")
    frames = [Image.open(f).convert("RGB") for f in files[FIRST:] + files[:FIRST]]
    frames[0].save(OUT / f"hero-{name}.webp", save_all=True, append_images=frames[1:], duration=MS, loop=0, quality=74, method=3)
    frames[0].save(OUT / f"hero-{name}.jpg", quality=88, optimize=True, progressive=True)


if __name__ == "__main__":
    jobs = {"tiles": (tile, sorted(OUT.glob("*/*.png"))), "hero": (hero, list(HEROES.items()))}
    if len(sys.argv) != 2 or sys.argv[1] not in jobs:
        raise SystemExit(__doc__)
    work, items = jobs[sys.argv[1]]
    with ProcessPoolExecutor(4) as pool:
        list(pool.map(work, items))
    print(f"{sys.argv[1]}: {len(items)} done")
