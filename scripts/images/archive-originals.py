"""
Shrink the generated originals for keeping in the repo.

assets/images/*.png (≈ 2.5 MB each) -> assets/images/<kebab-name>.webp, lossy WebP q92 at full
resolution ("visually lossless": PSNR is printed so you can check). Exact duplicates are skipped.
The PNGs are MOVED (not deleted) to the backup folder given as the first argument, outside the repo.

Run from the repo root:
  python -I scripts/images/archive-originals.py ../maaghmela-originals-png
Then rebuild the web masters:  python -I scripts/images/optimise-photos.py
"""
import hashlib
import re
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image

SRC = Path("assets/images")
QUALITY = 92


def slug(name: str) -> str:
    s = re.sub(r"-\d+( \(\d+\))?$", "", Path(name).stem)  # "...-2 (1)" -> "..."
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def psnr(a: Image.Image, b: Image.Image) -> float:
    x = np.asarray(a, dtype=np.float64)
    y = np.asarray(b.convert(a.mode), dtype=np.float64)
    mse = np.mean((x - y) ** 2)
    return float("inf") if mse == 0 else 10 * np.log10(255**2 / mse)


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    backup = Path(sys.argv[1]).resolve()
    if backup.is_relative_to(Path.cwd().resolve()):
        sys.exit("The backup folder must be outside the repository.")
    backup.mkdir(parents=True, exist_ok=True)

    seen: dict[str, str] = {}
    before = after = 0
    worst = 99.0
    for png in sorted(SRC.glob("*.png")):
        data = png.read_bytes()
        before += len(data)
        digest = hashlib.sha256(data).hexdigest()
        if digest in seen:
            print(f"duplicate of {seen[digest]}: {png.name}")
        else:
            seen[digest] = png.name
            im = Image.open(png)
            im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") and "transparency" in im.info or im.mode == "RGBA" else "RGB")
            out = SRC / f"{slug(png.name)}.webp"
            if out.exists():
                sys.exit(f"name clash: {out}")
            im.save(out, "WEBP", quality=QUALITY, method=6)
            p = psnr(im, Image.open(out))
            worst = min(worst, p)
            after += out.stat().st_size
            print(f"{out.name}: {len(data) // 1024} KB -> {out.stat().st_size // 1024} KB, PSNR {p:.1f} dB")
        shutil.move(str(png), backup / png.name)

    print(f"\n{len(seen)} images: {before / 1e6:.1f} MB PNG -> {after / 1e6:.1f} MB WebP; lowest PSNR {worst:.1f} dB")
    print(f"PNG originals moved to {backup}")


if __name__ == "__main__":
    main()
