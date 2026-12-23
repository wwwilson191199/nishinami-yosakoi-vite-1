#!/usr/bin/env python3
"""
Optional Offline 4K Hero Photo Upscaler (Preserves Facial Integrity)
Upscales public/images/vyf2.jpg (or public/images/festivals/vyf2.jpg) to 3840px 4K
using Lanczos-3 resampling + YCbCr skin-protected luminance detail recovery.

Usage:
  pip install pillow numpy
  python scripts/upscale-hero.py
"""
from pathlib import Path
import numpy as np
from PIL import Image

CANDIDATES = [
    Path("public/images/vyf2.jpg"),
    Path("public/images/festivals/vyf2.jpg"),
]

src = next((p for p in CANDIDATES if p.exists()), None)
if not src:
    raise SystemExit("Could not find vyf2.jpg in public/images/ or public/images/festivals/")

im = Image.open(src).convert("RGB")
w, h = im.size
target_w = max(w, min(3840, w * 2))
target_h = round(h * (target_w / w))
print(f"Upscaling {src} from {w}x{h} -> {target_w}x{target_h} with facial protection...")

up = im.resize((target_w, target_h), Image.Resampling.LANCZOS)
arr = np.array(up, dtype=np.float32)
R, G, B = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

Y  = 0.299 * R + 0.587 * G + 0.114 * B
Cb = 128.0 - 0.168736 * R - 0.331264 * G + 0.5 * B
Cr = 128.0 + 0.5 * R - 0.418688 * G - 0.081312 * B

def blur3x3(ch):
    p = np.pad(ch, 1, mode="edge")
    hb = (p[:, :-2] + 2.0 * p[:, 1:-1] + p[:, 2:]) * 0.25
    return (hb[:-2, :] + 2.0 * hb[1:-1, :] + hb[2:, :]) * 0.25

detail = Y - blur3x3(blur3x3(Y))
cb_d = np.maximum(0.0, np.abs(Cb - 105.0) - 14.0) / 18.0
cr_d = np.maximum(0.0, np.abs(Cr - 152.0) - 14.0) / 18.0
skin = np.clip(1.0 - np.maximum(cb_d, cr_d), 0.0, 1.0)

cored = np.sign(detail) * np.maximum(0.0, np.abs(detail) - 1.8)
cored = np.clip(cored, -19.0, 19.0)
gain = 0.90 * (1.0 - 0.70 * skin)
delta = np.clip(Y + gain * cored, 0.0, 255.0) - Y

out = Image.fromarray(np.clip(arr + delta[:, :, None], 0.0, 255.0).astype(np.uint8))
dest = Path("public/images/vyf2.jpg")
out.save(dest, "JPEG", quality=95, subsampling=0)
print(f"Saved crisp 4K hero image to {dest} ({dest.stat().st_size / 1024:.0f} KB)")
