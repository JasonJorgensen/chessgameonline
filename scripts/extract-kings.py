#!/usr/bin/env python3
"""Extract white and black king pieces from screenshots, remove background."""

from __future__ import annotations

from pathlib import Path

from PIL import Image
import numpy as np

BG_GREY = [(242, 242, 242), (245, 245, 245), (240, 240, 240), (250, 250, 250)]
BG_PURPLE = [
    (123, 104, 173),
    (138, 111, 194),
    (200, 185, 220),
    (180, 165, 210),
    (153, 133, 191),
    (160, 140, 200),
    (170, 150, 205),
]
TOLERANCE_GREY = 12
TOLERANCE_PURPLE = 45


def is_bg(pixel: tuple[int, int, int], *, skip_white: bool = True) -> bool:
    r, g, b = pixel[:3]
    if skip_white and r > 235 and g > 235 and b > 235:
        return False
    for bg in BG_GREY:
        if all(abs(c - bc) <= TOLERANCE_GREY for c, bc in zip((r, g, b), bg)):
            return True
    for bg in BG_PURPLE:
        if all(abs(c - bc) <= TOLERANCE_PURPLE for c, bc in zip((r, g, b), bg)):
            return True
    return False


def remove_bg(arr: np.ndarray) -> None:
    for y in range(arr.shape[0]):
        for x in range(arr.shape[1]):
            p = tuple(int(c) for c in arr[y, x, :3])
            if is_bg(p):
                arr[y, x, 3] = 0


def ensure_white_opaque(arr: np.ndarray) -> None:
    for y in range(arr.shape[0]):
        for x in range(arr.shape[1]):
            r, g, b, a = arr[y, x]
            if r > 230 and g > 230 and b > 230 and a < 255:
                arr[y, x, 3] = 255


def remove_corner_notation(arr: np.ndarray) -> None:
    """Remove the 'e' file notation from bottom-right corner."""
    h, w = arr.shape[:2]
    x_start = int(w * 0.85)
    y_start = int(h * 0.85)
    for y in range(y_start, h):
        for x in range(x_start, w):
            r, g, b = arr[y, x, :3]
            if r > 200 and g > 200 and b > 200:
                arr[y, x, 3] = 0


def main() -> None:
    assets = Path(
        "/home/robot_controller/.cursor/projects/home-robot-controller-openclaw/assets"
    )
    out_dir = Path(__file__).resolve().parent.parent / "public" / "pieces" / "pawns"
    out_dir.mkdir(parents=True, exist_ok=True)

    # White king: lavender bg
    src_w = assets / "Screenshot_from_2026-03-07_23-50-39-11dd8d8a-97eb-40ac-8be0-8f99dc87a61c.png"
    img_w = Image.open(src_w).convert("RGBA")
    arr_w = np.array(img_w)
    remove_bg(arr_w)
    ensure_white_opaque(arr_w)
    remove_corner_notation(arr_w)
    Image.fromarray(arr_w, "RGBA").save(out_dir / "wK.png", "PNG")
    print(f"Saved {out_dir / 'wK.png'}")

    # Black king: light grey bg
    src_b = assets / "Screenshot_from_2026-03-07_23-51-00-fe956596-be46-41ff-b94f-9be87c6c5858.png"
    img_b = Image.open(src_b).convert("RGBA")
    arr_b = np.array(img_b)
    remove_bg(arr_b)
    Image.fromarray(arr_b, "RGBA").save(out_dir / "bK.png", "PNG")
    print(f"Saved {out_dir / 'bK.png'}")


if __name__ == "__main__":
    main()
