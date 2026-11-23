"""Cyber City Darwin 3 mm MDF Trotec Speedy 360 cut sheet generator.

Usage:
  python3 gen.py          # generates the 9 new model cut sheets into ../
  python3 gen.py --all    # also regenerates bus-cutsheet.svg & public-building-cutsheet.svg

Layer rules for Trotec Ruby:
  Red hairline (#ff0000, 0.1 mm)  = Cut right through 3 mm MDF
  Blue hairline (#0000ff, 0.1 mm) = Vector score / fold / glazing line
  Black fill (#000000)            = Raster engrave (text converted to vector outlines)
  Green fill (#00aa00)            = Operator part labels (switch off in Ruby)
"""
import math
import os
import sys
from glyphs import text_outline
from models_signs_vehicles import (
    build_hwy_signs,
    build_cdu_sign,
    build_police_vehicle,
)
from models_buildings import (
    build_home2,
    build_home1,
    build_data_centre,
    build_hospital,
    build_watertower,
    build_shopping_centre,
)
from models_carousel import build_waterfront_carousel

HERE = os.path.dirname(os.path.abspath(__file__))
OUT_DIR = os.path.abspath(os.path.join(HERE, ".."))

T = 3.0  # material thickness mm
CUT = 'fill="none" stroke="#ff0000" stroke-width="0.1"'
SCORE = 'fill="none" stroke="#0000ff" stroke-width="0.1"'
ENG = 'fill="#000000" stroke="none"'


def wall(w, h, nseg, keep_even, ox, oy):
    seg = h / nseg
    pts = []

    def xin(i, side):
        notch = (i % 2 == 1) if keep_even else (i % 2 == 0)
        if side == "L":
            return ox + (T if notch else 0)
        return ox + w - (T if notch else 0)

    pts.append((xin(0, "L"), oy))
    pts.append((xin(0, "R"), oy))
    for i in range(nseg):
        x = xin(i, "R")
        pts.append((x, oy + i * seg))
        pts.append((x, oy + (i + 1) * seg))
    pts.append((xin(nseg - 1, "L"), oy + h))
    for i in reversed(range(nseg)):
        x = xin(i, "L")
        pts.append((x, oy + (i + 1) * seg))
        pts.append((x, oy + i * seg))
    d = "M" + " L".join(f"{x:.2f},{y:.2f}" for x, y in pts) + " Z"
    return f'<path d="{d}" {CUT}/>'


def rect(x, y, w, h, style, rx=0):
    return f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" rx="{rx}" {style}/>'


def line(x1, y1, x2, y2, style=SCORE):
    return f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" {style}/>'


def circle(cx, cy, r, style):
    return f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{r:.2f}" {style}/>'


def text(s, x, y, cap, style=ENG, weight="bold", italic=False):
    return text_outline(s, x, y, cap, style=style, weight=weight, italic=italic)


def label(s, x, y):
    p, _ = text(s, x, y, 2.2, style='fill="#00aa00" stroke="none"', weight="normal")
    return p


def svg(parts, W, H, name):
    out = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}mm" height="{H}mm" viewBox="0 0 {W} {H}">\n'
        + "\n".join(parts)
        + "\n</svg>\n"
    )
    with open(os.path.join(OUT_DIR, name), "w", encoding="utf-8") as f:
        f.write(out)


def palm(P, px, py, h, r=11.0, tw=4.0):
    cx = px + r
    pts = []
    for k in range(15):
        a = math.pi + k * math.pi / 14.0
        rr = r if k % 2 == 0 else r * 0.62
        pts.append((cx + rr * math.cos(a), py + r + rr * math.sin(a) * 0.9))
    d = "M%.2f,%.2f " % (cx - tw / 2, py + r) + " ".join("L%.2f,%.2f" % p for p in pts)
    for p in [
        (cx + tw / 2, py + r),
        (cx + tw / 2, py + r + h),
        (cx + T, py + r + h),
        (cx + T, py + r + h + T + 1),
        (cx - T, py + r + h + T + 1),
        (cx - T, py + r + h),
        (cx - tw / 2, py + r + h),
    ]:
        d += " L%.2f,%.2f" % p
    P.append(f'<path d="{d} Z" {CUT}/>')
    for k in range(1, int(h // 4)):
        P.append(line(cx - tw / 2, py + r + k * 4, cx + tw / 2, py + r + k * 4))


# ---------------- BUS: 150 long x 55 wide x 60 tall ----------------
def bus():
    L, Hh, Wd = 150.0, 60.0, 55.0
    n = 5
    P = []
    g = 8
    lab = 4

    def side(ox, oy, doors):
        P.append(wall(L, Hh, n, True, ox, oy))
        P.append(line(ox + T, oy + 38, ox + L - T, oy + 38))
        if doors:
            for dx in (6, 80):
                P.append(rect(ox + dx, oy + 10, 16, 46, SCORE))
                P.append(line(ox + dx + 8, oy + 10, ox + dx + 8, oy + 56))
            wins = [(25, 52), (99, 45)]
        else:
            wins = [(10, 62), (78, 62)]
        for wx, ww in wins:
            P.append(rect(ox + wx, oy + 10, ww, 22, SCORE, rx=1.2))
            k = 3 if ww < 50 else 4
            for i in range(1, k):
                P.append(line(ox + wx + ww * i / k, oy + 10, ox + wx + ww * i / k, oy + 32))
        for cx in (33, 117):
            P.append(f'<path d="M{ox+cx-10:.2f},{oy+Hh:.2f} A10,10 0 0 1 {ox+cx+10:.2f},{oy+Hh:.2f}" {SCORE}/>')
        _, w = text("Darwinbus", 0, 0, 3.4, italic=True)
        tx = ox + (45 + (80 - 45 - w) / 2 if doors else (L - w) / 2)
        p, _ = text("Darwinbus", tx, oy + 48.2, 3.4, italic=True)
        P.append(p)
        p, _ = text("111", ox + 6, oy + 7.2, 3.4)
        P.append(p)
        return w

    y = g + lab
    w = side(g, y, True)
    P.append(label("SIDE, DOOR SIDE", g, y - 2))
    y += Hh + g + lab
    side(g, y, False)
    P.append(label("SIDE, DRIVER SIDE", g, y - 2))
    y += Hh + g + lab
    fx = g
    P.append(wall(Wd, Hh, n, False, fx, y))
    P.append(label("FRONT, 5 MM LED HOLES", fx, y - 2))
    P.append(rect(fx + 7, y + 11, Wd - 14, 25, SCORE, rx=2))
    P.append(rect(fx + 11, y + 3.5, Wd - 22, 5, SCORE))
    P.append(line(fx + T, y + 41, fx + Wd - T, y + 41))
    for cx in (fx + 11, fx + Wd - 11):
        P.append(circle(cx, y + 50, 2.5, CUT))
    bx = fx + Wd + g
    P.append(wall(Wd, Hh, n, False, bx, y))
    P.append(label("BACK", bx, y - 2))
    P.append(rect(bx + 9, y + 10, Wd - 18, 18, SCORE, rx=1.5))
    P.append(line(bx + T, y + 41, bx + Wd - T, y + 41))
    for cx in (bx + 9, bx + Wd - 9):
        P.append(rect(cx - 2, y + 45, 4, 8, SCORE))
    wx = bx + Wd + g
    for i in range(2):
        for j in range(2):
            cx = wx + 10 + i * 22
            cy = y + 10 + j * 22
            P.append(circle(cx, cy, 9, CUT))
            P.append(circle(cx, cy, 5.5, SCORE))
            P.append(circle(cx, cy, 2, SCORE))
    P.append(label("WHEELS x4", wx, y - 2))
    y += Hh + g + lab
    P.append(rect(g, y, L, Wd, CUT, rx=2))
    P.append(label("ROOF, LIFTS OFF", g, y - 2))
    y += Wd + g + lab
    P.append(rect(g, y, L - 2 * T - 0.4, Wd - 2 * T - 0.4, CUT))
    P.append(label("ROOF LOCATOR, GLUE UNDER ROOF, CENTRED", g, y - 2))
    y += Wd - 2 * T - 0.4 + g + lab
    P.append(rect(g, y, L, Wd, CUT))
    P.append(circle(g + L - 20, y + Wd / 2, 6, CUT))
    P.append(label("FLOOR, 12 MM CABLE HOLE", g, y - 2))
    y += Wd + g + lab
    P.append(rect(g, y, 44, 20, CUT))
    P.append(rect(g + 50, y, 34, 15, CUT))
    P.append(label("ROOF UNIT, 2 LAYERS", g, y - 2))
    y += 20 + g
    Wt = max(L + 2 * g, wx + 41 + g)
    svg(P, Wt, y, "bus-cutsheet.svg")
    return (Wt, y)


# ---------------- PUBLIC BUILDING (Parliament House): 180 x 100 x 80 ----------------
def building():
    W, Hh, D = 180.0, 80.0, 100.0
    n = 9
    g = 8
    lab = 4
    P = []
    bays = 7
    bw = 20.0
    m = 10.0
    sw = (W - 2 * m - bays * bw) / (bays - 1)
    ox = g
    y = g + lab

    def bayx(i):
        return ox + m + i * (bw + sw)

    P.append(wall(W, Hh, n, True, ox, y))
    P.append(label("FRONT WALL, SCORED DETAIL", ox, y - 2))
    for i in range(bays):
        x = bayx(i)
        if i == bays // 2:
            P.append(rect(x + 2, y + 40, bw - 4, Hh - 40 - 4, SCORE))
            P.append(line(x + bw / 2, y + 40, x + bw / 2, y + Hh - 4))
            P.append(rect(x - 1, y + 33, bw + 2, 5, SCORE))
            continue
        for r in range(7):
            for c in range(4):
                sx, sy = x + c * 5, y + 9 + r * 5
                P.append(rect(sx, sy, 5, 5, SCORE))
                if (r + c) % 2 == 0:
                    P.append(line(sx, sy, sx + 5, sy + 5))
                    P.append(line(sx + 5, sy, sx, sy + 5))
        P.append(rect(x + 2, y + 52, bw - 4, Hh - 52 - 4, SCORE))
    y += Hh + g + lab
    P.append(rect(ox, y, W, Hh, CUT))
    P.append(label("COLONNADE OVERLAY, GLUE ON FRONT WALL", ox, y - 2))
    for i in range(bays):
        P.append(rect(bayx(i), y + 6, bw, Hh - 6 - 4, CUT))
    y += Hh + g + lab
    P.append(wall(W, Hh, n, True, ox, y))
    P.append(label("BACK WALL, CABLE PORT AND VENTS", ox, y - 2))
    P.append(rect(ox + W / 2 - 20, y + Hh - 20, 40, 15, CUT, rx=2))
    for i in range(6):
        P.append(rect(ox + W / 2 - 42 + i * 15, y + 10, 9, 3, CUT, rx=1.5))
    y += Hh + g + lab
    P.append(wall(D, Hh, n, False, ox, y))
    P.append(label("SIDE WALL", ox, y - 2))
    px0 = ox + D + g
    palm(P, px0, y, 42)
    palm(P, px0 + 25, y, 32)
    palm(P, px0 + 50, y, 42)
    P.append(label("PALMS, TAB INTO BASE SLOTS", px0, y - 2))
    yb = y + Hh + g
    X2 = ox + W + g + 4
    y = g + lab
    P.append(rect(X2, y, W + 30, D + 30, CUT))
    P.append(label("ROOF, LIFTS OFF, OVERHANGS 15 MM", X2, y - 2))
    y += D + 30 + g + lab
    P.append(rect(X2, y, W - 2 * T - 0.4, D - 2 * T - 0.4, CUT))
    P.append(label("ROOF LOCATOR, GLUE UNDER ROOF, CENTRED", X2, y - 2))
    y += D - 2 * T - 0.4 + g + lab
    BW, BD = W + 30, D + 45
    P.append(rect(X2, y, BW, BD, CUT))
    P.append(label("BASE, PI 4 MOUNT HOLES M2.5 (58 x 49)", X2, y - 2))
    fx, fy = X2 + 15, y + 10
    P.append(rect(fx, fy, W, D, SCORE))
    P.append(rect(fx + T, fy + T, W - 2 * T, D - 2 * T, SCORE))
    hx, hy = fx + T + 20, fy + T + 22.5
    for dx in (0, 58):
        for dy in (0, 49):
            P.append(circle(hx + dx, hy + dy, 1.4, CUT))
    for sx in (X2 + 35, X2 + 70, X2 + BW - 41):
        P.append(rect(sx, y + BD - 14, 2 * T, T, CUT))
    P.append(wall(D, Hh, n, False, X2 + BW + g, g + lab))
    P.append(label("SIDE WALL", X2 + BW + g, g + lab - 2))
    P.append(rect(X2 + BW + g, g + lab + Hh + g + lab, 12, W - 10, CUT))
    P.append(label("STEP STRIP", X2 + BW + g, g + lab + Hh + g + lab - 2))
    y += BD + g
    Wt = X2 + BW + g + D + g
    Ht = max(y, yb)
    svg(P, Wt, Ht, "public-building-cutsheet.svg")
    return (Wt, Ht)


if __name__ == "__main__":
    if "--all" in sys.argv:
        print("bus-cutsheet.svg:", bus())
        print("public-building-cutsheet.svg:", building())

    jobs = [
        ("hwy-signs-cutsheet.svg", build_hwy_signs),
        ("cdu-entrance-sign-cutsheet.svg", build_cdu_sign),
        ("police-vehicle-cutsheet.svg", build_police_vehicle),
        ("home2-stilt-house-cutsheet.svg", build_home2),
        ("home1-verandah-house-cutsheet.svg", build_home1),
        ("data-centre-cutsheet.svg", build_data_centre),
        ("hospital-cutsheet.svg", build_hospital),
        ("watertower-cutsheet.svg", build_watertower),
        ("shopping-centre-cutsheet.svg", build_shopping_centre),
        ("waterfront-carousel-cutsheet.svg", build_waterfront_carousel),
    ]
    for fname, fn in jobs:
        dims = fn(OUT_DIR)
        print(f"{fname:36s} -> {dims[0]:.1f} x {dims[1]:.1f} mm")
