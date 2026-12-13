"""Darken/warm the skin in a base-color texture. Usage: skintone.py in.jpg out.png [strength]
strength: 0 = untouched, 1 = full match to character 1's face colour. 0.5 is what ikhwan liked
(1.0 read as too dark)."""
import sys
import numpy as np
from PIL import Image, ImageFilter

src, dst = sys.argv[1], sys.argv[2]
STRENGTH = float(sys.argv[3]) if len(sys.argv) > 3 else 0.5
FULL_MATCH = np.array([0.67, 0.54, 0.47])  # char 1 face / char 2 face, per RGB channel
gain = 1 + STRENGTH * (FULL_MATCH - 1)

im = Image.open(src).convert('RGB')
rgb = np.asarray(im).astype(np.float32)
hsv = np.asarray(im.convert('HSV')).astype(np.float32)
h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]

def ramp(x, a, b):
    return np.clip((x - a) / (b - a), 0, 1)

# Skin = warm hue (red/orange, wraps around 0), some saturation, not dark.
# Excludes the white shirt (low saturation) and black suit/hair (low value).
hue_w = np.maximum(ramp(h, 40, 28) * ramp(h, -1, 0), ramp(h, 235, 248))
mask = hue_w * ramp(s, 25, 55) * ramp(v, 70, 110) * (rgb[..., 0] > rgb[..., 2])
mask = np.asarray(Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))).astype(np.float32) / 255

out = rgb * (1 - mask[..., None]) + rgb * gain * mask[..., None]
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(dst)
Image.fromarray((mask * 255).astype(np.uint8)).save(dst.rsplit('.', 1)[0] + '-mask.png')
print('skin coverage', round(float((mask > 0.5).mean()), 3))
