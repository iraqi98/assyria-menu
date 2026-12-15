"""
Card thumbnails: public/images/**/<name>.webp -> <name>-thumb.webp (176x176, center-cropped square).
Covers subfolders too, e.g. public/images/items/09.webp -> items/09-thumb.webp.

Cards show photos at 88px, so 176px covers 2x screens. The full photo is only
loaded when the photo dialog opens.

    python scripts/make-thumbs.py          # make missing thumbs only
    python scripts/make-thumbs.py --force  # remake all of them

Needs Pillow (pip install pillow).
"""

import sys
from pathlib import Path

from PIL import Image, ImageOps

SIZE = 176
QUALITY = 75
MIN_QUALITY = 50  # busy photos step down from QUALITY until they fit MAX_BYTES
MAX_BYTES = 10 * 1024
IMAGES = Path(__file__).resolve().parent.parent / "public" / "images"


def main() -> int:
    force = "--force" in sys.argv
    made = skipped = 0
    too_big = []
    for src in sorted(IMAGES.rglob("*.webp")):
        if src.stem.endswith("-thumb"):
            continue
        dst = src.with_name(f"{src.stem}-thumb.webp")
        if dst.exists() and not force and dst.stat().st_mtime >= src.stat().st_mtime:
            skipped += 1
            continue
        with Image.open(src) as im:
            # Square crop from the center (cards use object-cover), then resize
            thumb = ImageOps.fit(im.convert("RGB"), (SIZE, SIZE), Image.LANCZOS)
            for q in range(QUALITY, MIN_QUALITY - 1, -5):
                thumb.save(dst, "WEBP", quality=q, method=6)
                if dst.stat().st_size <= MAX_BYTES:
                    break
            if q < QUALITY:
                print(f"{dst.name}: quality {q}")
        size = dst.stat().st_size
        made += 1
        if size > MAX_BYTES:
            too_big.append(f"{dst.name} ({size / 1024:.1f}KB)")
    print(f"made {made}, up to date {skipped}")
    if too_big:
        print("over 10KB:", ", ".join(too_big))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
