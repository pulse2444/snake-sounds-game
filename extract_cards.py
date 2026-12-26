#!/usr/bin/env python3
import os
import subprocess
import tempfile

BASE_DIR = "/home/alby/.gemini/antigravity/scratch/snake-sounds-game"
OUT_DIR = os.path.join(BASE_DIR, "assets", "cards")
CONTACT_PATH = "/home/alby/.gemini/antigravity/brain/78d25812-f147-4219-bd05-2842cb0595e2/scratch/cards_contact_sheet.png"
UPLOAD_DIR = "/home/alby/.gemini/antigravity/brain/78d25812-f147-4219-bd05-2842cb0595e2/.user_uploaded"

SHEETS = [
    {
        "name": "initial",
        "src": os.path.join(UPLOAD_DIR, "media_1798170511801_fb8d2803.jpg"),
        "corners": (111, 192, 650, 198, 653, 876, 103, 880),
        "words": ["sun", "sink", "sick", "same", "sit", "sing", "sad", "see", "sock"],
    },
    {
        "name": "medial",
        "src": os.path.join(UPLOAD_DIR, "media_1798170511778_6b51252c.jpg"),
        "corners": (106, 208, 653, 184, 692, 876, 130, 900),
        "words": ["icing", "whistle", "listen", "castle", "person", "pencil", "inside", "outside", "dinosaur"],
    },
    {
        "name": "final",
        "src": os.path.join(UPLOAD_DIR, "media_1798170511789_4715aef5.jpg"),
        "corners": (132, 185, 697, 199, 682, 915, 107, 893),
        "words": ["ice", "yes", "kiss", "nice", "dice", "house", "mouse", "bus", "horse"],
    },
]

# Optional per-card fine-tuning overrides: (left, top, right, bottom, tag_w, tag_h)
CARD_OVERRIDES = {}


def read_ppm(data: bytes):
    idx = 0
    tokens = []
    n = len(data)
    while len(tokens) < 4:
        while idx < n and data[idx : idx + 1] in b" \t\r\n":
            idx += 1
        if data[idx : idx + 1] == b"#":
            while idx < n and data[idx : idx + 1] != b"\n":
                idx += 1
            continue
        start = idx
        while idx < n and data[idx : idx + 1] not in b" \t\r\n":
            idx += 1
        tokens.append(data[start:idx].decode("ascii"))
    idx += 1  # single whitespace byte
    magic = tokens[0]
    w, h, maxval = int(tokens[1]), int(tokens[2]), int(tokens[3])
    assert magic == "P6" and maxval == 255, f"Unexpected PPM: {tokens}"
    return w, h, bytearray(data[idx:])


def write_ppm(w: int, h: int, buf: bytearray, path: str):
    with open(path, "wb") as f:
        f.write(f"P6\n{w} {h}\n255\n".encode("ascii"))
        f.write(buf)


def erase_skin_pixels(w: int, h: int, buf: bytearray):
    # Remove warm skin-tone fingertip pixels without touching neutral black/gray ink
    for i in range(0, w * h * 3, 3):
        r, g, b = buf[i], buf[i + 1], buf[i + 2]
        mx = r if r >= g and r >= b else (g if g >= b else b)
        mn = r if r <= g and r <= b else (g if g <= b else b)
        if (mx - mn) > 20 and r > b + 12:
            buf[i] = 255
            buf[i + 1] = 255
            buf[i + 2] = 255


def remove_border_touching_blobs(cell_w: int, cell_h: int, raw_gray: bytes, path_out: str):
    # Convert to binary mask check for tiny stray border lines on outer 3px edges only
    # (Mostly handled by cropping cleanly)
    pass


def extract_all():
    os.makedirs(OUT_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(CONTACT_PATH), exist_ok=True)

    cell_w, cell_h = 300, 350
    sheet_w, sheet_h = cell_w * 3, cell_h * 3  # 900 x 1050

    with tempfile.TemporaryDirectory() as tmp:
        all_tile_paths = []
        for sheet in SHEETS:
            tlx, tly, trx, try_, brx, bry, blx, bly = sheet["corners"]
            distort = (
                f"{tlx},{tly} 0,0 "
                f"{trx},{try_} {sheet_w},0 "
                f"{brx},{bry} {sheet_w},{sheet_h} "
                f"{blx},{bly} 0,{sheet_h}"
            )
            ppm_bytes = subprocess.check_output([
                "magick",
                sheet["src"],
                "-virtual-pixel", "white",
                "-define", f"distort:viewport={sheet_w}x{sheet_h}+0+0",
                "-distort", "Perspective", distort,
                "+repage",
                "-depth", "8",
                "ppm:-",
            ])
            w, h, buf = read_ppm(ppm_bytes)
            assert w == sheet_w and h == sheet_h, f"Got {w}x{h}"

            # Save raw warped sheet with faint 3x3 guide overlay to scratch for quick corner verification
            warped_raw_path = os.path.join(os.path.dirname(CONTACT_PATH), f"warped_{sheet['name']}.png")
            raw_ppm = os.path.join(tmp, f"{sheet['name']}_raw.ppm")
            write_ppm(w, h, buf, raw_ppm)
            subprocess.check_call([
                "magick", raw_ppm,
                "-stroke", "red", "-strokewidth", "2",
                "-draw", f"line {cell_w},0 {cell_w},{sheet_h} line {cell_w*2},0 {cell_w*2},{sheet_h} line 0,{cell_h} {sheet_w},{cell_h} line 0,{cell_h*2} {sheet_w},{cell_h*2}",
                warped_raw_path
            ])

            erase_skin_pixels(w, h, buf)

            clean_ppm = os.path.join(tmp, f"{sheet['name']}_clean.ppm")
            write_ppm(w, h, buf, clean_ppm)

            for idx, word in enumerate(sheet["words"]):
                r, c = divmod(idx, 3)
                x0 = c * cell_w
                y0 = r * cell_h

                crop_l, crop_t, crop_r, crop_b, tag_w, tag_h = CARD_OVERRIDES.get(
                    word, (12, 12, 28, 62, 58, 34)
                )
                cw = cell_w - crop_l - crop_r
                ch = cell_h - crop_t - crop_b
                cx = x0 + crop_l
                cy = y0 + crop_t

                out_png = os.path.join(OUT_DIR, f"{word}.png")

                # 1. Crop cell, normalize uneven paper illumination, clean levels, blank top-left /s/X tag
                #    DivideSrc (with blurred bg as src) computes original / blurred_bg
                extra_draws = []
                if word == "sick":
                    # Erase faint shadow edge left by fingertip in empty upper-right space
                    extra_draws += ["-draw", f"polygon 155,0 {cw},0 {cw},135 190,112 155,55"]
                norm_png = os.path.join(tmp, f"{word}_norm.png")
                subprocess.check_call([
                    "magick",
                    clean_ppm,
                    "-crop", f"{cw}x{ch}+{cx}+{cy}",
                    "+repage",
                    "-colorspace", "Gray",
                    "(", "+clone", "-blur", "0x24", ")",
                    "-compose", "DivideSrc",
                    "-composite",
                    "-level", "30%,76%",
                    "-fill", "white",
                    "-draw", f"rectangle 0,0 {tag_w},{tag_h}",
                    *extra_draws,
                    norm_png,
                ])

                # 2. Convert white background to transparent with #1e293b dark slate charcoal ink,
                #    trim excess whitespace, and center-fit onto 320x320 transparent canvas.
                #    -negate turns black ink into white alpha, and -alpha shape tints with #1e293b.
                subprocess.check_call([
                    "magick",
                    norm_png,
                    "-negate",
                    "-background", "#1e293b",
                    "-alpha", "shape",
                    "-fuzz", "5%",
                    "-trim",
                    "+repage",
                    "-resize", "280x280",
                    "-gravity", "center",
                    "-background", "none",
                    "-extent", "320x320",
                    out_png,
                ])

                # Build labeled cream card tile for contact sheet
                tile_png = os.path.join(tmp, f"tile_{word}.png")
                subprocess.check_call([
                    "magick",
                    "-size", "220x250",
                    "xc:#fffaf0",
                    "-stroke", "#e5d5b7",
                    "-strokewidth", "2",
                    "-fill", "#fffaf0",
                    "-draw", "roundrectangle 4,4 215,245 18,18",
                    "-stroke", "none",
                    "(", out_png, "-resize", "190x190", ")",
                    "-gravity", "north",
                    "-geometry", "+0+14",
                    "-composite",
                    "-fill", "#1e293b",
                    "-pointsize", "24",
                    "-gravity", "south",
                    "-annotate", "+0+14", word,
                    tile_png,
                ])
                all_tile_paths.append(tile_png)
                print(f"Extracted {word} -> {out_png}")

        # Arrange 27 cards in a 9x3 contact sheet (or 6 cols? 9 rows x 3 cols is tall; let's do 9 cols x 3 rows -> 1980x750!)
        # Actually 9x3 (3 rows of 9 cards, one row per sheet!) is super clear and matches Initial/Medial/Final!
        subprocess.check_call([
            "magick",
            "montage",
            *all_tile_paths,
            "-tile", "9x3",
            "-geometry", "+6+6",
            "-background", "#f3e8d2",
            CONTACT_PATH,
        ])
        print(f"Contact sheet written to {CONTACT_PATH}")


if __name__ == "__main__":
    extract_all()
