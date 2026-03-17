#!/usr/bin/env python3
"""Extract white pawn from image, create black pawn variant, save as PNGs."""

from __future__ import annotations

from pathlib import Path

from PIL import Image
import numpy as np

# Background colors to make transparent
BG_GREY = [(242, 242, 242), (245, 245, 245), (240, 240, 240), (250, 250, 250)]
BG_PURPLE = [
    (123, 104, 173),
    (138, 111, 194),
    (200, 185, 220),
    (180, 165, 210),
    (153, 133, 191),  # lavender #9985bf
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
    """Ensure white pawn body and highlights are solid, not transparent."""
    for y in range(arr.shape[0]):
        for x in range(arr.shape[1]):
            r, g, b, a = arr[y, x]
            if r > 230 and g > 230 and b > 230 and a < 255:
                arr[y, x, 3] = 255


def main() -> None:
    assets = Path(
        "/home/robot_controller/.cursor/projects/home-robot-controller-openclaw/assets"
    )
    out_dir = Path(__file__).resolve().parent.parent / "public" / "pieces" / "pawns"
    out_dir.mkdir(parents=True, exist_ok=True)

    # White pawn: purple bg (solid white reference)
    src_w = assets / "Screenshot_from_2026-03-07_23-30-52-3af6482a-3b5e-477f-83fd-281141b26fea.png"
    if not src_w.exists():
        src_w = assets / "Screenshot_from_2026-03-07_23-30-52-f0d01188-986c-4754-93de-6aa4cd3eee16.png"
    img_w = Image.open(src_w).convert("RGBA")
    arr_w = np.array(img_w)
    remove_bg(arr_w)
    ensure_white_opaque(arr_w)
    Image.fromarray(arr_w, "RGBA").save(out_dir / "wP.png", "PNG")
    print(f"Saved {out_dir / 'wP.png'}")

    # Black pawn: lavender bg (solid dark gray reference)
    src_b = assets / "Screenshot_from_2026-03-07_23-30-27-29f16bfc-08dc-4491-a709-66f8681d5b07.png"
    if not src_b.exists():
        src_b = assets / "Screenshot_from_2026-03-07_23-30-00-1b6cadcb-6960-4157-98ad-815f11559d91.png"
    img_b = Image.open(src_b).convert("RGBA")
    arr_b = np.array(img_b)
    remove_bg(arr_b)
    Image.fromarray(arr_b, "RGBA").save(out_dir / "bP.png", "PNG")
    print(f"Saved {out_dir / 'bP.png'}")


if __name__ == "__main__":
    main()
