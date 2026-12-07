"""
Turn the archived originals (assets/images/*.webp, full size, q92 — see archive-originals.py)
into web-ready masters in assets/photos/<area>/<name>.webp, which the site imports.

Why: next/image re-encodes each master to AVIF/WebP per requested width, but large sources
slow the optimiser and bloat the repo. Masters are sized to at most 2x their largest display
size (web-performance rule), WebP q85 (method 6), metadata stripped.

Run from the repo root (Pillow required):  python -I scripts/images/optimise-photos.py [filter]
To swap a picture: change the source file name in MAP below and run again.
"""
from pathlib import Path
from PIL import Image

SRC = Path("assets/images")
OUT = Path("assets/photos")

# target path -> (source file, max width in px)
MAP = {
    # Landing page
    "home/hero-sangam.webp": ("golden-dawn-at-triveni-sangam.webp", 1672),
    "home/hero-sangam-mobile.webp": ("saffron-sadhu-at-the-golden-river-dawn.webp", 1122),
    "home/hero-mela-city.webp": ("twilight-mela-camp-along-the-river.webp", 1672),
    "home/hero-kalpvas.webp": ("twilight-pilgrims-among-lantern-lit-tents.webp", 1672),
    "home/hero-akharas.webp": ("saffron-pilgrims-at-the-trident-gate.webp", 1672),
    "home/hero-tents-dusk.webp": ("saffron-flags-over-a-sunset-tent-city.webp", 1672),
    "home/world-triveni-sangam.webp": ("sunset-confluence-festival-aerial-panorama.webp", 1280),
    "home/world-kalpvas.webp": ("twilight-pilgrimage-camp-with-lanterns.webp", 1280),
    "home/world-akharas.webp": ("golden-sadhu-campfire-gathering.webp", 1280),
    "home/world-mela-city.webp": ("illuminated-riverside-festival-camp-at-dusk.webp", 1280),
    "home/interest-spiritual-journeys.webp": ("golden-pilgrims-by-the-riverside.webp", 720),
    "home/interest-rituals-practices.webp": ("sunrise-river-offering-with-diya.webp", 720),
    "home/interest-culture-arts.webp": ("devotional-music-under-marigold-garlands.webp", 720),
    "home/interest-people-communities.webp": ("communal-khichdi-feast-at-dawn.webp", 720),
    "home/interest-mela-city.webp": ("golden-pilgrimage-across-the-pontoon-bridge.webp", 720),
    "home/interest-sacred-geography.webp": ("aerial-river-confluence-with-boats.webp", 720),
    "home/story-people-of-the-mela.webp": ("golden-portrait-of-a-saffron-sadhu.webp", 900),
    "home/map-mela-city.webp": ("riverside-camp-and-confluence-panorama.webp", 1200),
    "home/banner-tent-city-dawn.webp": ("sunrise-festival-encampment-by-the-river.webp", 1672),
    # "A day at the Mela" pinned scroll story (full-bleed, landscape)
    "home/day-dawn.webp": ("sunrise-river-offering-with-brass-pot.webp", 1672),
    "home/day-morning.webp": ("golden-morning-pilgrims-and-gulls.webp", 1672),
    "home/day-katha.webp": ("saffron-teachings-under-the-golden-tent.webp", 1672),
    "home/day-sunset.webp": ("golden-pilgrims-crossing-at-sunset.webp", 1672),
    "home/day-aarti.webp": ("twilight-ghat-aarti-with-glowing-lamps.webp", 1672),
    # Sacred Sites (only places with a picture; real temples need real photos, G-01)
    "places/index.webp": ("sunrise-ritual-by-the-riverside.webp", 1672),
    "places/triveni-sangam.webp": ("sunrise-prayers-on-the-sacred-river.webp", 1672),
    "places/bade-hanuman-mandir.webp": ("devotees-entering-the-riverside-temple.webp", 1672),
    # Snan Parva calendar
    "snan/index.webp": ("golden-dawn-pilgrims-by-the-river.webp", 1672),
    "snan/makar-sankranti.webp": ("golden-morning-river-pilgrimage.webp", 1672),
    "snan/paush-purnima.webp": ("dawn-ritual-at-the-tent-camp.webp", 1672),
    "snan/mauni-amavasya.webp": ("misty-riverbank-pilgrimage-at-dawn.webp", 1672),
    "snan/basant-panchami.webp": ("sunrise-pilgrims-by-the-sacred-river.webp", 1672),
    "snan/maghi-purnima.webp": ("moonlit-riverside-ghat-camp.webp", 1672),
    "snan/maha-shivratri.webp": ("riverside-shivling-ritual-at-night.webp", 1672),
    # Pilgrim's Handbook
    "guides/handbook.webp": ("rustic-devotional-travel-still-life.webp", 1672),
    "guides/kalpvas.webp": ("elderly-woman-reading-in-a-riverside-shelter.webp", 1672),
    "guides/getting-there.webp": ("golden-dawn-pilgrimage-journey.webp", 1672),
    "guides/guidelines.webp": ("winter-travel-essentials-flat-lay.webp", 1672),
    "guides/help.webp": ("guidance-at-the-pilgrimage-aid-tent.webp", 1672),
    "guides/stay.webp": ("cozy-riverside-glamping-tent.webp", 1672),
    "guides/facilities.webp": ("pilgrims-filling-water-at-a-camp.webp", 1672),
}


def save_master(src: Path, dst: Path, max_w: int) -> None:
    im = Image.open(src).convert("RGB")
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, "WEBP", quality=85, method=6)


def save_bells(src: Path, dst: Path, height: int = 232) -> None:
    """Key out the flat magenta background, crop to the art, keep alpha."""
    im = Image.open(src).convert("RGB")
    px = im.load()
    alpha = Image.new("L", im.size)
    a = alpha.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b = px[x, y]
            # Distance from pure magenta (255, 0, 255): 0 = background, >= 160 = solid.
            d = max(255 - r, g, 255 - b)
            a[x, y] = 0 if d < 60 else 255 if d >= 160 else round((d - 60) * 255 / 100)
            if 0 < a[x, y] < 255:  # de-fringe the pink halo on soft edges
                px[x, y] = (min(r, 200), g, min(b, g + 40))
    rgba = im.convert("RGBA")
    rgba.putalpha(alpha)
    rgba = rgba.crop(alpha.getbbox())
    w = round(rgba.width * height / rgba.height)
    rgba = rgba.resize((w, height), Image.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    rgba.save(dst, "WEBP", quality=90, alpha_quality=100, method=6)


def main() -> None:
    import sys

    # Optional filter: only targets containing this text (e.g. "home/day-"); bells are skipped.
    only = sys.argv[1] if len(sys.argv) > 1 else None
    if not only:
        # Full run: clear generated masters first, so old names or formats don't linger.
        for old in OUT.glob("*/*"):
            if old.suffix in (".jpg", ".png", ".webp"):
                old.unlink()
    total = count = 0
    for target, (name, max_w) in MAP.items():
        if only and only not in target:
            continue
        dst = OUT / target
        save_master(SRC / name, dst, max_w)
        total += dst.stat().st_size
        count += 1
    if not only:
        bells = OUT / "home/bells.webp"
        save_bells(SRC / "brass-bells-and-marigold-on-red-rope.webp", bells)
        total += bells.stat().st_size
        count += 1
    print(f"{count} files, {total / 1024 / 1024:.1f} MB in {OUT}")


if __name__ == "__main__":
    main()
