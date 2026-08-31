#!/usr/bin/env python3
"""Turn approved client photos into web assets.

Source of truth is client-assets/original. We do not upscale — every photo is
kept at native resolution and simply re-encoded to WebP, so the grid tiles and
portrait cards on the new site stay sharp instead of soft.

Two of the source files are side-by-side before/after composites; those get
split on the white gutter so the site can show them in a drag-to-compare slider.

Usage:  python3 scripts/process-assets.py
Requires Pillow (stdlib otherwise). Outputs are committed, so this only needs
re-running if the client sends new photos.
"""

import os
import shutil
from io import BytesIO

from PIL import Image, ImageCms

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
SRC = os.path.join(SITE, "client-assets", "original")
OUT = os.path.join(SITE, "public", "images")

QUALITY = 86

# Descriptive names only. The original site credited individual groomers in its
# alt text, but did so inconsistently (the same photo is "groomed by Sheila" on
# one page and "by Jennifer" on another) and Sheila no longer appears in recent
# reviews — so we describe the dog instead of guessing at credit.
RENAME = {
    "183-1920w.jpg": "doodle-cream-standing",
    "278-1920w.jpg": "poodle-black-bows",
    "615-1920w.jpg": "cocker-spaniel-black",
    "617-1920w.jpg": "golden-retriever-table",
    "621-1920w.jpg": "toy-poodle-orange-bandana",
    "623-1920w.jpg": "yorkie-blue-bandana",
    "625-1920w.jpg": "groomer-with-bichon",
    "627-1920w.jpg": "shih-tzu-brown-bandana",
    "629-1920w.jpg": "schnauzer-red-bandana",
    "631-1920w.jpg": "aussie-brown-white",
    "633-1920w.jpg": "poodle-apricot-front",
    "639-1920w.png": "bedlingtons-pair",
    "641-1920w.png": "yorkie-plaid-bandana",
    "facebook-1749311202692522.jpg": "golden-dog-pink-floral-bandana",
    "facebook-1744345063189136.jpg": "honey-plaid-bandana",
}

# file -> (left_end, right_start) of the white gutter between the two panels
SPLIT = {
    "282-2-1920w.jpg": ("transform-poodle", 299, 312),
    "635-1920w.jpg": ("transform-terrier", 299, 312),
}

# Too small to earn a place on the page (127x172 and up-scaled logo art).
SKIP = {"619-1920w.jpg", "280-1920w.png"}


def save(im, name):
    path = os.path.join(OUT, name + ".webp")
    im.save(path, "WEBP", quality=QUALITY, method=6)
    print(f"  {name}.webp  {im.width}x{im.height}  {os.path.getsize(path) // 1024}KB")


def open_rgb(path):
    """Open an image in sRGB so embedded wide-gamut profiles stay accurate."""
    im = Image.open(path)
    icc_profile = im.info.get("icc_profile")
    if not icc_profile:
        return im.convert("RGB")

    source_profile = ImageCms.ImageCmsProfile(BytesIO(icc_profile))
    srgb_profile = ImageCms.createProfile("sRGB")
    return ImageCms.profileToProfile(
        im, source_profile, srgb_profile, outputMode="RGB"
    )


def trim_border(im):
    """Several scrapes carry a 1-2px white frame from the old site's styling."""
    bg = Image.new(im.mode, im.size, im.getpixel((0, 0)))
    from PIL import ImageChops

    diff = ImageChops.difference(im, bg)
    box = diff.getbbox()
    if box and (box[2] - box[0]) > im.width * 0.8 and (box[3] - box[1]) > im.height * 0.8:
        return im.crop(box)
    return im


def main():
    os.makedirs(OUT, exist_ok=True)
    print("Writing to", OUT)

    for src, name in RENAME.items():
        p = os.path.join(SRC, src)
        if not os.path.exists(p):
            print(f"  !! missing {src}")
            continue
        im = open_rgb(p)
        save(trim_border(im), name)

    for src, (name, left_end, right_start) in SPLIT.items():
        p = os.path.join(SRC, src)
        if not os.path.exists(p):
            print(f"  !! missing {src}")
            continue
        im = open_rgb(p)
        w, h = im.size
        save(trim_border(im.crop((0, 0, left_end, h))), f"{name}-before")
        save(trim_border(im.crop((right_start, 0, w, h))), f"{name}-after")

    # The vectorized wordmark lives in public/ directly.
    logo = os.path.join(HERE, "poodle-mark.svg")
    if os.path.exists(logo):
        shutil.copy(logo, os.path.join(SITE, "public", "poodle-mark.svg"))
        print("  poodle-mark.svg copied")

    print("done. skipped:", ", ".join(sorted(SKIP)))


if __name__ == "__main__":
    main()
