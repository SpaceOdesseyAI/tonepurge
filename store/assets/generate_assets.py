#!/usr/bin/env python3
"""TonePurge App Store icon + promo screenshots (design mockups).
Code-drawn with PIL so all text is exact. Screenshots are layout mockups:
replace the phone UI with real-device captures in the same layout before submission.
"""
import math, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
BOLD = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"

CRIMSON = (200, 16, 46)
CRIMSON_D = (143, 10, 32)
CRIMSON_L = (232, 60, 88)
INK = (28, 28, 30)
MUTED = (110, 110, 115)
BG = (250, 246, 243)
CARD = (255, 255, 255)
LINE = (232, 226, 222)
CYAN = (30, 155, 224)
CYAN_L = (140, 210, 245)
GREEN = (28, 165, 90)
AMBER = (245, 166, 35)

def font(path, size):
    return ImageFont.truetype(path, int(size))

def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))

def vgrad(w, h, top, bottom):
    img = Image.new("RGB", (w, h), top)
    d = ImageDraw.Draw(img)
    for y in range(h):
        d.line([(0, y), (w, y)], fill=lerp(top, bottom, y / max(h - 1, 1)))
    return img

def diag_grad(w, h, c1, c2):
    small = Image.new("RGB", (256, 256))
    px = small.load()
    for y in range(256):
        for x in range(256):
            px[x, y] = lerp(c1, c2, (x + y) / 510)
    return small.resize((w, h), Image.BILINEAR)

def rr(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)

def text_w(d, s, f):
    return d.textbbox((0, 0), s, font=f)[2]

def wrap(d, s, f, maxw):
    words, lines, cur = s.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if text_w(d, t, f) <= maxw or not cur:
            cur = t
        else:
            lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def center_text(d, cx, y, s, f, fill, lh=1.18):
    for line in s.split("\n"):
        w = text_w(d, line, f)
        d.text((cx - w / 2, y), line, font=f, fill=fill)
        y += f.size * lh
    return y

def speaker(d, cx, cy, s, color):
    """Speaker glyph centered at cx,cy; s = overall height."""
    bw, bh = s * 0.30, s * 0.42          # body
    x0 = cx - s * 0.52
    d.rounded_rectangle([x0, cy - bh / 2, x0 + bw, cy + bh / 2], radius=s * 0.06, fill=color)
    cone = [(x0 + bw * 0.55, cy - bh * 0.32), (cx + s * 0.08, cy - s * 0.5),
            (cx + s * 0.08, cy + s * 0.5), (x0 + bw * 0.55, cy + bh * 0.32)]
    d.polygon(cone, fill=color)
    for i, r in enumerate((0.30, 0.47, 0.64)):
        a = 255 - i * 70
        box = [cx + s * 0.02 - s * r, cy - s * r, cx + s * 0.02 + s * r, cy + s * r]
        d.arc(box, start=-52, end=52, fill=color, width=max(2, int(s * 0.085)))

def droplet(d, cx, cy, s, color):
    """Water droplet, s = height."""
    r = s * 0.34
    d.ellipse([cx - r, cy + s * 0.5 - 2 * r, cx + r, cy + s * 0.5], fill=color)
    d.polygon([(cx - r * 0.92, cy + s * 0.16), (cx + r * 0.92, cy + s * 0.16),
               (cx, cy - s * 0.5)], fill=color)
    hr = r * 0.34
    d.ellipse([cx - r * 0.52, cy + s * 0.08, cx - r * 0.52 + hr, cy + s * 0.08 + hr * 1.5],
              fill=(255, 255, 255))

# ---------------------------------------------------------------- icon
def make_icon():
    SS, S = 4, 1024
    img = diag_grad(S * SS, S * SS, CRIMSON_L, CRIMSON_D).convert("RGB")
    d = ImageDraw.Draw(img, "RGBA")
    # soft radial highlight top-left
    glow = Image.new("L", (S * SS, S * SS), 0)
    gd = ImageDraw.Draw(glow)
    gd.ellipse([-S * SS * 0.35, -S * SS * 0.45, S * SS * 0.75, S * SS * 0.65], fill=70)
    glow = glow.filter(ImageFilter.GaussianBlur(160 * SS // 4))
    img = Image.composite(Image.new("RGB", img.size, (255, 120, 140)), img, glow)
    d = ImageDraw.Draw(img, "RGBA")
    # faint concentric rings bottom-right
    for r in (0.42, 0.60, 0.78):
        R = S * SS * r
        d.ellipse([S * SS * 0.98 - R, S * SS * 1.02 - R, S * SS * 0.98 + R, S * SS * 1.02 + R],
                  outline=(255, 255, 255, 36), width=10 * SS)
    # giant white speaker
    speaker(d, S * SS * 0.40, S * SS * 0.56, S * SS * 0.62, (255, 255, 255, 255))
    # ejected droplet upper-right + motion dots
    droplet(d, S * SS * 0.80, S * SS * 0.24, S * SS * 0.30, CYAN + (255,))
    for (x, y, r) in ((0.665, 0.335, 0.020), (0.615, 0.395, 0.014), (0.575, 0.445, 0.009)):
        R = S * SS * r
        d.ellipse([S * SS * x - R, S * SS * y - R, S * SS * x + R, S * SS * y + R],
                  fill=CYAN_L + (235,))
    img = img.resize((S, S), Image.LANCZOS).convert("RGB")  # no alpha, no rounded corners
    img.save(os.path.join(HERE, "icon-1024.png"))
    for px in (180, 120):
        img.resize((px, px), Image.LANCZOS).save(os.path.join(HERE, f"icon-{px}.png"))
    return img

# ---------------------------------------------------------------- phone UI pieces
def pill(d, cx, y, s, f, bg, fg, pad_x=34, pad_y=14):
    w = text_w(d, s, f) + pad_x * 2
    h = f.size + pad_y * 2
    rr(d, [cx - w / 2, y, cx + w / 2, y + h], h / 2, fill=bg)
    d.text((cx - text_w(d, s, f) / 2, y + pad_y - 4), s, font=f, fill=fg)
    return y + h

def mode_row(d, x, y, w, title, sub, tag, tag_bg, tag_fg, icon_color):
    h = 168
    rr(d, [x, y, x + w, y + h], 36, fill=CARD, outline=LINE, width=3)
    d.ellipse([x + 36, y + 36, x + 132, y + 132], fill=icon_color)
    speaker(d, x + 80, y + 84, 62, (255, 255, 255))
    d.text((x + 168, y + 34), title, font=font(BOLD, 46), fill=INK)
    d.text((x + 168, y + 94), sub, font=font(REG, 36), fill=MUTED)
    if tag:
        f = font(BOLD, 32)
        tw = text_w(d, tag, f) + 44
        rr(d, [x + w - tw - 36, y + 52, x + w - 36, y + 116], 32, fill=tag_bg)
        d.text((x + w - tw - 36 + 22, y + 66), tag, font=f, fill=tag_fg)
    return y + h

def ui_home(d, x, y, w):
    d.text((x, y), "TonePurge", font=font(BOLD, 84), fill=INK)
    d.text((x, y + 108), "Speaker Cleaner", font=font(REG, 44), fill=MUTED)
    cx, cy, R = x + w / 2, y + 640, 300
    for r, a in ((R + 70, 26), (R + 38, 44)):
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=CRIMSON + (a,), width=6)
    d.ellipse([cx - R, cy - R, cx + R, cy + R], fill=CRIMSON)
    speaker(d, cx - 30, cy - 70, 240, (255, 255, 255))
    center_text(d, cx, cy + 92, "Clean", font(BOLD, 72), (255, 255, 255))
    yy = cy + R + 90
    yy = mode_row(d, x, yy, w, "Water Eject", "165 Hz · guided", "FREE",
                  (223, 245, 232), GREEN, CYAN) + 30
    yy = mode_row(d, x, yy, w, "Dust Clean", "Targeted sweep", "PRO",
                  (253, 232, 236), CRIMSON, AMBER) + 30
    mode_row(d, x, yy, w, "Deep Clean", "Extended range", "PRO",
             (253, 232, 236), CRIMSON, CRIMSON)

def ui_water(d, x, y, w):
    center_text(d, x + w / 2, y, "Water Eject", font(BOLD, 72), INK)
    pill(d, x + w / 2, y + 116, "First session free", font(BOLD, 36),
         (223, 245, 232), GREEN)
    cx, cy, R = x + w / 2, y + 780, 330
    d.arc([cx - R, cy - R, cx + R, cy + R], start=0, end=360, fill=(240, 230, 228), width=34)
    d.arc([cx - R, cy - R, cx + R, cy + R], start=-90, end=150, fill=CRIMSON, width=34)
    droplet(d, cx, cy - 150, 190, CYAN)
    center_text(d, cx, cy + 6, "165 Hz", font(BOLD, 104), INK)
    center_text(d, cx, cy + 140, "00:42 remaining", font(REG, 44), MUTED)
    center_text(d, cx, cy + R + 80, "Keep the speaker facing down.\nHaptics on.", font(REG, 42), MUTED)
    bw = w * 0.72
    rr(d, [cx - bw / 2, cy + R + 260, cx + bw / 2, cy + R + 404], 72, fill=INK)
    center_text(d, cx, cy + R + 296, "Stop", font(BOLD, 56), (255, 255, 255))

def ui_modes(d, x, y, w):
    d.text((x, y), "Cleaning Modes", font=font(BOLD, 72), fill=INK)
    d.text((x, y + 100), "Purpose-built, not one generic tone",
           font=font(REG, 40), fill=MUTED)
    rows = [("Water Eject", "165 Hz · push water out", CYAN),
            ("Dust Clean", "Sweep for dust & lint", AMBER),
            ("Deep Clean", "Extended range, stubborn muffling", CRIMSON),
            ("Frequency Sweep", "20 Hz – 20 kHz full range", (124, 92, 220)),
            ("Stereo Test", "Left / right channel check", GREEN)]
    yy = y + 230
    for t, s, c in rows:
        yy = mode_row(d, x, yy, w, t, s, "", None, None, c) + 34
    pill(d, x + w / 2, yy + 16, "Cleaning history included", font(BOLD, 38),
         (253, 232, 236), CRIMSON)

def ui_stereo(d, x, y, w):
    center_text(d, x + w / 2, y, "Stereo Test", font(BOLD, 72), INK)
    center_text(d, x + w / 2, y + 104, "Check each speaker after cleaning",
                font(REG, 42), MUTED)
    cy, R = y + 620, 172
    for cx, lab, col, on in ((x + w * 0.27, "L", CRIMSON, True),
                             (x + w * 0.73, "R", (235, 230, 228), False)):
        d.ellipse([cx - R, cy - R, cx + R, cy + R], fill=col)
        center_text(d, cx, cy - 78, lab, font(BOLD, 150),
                    (255, 255, 255) if on else MUTED)
        center_text(d, cx, cy + R + 36, "Playing" if on else "Tap to play",
                    font(BOLD, 42), CRIMSON if on else MUTED)
    # balance bar
    bx, bw, by = x + 60, w - 120, cy + R + 240
    rr(d, [bx, by, bx + bw, by + 26], 13, fill=(238, 232, 230))
    rr(d, [bx, by, bx + bw * 0.30, by + 26], 13, fill=CRIMSON)
    d.ellipse([bx + bw * 0.30 - 34, by - 21, bx + bw * 0.30 + 34, by + 47],
              fill=(255, 255, 255), outline=LINE, width=4)
    center_text(d, x + w / 2, by + 110, "Left channel clear and balanced",
                font(REG, 44), INK)
    bw2 = w * 0.72
    rr(d, [x + w / 2 - bw2 / 2, by + 260, x + w / 2 + bw2 / 2, by + 404], 72, fill=CRIMSON)
    center_text(d, x + w / 2, by + 296, "Play Right", font(BOLD, 56), (255, 255, 255))

def ui_safe(d, x, y, w):
    center_text(d, x + w / 2, y, "Deep Clean", font(BOLD, 72), INK)
    pill(d, x + w / 2, y + 116, "Guided volume ramp-up", font(BOLD, 36),
         (253, 232, 236), CRIMSON)
    # ascending volume bars
    base, bw, gap = y + 980, 92, 36
    total = 7 * bw + 6 * gap
    bx = x + (w - total) / 2
    for i in range(7):
        h = 130 + i * 78
        col = CRIMSON if i < 5 else (240, 222, 222)
        rr(d, [bx + i * (bw + gap), base - h, bx + i * (bw + gap) + bw, base], 24, fill=col)
    center_text(d, x + w / 2, base + 50, "Volume rises gradually — never a blast",
                font(REG, 42), MUTED)
    yy = base + 190
    for t in ("Clear timer on every session", "Stop anytime, one tap",
              "Stop if you hear distortion"):
        d.ellipse([x + 40, yy + 8, x + 92, yy + 60], fill=(223, 245, 232))
        d.line([(x + 54, yy + 34), (x + 64, yy + 46), (x + 80, yy + 22)],
               fill=GREEN, width=8)
        d.text((x + 124, yy), t, font=font(REG, 44), fill=INK)
        yy += 104
    bw2 = w * 0.72
    rr(d, [x + w / 2 - bw2 / 2, yy + 60, x + w / 2 + bw2 / 2, yy + 204], 72, fill=INK)
    center_text(d, x + w / 2, yy + 96, "Stop", font(BOLD, 56), (255, 255, 255))

def plan_card(d, x, y, w, title, price, sub, badge, selected):
    h = 252
    rr(d, [x, y, x + w, y + h], 40, fill=(255, 248, 249) if selected else CARD,
       outline=CRIMSON if selected else LINE, width=7 if selected else 3)
    d.text((x + 48, y + 40), title, font=font(BOLD, 52), fill=INK)
    d.text((x + 48, y + 118), sub, font=font(REG, 40), fill=MUTED)
    f = font(BOLD, 60)
    d.text((x + w - text_w(d, price, f) - 48, y + 52), price, font=f, fill=INK)
    if badge:
        bf = font(BOLD, 32)
        tw = text_w(d, badge, bf) + 48
        rr(d, [x + w - tw - 40, y - 30, x + w - 40, y + 34], 32, fill=CRIMSON)
        d.text((x + w - tw - 40 + 24, y - 16), badge, font=bf, fill=(255, 255, 255))
    # radio
    cx, cy, r = x + w - 84, y + h - 72, 30
    d.ellipse([cx - r, cy - r, cx + r, cy + r],
              outline=CRIMSON if selected else (205, 200, 198), width=6)
    if selected:
        d.ellipse([cx - 15, cy - 15, cx + 15, cy + 15], fill=CRIMSON)
    return y + h

def ui_paywall(d, x, y, w):
    center_text(d, x + w / 2, y, "TonePurge Pro", font(BOLD, 80), INK)
    center_text(d, x + w / 2, y + 116, "All modes. Annual or lifetime — your choice.",
                font(REG, 42), MUTED)
    yy = y + 280
    yy = plan_card(d, x, yy, w, "Yearly", "$19.99",
                   "3-day free trial · under $0.39/week", "BEST VALUE", True) + 44
    yy = plan_card(d, x, yy, w, "Lifetime", "$34.99",
                   "One-time · no subscription", "", False) + 44
    yy = plan_card(d, x, yy, w, "Weekly", "$4.99",
                   "Billed weekly · cancel anytime", "", False) + 70
    rr(d, [x, yy, x + w, yy + 156], 78, fill=CRIMSON)
    center_text(d, x + w / 2, yy + 42, "Start Free Trial", font(BOLD, 58), (255, 255, 255))
    center_text(d, x + w / 2, yy + 210,
                "Auto-renews unless cancelled 24h before\ntrial ends. Restore Purchases · Terms · Privacy",
                font(REG, 36), MUTED, lh=1.35)

SHOTS = [
    ("You get what you\npay for.",
     "Precision-tuned speaker cleaning.\nBuilt like a tool, not a toy.", ui_home),
    ("Water in your\nspeaker? Eject it.",
     "Guided 165 Hz water-eject mode with\ntimer and haptics. First session free.", ui_water),
    ("More than one\ngeneric tone.",
     "Purpose-built modes for water, dust and\ndeep cleaning, plus a full frequency sweep.", ui_modes),
    ("Hear left.\nHear right.",
     "Stereo channel test to check each\nspeaker after cleaning.", ui_stereo),
    ("Safe by\ndesign.",
     "Guided volume ramp-up, clear timers,\nstop anytime. No guesswork.", ui_safe),
    ("Annual, or pay\nonce for lifetime.",
     "Your choice. One-time lifetime available —\nno subscription required.", ui_paywall),
]

def make_shot(idx, headline, sub, ui_fn, W, H):
    SS = 2
    img = vgrad(W * SS, H * SS, (253, 244, 241), (255, 255, 255))
    d = ImageDraw.Draw(img, "RGBA")
    # faint crimson rings top-right
    for r in (0.30, 0.46, 0.62):
        R = W * SS * r
        d.ellipse([W * SS * 1.02 - R, -H * SS * 0.06 - R, W * SS * 1.02 + R, -H * SS * 0.06 + R],
                  outline=CRIMSON + (30,), width=5 * SS)
    cx = W * SS / 2
    y = center_text(d, cx, 170 * SS, headline, font(BOLD, 118 * SS), INK, lh=1.12)
    center_text(d, cx, y + 36 * SS, sub, font(REG, 47 * SS), MUTED, lh=1.32)
    # phone frame (cropped by canvas bottom, standard promo layout)
    pw, ph = 1000 * SS, 2160 * SS
    px, py = (W * SS - pw) / 2, 880 * SS
    shadow = Image.new("RGBA", img.size, (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.rounded_rectangle([px, py + 26 * SS, px + pw, py + ph], radius=150 * SS,
                         fill=(90, 20, 35, 90))
    img.paste(Image.alpha_composite(img.convert("RGBA"),
              shadow.filter(ImageFilter.GaussianBlur(40 * SS))).convert("RGB"), (0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    rr(d, [px, py, px + pw, py + ph], 150 * SS, fill=(24, 24, 27))
    inset = 26 * SS
    rr(d, [px + inset, py + inset, px + pw - inset, py + ph - inset], 126 * SS,
       fill=(252, 250, 249))
    # dynamic island + status time
    iw, ih = 300 * SS, 84 * SS
    rr(d, [cx - iw / 2, py + 52 * SS, cx + iw / 2, py + 52 * SS + ih], ih / 2, fill=(24, 24, 27))
    d.text((px + 92 * SS, py + 66 * SS), "9:41", font=font(BOLD, 44 * SS), fill=INK)
    # UI drawn in 1x phone coordinates scaled by SS via a temp layer
    layer = Image.new("RGBA", (948, 2108), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer, "RGBA")
    ui_fn(ld, 64, 170, 820)
    layer = layer.resize((948 * SS, 2108 * SS), Image.LANCZOS)
    img.paste(layer, (int(px + inset), int(py + inset)), layer)
    return img.resize((W, H), Image.LANCZOS).convert("RGB")

def main():
    make_icon()
    print("icon done")
    for i, (h, s, fn) in enumerate(SHOTS, 1):
        img = make_shot(i, h, s, fn, 1320, 2868)
        img.save(os.path.join(HERE, "screenshots-6.9", f"{i:02d}.png"))
        img.resize((1290, 2796), Image.LANCZOS).save(
            os.path.join(HERE, "screenshots-6.7", f"{i:02d}.png"))
        # App Store Connect required iPhone Dynamic Island (medium) slot.
        os.makedirs(os.path.join(HERE, "screenshots-1179x2556"), exist_ok=True)
        crop_h = round(img.width * 2556 / 1179)
        y = (img.height - crop_h) // 2
        img.crop((0, y, img.width, y + crop_h)).resize(
            (1179, 2556), Image.LANCZOS).save(
            os.path.join(HERE, "screenshots-1179x2556", f"{i:02d}.png"))
        print("shot", i, "done")

if __name__ == "__main__":
    main()
