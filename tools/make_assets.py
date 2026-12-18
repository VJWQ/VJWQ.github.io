#!/usr/bin/env python3
"""Regenerate the optimised images the homepage loads.

Usage:  python3 tools/make_assets.py            # rebuild everything listed below
        python3 tools/make_assets.py imgs/x.png  # add one new publication figure

Each publication figure becomes assets/pubs/<name>.webp (<=960px wide) and
assets/pubs/<name>-sm.webp (<=480px wide). Originals in imgs/ are left untouched.
"""
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBS = ["iam", "vcr", "transges", "iccv25", "socialgesture", "avgaze", "avconv",
        "acl23", "egogan", "ego4d", "ijcv1", "tip", "repin-cover",
        "lerf", "egou", "egoforge", "pointtrack", "socialai"]
FLAGS = ["cn", "hk", "mo", "us", "kh", "sg", "my", "au", "fr", "lu", "dk", "no",
         "is", "se", "fi", "pl", "de", "be", "es", "il", "qa", "ca"]


def flat(im):
    """Flatten transparency onto white so figures sit cleanly on the white mat."""
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[-1])
        return bg
    return im.convert("RGB")


def fit(im, w):
    if im.width <= w:
        return im
    return im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)


def pub(src):
    src = Path(src)
    im = flat(Image.open(src))
    out = ROOT / "assets" / "pubs"
    fit(im, 960).save(out / f"{src.stem}.webp", "WEBP", quality=82, method=6)
    fit(im, 480).save(out / f"{src.stem}-sm.webp", "WEBP", quality=80, method=6)
    print("pub ", src.stem)


def main():
    if len(sys.argv) > 1:
        for p in sys.argv[1:]:
            pub(p)
        return
    for n in PUBS:
        for ext in ("png", "jpg"):
            p = ROOT / "imgs" / f"{n}.{ext}"
            if p.exists():
                pub(p)
                break
    im = flat(Image.open(ROOT / "imgs" / "photo.jpg"))
    fit(im, 880).save(ROOT / "assets" / "portrait.webp", "WEBP", quality=86, method=6)
    fit(im, 1200).save(ROOT / "assets" / "portrait-og.jpg", "JPEG", quality=84)
    for f in FLAGS:
        im = Image.open(ROOT / "country" / f"{f}.png").convert("RGBA")
        im.resize((72, 72), Image.LANCZOS).save(ROOT / "assets" / "flags" / f"{f}.webp", "WEBP", quality=88, method=6)
    print("portrait + flags done")


if __name__ == "__main__":
    main()
