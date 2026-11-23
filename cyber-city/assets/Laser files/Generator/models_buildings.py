"""Parametric 3 mm MDF Trotec Speedy 360 cut sheets for Cyber City Darwin buildings:
4. home2-stilt-house-cutsheet.svg   (home2.jpeg / Residence 2 + Starlink Dishy roof pad)
5. home1-verandah-house-cutsheet.svg (home1.jpeg / Residences 1 & 3 elevated louvred house)
6. data-centre-cutsheet.svg         (data-centre.jpeg / Darwin Data Centre & BMS)
7. hospital-cutsheet.svg            (Royal-Darwin-Hospital.jpeg / RDH + St John Ambulance)
8. watertower-cutsheet.svg          (iconic-watertower-bagot-rd.jpeg / Cockatoo Water Tower)
9. shopping-centre-cutsheet.svg     (shopping-centre.jpeg / Casuarina Square & 4WD)
"""
import math
import os
from glyphs import text_outline

T = 3.0
CUT = 'fill="none" stroke="#ff0000" stroke-width="0.1"'
SCORE = 'fill="none" stroke="#0000ff" stroke-width="0.1"'
ENG = 'fill="#000000" stroke="none"'


def rect(x, y, w, h, style=CUT, rx=0):
    r_attr = f' rx="{rx:.2f}"' if rx else ""
    return f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}"{r_attr} {style}/>'


def line(x1, y1, x2, y2, style=SCORE):
    return f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" {style}/>'


def circle(cx, cy, r, style=CUT):
    return f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{r:.2f}" {style}/>'


def ellipse(cx, cy, rx, ry, style=CUT):
    return f'<ellipse cx="{cx:.2f}" cy="{cy:.2f}" rx="{rx:.2f}" ry="{ry:.2f}" {style}/>'


def poly(pts, style=CUT, closed=True):
    d = "M" + " L".join(f"{x:.2f},{y:.2f}" for x, y in pts) + (" Z" if closed else "")
    return f'<path d="{d}" {style}/>'


def label(s, x, y):
    p, _ = text_outline(s, x, y, 2.2, style='fill="#00aa00" stroke="none"', weight="normal")
    return p


def wall(w, h, nseg, keep_even, ox, oy):
    """Finger-jointed vertical wall matching gen.py convention."""
    seg = h / nseg
    pts = []

    def xin(i, side):
        notch = (i % 2 == 1) if keep_even else (i % 2 == 0)
        if side == "L":
            return ox + (T if notch else 0.0)
        return ox + w - (T if notch else 0.0)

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
    return poly(pts, CUT, True)


def stilt_wall(w, h_upper, h_stilt, nseg, keep_even, leg_xs, leg_w, ox, oy):
    """Finger-jointed upper wall (height h_upper) with integrated bottom stilt legs
    (dropping h_stilt + T tenon into base slots). leg_xs are left-offsets of each leg."""
    seg = h_upper / nseg
    pts = []

    def xin(i, side):
        notch = (i % 2 == 1) if keep_even else (i % 2 == 0)
        if side == "L":
            return ox + (T if notch else 0.0)
        return ox + w - (T if notch else 0.0)

    pts.append((xin(0, "L"), oy))
    pts.append((xin(0, "R"), oy))
    for i in range(nseg):
        x = xin(i, "R")
        pts.append((x, oy + i * seg))
        pts.append((x, oy + (i + 1) * seg))

    yb = oy + h_upper
    # Traverse bottom edge right-to-left adding stilt legs + 3mm tenons
    for lx in reversed(sorted(leg_xs)):
        pts.append((ox + lx + leg_w, yb))
        pts.append((ox + lx + leg_w, yb + h_stilt + T))
        pts.append((ox + lx, yb + h_stilt + T))
        pts.append((ox + lx, yb))
    pts.append((xin(nseg - 1, "L"), yb))

    for i in reversed(range(nseg)):
        x = xin(i, "L")
        pts.append((x, oy + (i + 1) * seg))
        pts.append((x, oy + i * seg))
    return poly(pts, CUT, True)


def palm(P, px, py, trunk_h, r=12.0, tw=4.2):
    """Darwin fan/coconut palm with 6 x 3 mm base tenon."""
    cx = px + r
    pts = [(cx - tw * 0.5, py + r)]
    for k in range(15):
        a = math.pi + k * math.pi / 14.0
        rr = r if k % 2 == 0 else r * 0.58
        pts.append((cx + rr * math.cos(a), py + r + rr * math.sin(a) * 0.92))
    pts += [
        (cx + tw * 0.5, py + r),
        (cx + tw * 0.5, py + r + trunk_h),
        (cx + T, py + r + trunk_h),
        (cx + T, py + r + trunk_h + T),
        (cx - T, py + r + trunk_h + T),
        (cx - T, py + r + trunk_h),
        (cx - tw * 0.5, py + r + trunk_h),
    ]
    P.append(poly(pts, CUT, True))
    for k in range(1, int(trunk_h // 4)):
        P.append(line(cx - tw * 0.5, py + r + k * 4.0, cx + tw * 0.5, py + r + k * 4.0, SCORE))
    return 2 * r, r + trunk_h + T


def shrub(P, sx, sy, w=38.0, h=22.0):
    """Tropical Darwin garden foliage screen with two 6 x 3 mm base tenons."""
    lobes = 9
    pts = [(sx, sy + h)]
    for i in range(lobes + 1):
        u = i / lobes
        ang = math.pi * u
        rad = (h - 3.0) * (0.72 + 0.28 * abs(math.sin(i * 1.7)))
        px = sx + w * 0.5 - (w * 0.5) * math.cos(ang)
        py = sy + h - rad * math.sin(ang)
        pts.append((px, min(sy + h - 2.0, max(sy, py))))
    t1, t2 = sx + w * 0.22, sx + w * 0.68
    pts += [
        (sx + w, sy + h),
        (t2 + 6.0, sy + h),
        (t2 + 6.0, sy + h + T),
        (t2, sy + h + T),
        (t2, sy + h),
        (t1 + 6.0, sy + h),
        (t1 + 6.0, sy + h + T),
        (t1, sy + h + T),
        (t1, sy + h),
    ]
    P.append(poly(pts, CUT, True))
    # Score tropical leaf veins
    for k in range(3):
        vx = sx + w * (0.25 + k * 0.25)
        P.append(line(vx, sy + h - 2.0, vx - 3.0 + k * 3.0, sy + 7.0, SCORE))
    return w, h + T


def pi4_holes(P, hx, hy):
    """Standard Raspberry Pi 4 M2.5 mounting pattern (58 x 49 mm)."""
    for dx in (0.0, 58.0):
        for dy in (0.0, 49.0):
            P.append(circle(hx + dx, hy + dy, 1.4, CUT))


def pizero_holes(P, hx, hy):
    """Standard Raspberry Pi Zero 2 WH M2.5 mounting pattern (58 x 23 mm)."""
    for dx in (0.0, 58.0):
        for dy in (0.0, 23.0):
            P.append(circle(hx + dx, hy + dy, 1.4, CUT))


def kerf_bend_zone(P, x, y, w, h, pitch=2.6):
    """Alternating living-hinge kerf cuts allowing 3 mm MDF to curve smoothly."""
    cols = int(w // pitch)
    ox = x + (w - cols * pitch) * 0.5
    gap = 3.2
    seg = (h - 2 * gap) * 0.5
    for c in range(1, cols):
        lx = ox + c * pitch
        if c % 2 == 0:
            P.append(line(lx, y + 2.0, lx, y + 2.0 + seg, CUT))
            P.append(line(lx, y + h - 2.0 - seg, lx, y + h - 2.0, CUT))
        else:
            P.append(line(lx, y + h * 0.5 - seg * 0.65, lx, y + h * 0.5 + seg * 0.65, CUT))


def write_svg(parts, W, H, out_path):
    content = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W:.1f}mm" height="{H:.1f}mm" '
        f'viewBox="0 0 {W:.1f} {H:.1f}">\n' + "\n".join(p for p in parts if p) + "\n</svg>\n"
    )
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(content)
    return (W, H)


# ---------------------------------------------------------------------------
# 4. RESIDENCE 2: ELEVATED DARWIN STILT HOUSE (home2.jpeg)
# ---------------------------------------------------------------------------
def build_home2(out_dir):
    P = []
    g = 8.0
    lab = 5.0
    W, D = 136.0, 86.0
    Hu, Hs = 40.0, 32.0  # 40mm upper living storey + 32mm Darwin stilts = 72mm + roof
    leg_w = 6.0
    f_legs = [8.0, 46.0, 84.0, W - 8.0 - leg_w]
    s_legs = [8.0, D - 8.0 - leg_w]

    def louvre_bank(ox, oy, bw, bh, slats=7):
        P.append(rect(ox, oy, bw, bh, SCORE))
        for i in range(1, slats):
            ly = oy + bh * i / slats
            P.append(line(ox, ly, ox + bw, ly, SCORE))

    def casement_pair(ox, oy, bw, bh):
        P.append(rect(ox, oy, bw, bh, SCORE))
        P.append(line(ox + bw * 0.5, oy, ox + bw * 0.5, oy + bh, SCORE))
        for r in (0.33, 0.67):
            P.append(line(ox, oy + bh * r, ox + bw, oy + bh * r, SCORE))

    # Column 1: Front wall, Back wall, Left & Right side walls
    y = g + lab
    P.append(label("FRONT STILT WALL (CASEMENT + LOUVRES)", g, y - 2))
    P.append(stilt_wall(W, Hu, Hs, 5, True, f_legs, leg_w, g, y))
    for k in range(4):
        P.append(line(g + T, y + 28.0 + k * 2.8, g + W - T, y + 28.0 + k * 2.8, SCORE))
    casement_pair(g + 14.0, y + 6.0, 26.0, 20.0)
    for b in range(3):
        louvre_bank(g + 54.0 + b * 22.0, y + 6.0, 19.0, 20.0, 8)
    y += Hu + Hs + T + g + lab

    P.append(label("BACK STILT WALL (LOUVRES + REAR STAIR DOOR)", g, y - 2))
    P.append(stilt_wall(W, Hu, Hs, 5, True, f_legs, leg_w, g, y))
    for k in range(4):
        P.append(line(g + T, y + 28.0 + k * 2.8, g + W - T, y + 28.0 + k * 2.8, SCORE))
    P.append(rect(g + 16.0, y + 8.0, 14.0, 29.0, SCORE))
    for b in range(3):
        louvre_bank(g + 44.0 + b * 25.0, y + 6.0, 21.0, 20.0, 8)
    y += Hu + Hs + T + g + lab

    P.append(label("LEFT & RIGHT SIDE STILT WALLS", g, y - 2))
    P.append(stilt_wall(D, Hu, Hs, 5, False, s_legs, leg_w, g, y))
    P.append(rect(g + 10.0, y + 6.0, 10.0, 8.0, SCORE))
    casement_pair(g + 30.0, y + 6.0, 24.0, 20.0)
    louvre_bank(g + 60.0, y + 6.0, 16.0, 20.0, 8)

    sx2 = g + D + g
    P.append(stilt_wall(D, Hu, Hs, 5, False, s_legs, leg_w, sx2, y))
    casement_pair(sx2 + 16.0, y + 6.0, 24.0, 20.0)
    louvre_bank(sx2 + 48.0, y + 6.0, 22.0, 20.0, 8)
    y += Hu + Hs + T + g + lab

    # Under-house laundry/core box (hides Pi Zero cable drop cleanly) + Foliage
    P.append(label("UNDER-HOUSE LAUNDRY CORE (60 x 40 x 32 MM, CABLE HIDING BOX)", g, y - 2))
    P.append(wall(60.0, Hs, 4, True, g, y))
    P.append(rect(g + 22.0, y + 6.0, 16.0, 24.0, SCORE))
    P.append(wall(60.0, Hs, 4, True, g + 66.0, y))
    P.append(rect(g + 82.0, y + 14.0, 28.0, 14.0, CUT, rx=2))  # cable pass-through
    P.append(wall(40.0, Hs, 4, False, g + 132.0, y))
    P.append(wall(40.0, Hs, 4, False, g + 178.0, y))
    col1_h = y + Hs + g

    # Column 2: Elevated floor (Pi Zero 2 WH mounts), Corrugated Lift-Off Roof + Dishy Pad, Oval Base, Palms
    X2 = max(sx2 + D, g + 218.0) + g + 6
    y2 = g + lab
    fw, fd = W - 2 * T - 0.4, D - 2 * T - 0.4
    P.append(label("UPPER FLOOR DECK (GLUE INSIDE WALL BASE, PI ZERO M2.5 58x23 + 12MM CABLE HOLE)", X2, y2 - 2))
    P.append(rect(X2, y2, fw, fd, CUT))
    pizero_holes(P, X2 + 18.0, y2 + 18.0)
    P.append(circle(X2 + fw - 24.0, y2 + fd * 0.5, 6.0, CUT))
    y2 += fd + g + lab

    rw, rd = W + 20.0, D + 20.0
    P.append(label("CORRUGATED ROOF, LIFTS OFF (INCLUDES 18x12 MM STARLINK DISHY PAD)", X2, y2 - 2))
    P.append(rect(X2, y2, rw, rd, CUT, rx=1.5))
    # Score hipped ridge & corrugated iron ribs
    ridge_m = 32.0
    P.append(line(X2 + ridge_m, y2 + rd * 0.5, X2 + rw - ridge_m, y2 + rd * 0.5, SCORE))
    P.append(line(X2, y2, X2 + ridge_m, y2 + rd * 0.5, SCORE))
    P.append(line(X2, y2 + rd, X2 + ridge_m, y2 + rd * 0.5, SCORE))
    P.append(line(X2 + rw, y2, X2 + rw - ridge_m, y2 + rd * 0.5, SCORE))
    P.append(line(X2 + rw, y2 + rd, X2 + rw - ridge_m, y2 + rd * 0.5, SCORE))
    for rx_rib in range(int(X2 + 6), int(X2 + rw - 5), 4):
        P.append(line(rx_rib, y2 + 2.0, rx_rib, y2 + rd - 2.0, SCORE))
    # Scored 18 x 12 mm Dishy locator pad on clear left-rear roof slope
    P.append(rect(X2 + 22.0, y2 + 14.0, 18.0, 12.0, SCORE, rx=1.0))
    y2 += rd + g + lab

    P.append(label("ROOF LOCATOR, GLUE UNDER ROOF, CENTRED", X2, y2 - 2))
    P.append(rect(X2, y2, fw, fd, CUT))
    y2 += fd + g + lab

    # Oval Base with exact stilt tenon slots + 12mm cable hole + palm & shrub slots
    bw, bd = 228.0, 152.0
    bcx, bcy = X2 + bw * 0.5, y2 + bd * 0.5
    P.append(label("OVAL PLINTH BASE (STILT SLOTS + PALM & FOLIAGE SLOTS + CABLE HOLE)", X2, y2 - 2))
    P.append(ellipse(bcx, bcy, bw * 0.5, bd * 0.5, CUT))
    hx0, hy0 = bcx - W * 0.5, bcy - D * 0.5 - 4.0
    P.append(rect(hx0, hy0, W, D, SCORE))
    for lx in f_legs:
        P.append(rect(hx0 + lx, hy0, leg_w, T, CUT))
        P.append(rect(hx0 + lx, hy0 + D - T, leg_w, T, CUT))
    for ly in s_legs:
        P.append(rect(hx0, hy0 + ly, T, leg_w, CUT))
        P.append(rect(hx0 + W - T, hy0 + ly, T, leg_w, CUT))
    P.append(circle(bcx + 18.0, bcy - 4.0, 6.0, CUT))
    P.append(rect(hx0 + W - 44.0, hy0 + D + 10.0, 6.0, T, CUT))
    P.append(rect(hx0 + W - 20.0, hy0 + D + 8.0, 6.0, T, CUT))
    P.append(rect(hx0 - 14.0, bcy - 14.0, T, 6.0, CUT))
    P.append(rect(hx0 - 14.0, bcy + 8.0, T, 6.0, CUT))
    y2 += bd + g

    # Column 3: Tall Darwin Palms x2 + Tropical Foliage Screens x2
    X3 = X2 + bw + g + 4
    y3 = g + lab
    P.append(label("PALMS x2 & FOLIAGE x2", X3, y3 - 2))
    pw1, ph1 = palm(P, X3, y3, 66.0, r=14.0, tw=4.2)
    pw2, ph2 = palm(P, X3 + pw1 + 6.0, y3 + 8.0, 56.0, r=12.0, tw=3.8)
    sy_sh = y3 + max(ph1, ph2 + 8.0) + g
    sw1, sh1 = shrub(P, X3, sy_sh, 44.0, 26.0)
    shrub(P, X3, sy_sh + sh1 + g, 44.0, 24.0)

    W_tot = X3 + max(pw1 + 6.0 + pw2, 56.0) + g
    H_tot = max(col1_h, y2, sy_sh + sh1 * 2 + g * 2)
    return write_svg(P, W_tot, H_tot, os.path.join(out_dir, "home2-stilt-house-cutsheet.svg"))


# ---------------------------------------------------------------------------
# 5. RESIDENCES 1 & 3: WIDE DARWIN LOUVRED VERANDAH HOUSE (home1.jpeg)
# ---------------------------------------------------------------------------
def build_home1(out_dir):
    P = []
    g = 8.0
    lab = 5.0
    W, D = 176.0, 82.0
    Hu, Hs = 36.0, 22.0
    leg_w = 6.0
    f_legs = [8.0, 52.0, 96.0, 134.0, W - 8.0 - leg_w]
    s_legs = [8.0, D - 8.0 - leg_w]

    y = g + lab
    P.append(label("MAIN FRONT LOUVRED VERANDAH WALL (STILTS + LOUVRE BANKS)", g, y - 2))
    P.append(stilt_wall(W, Hu, Hs, 5, True, f_legs, leg_w, g, y))
    for k in range(3):
        P.append(line(g + T, y + 26.0 + k * 3.0, g + W - T, y + 26.0 + k * 3.0, SCORE))
    # Left casement bay + 5 continuous tropical louvre bays
    P.append(rect(g + 12.0, y + 5.0, 32.0, 19.0, SCORE))
    P.append(line(g + 28.0, y + 5.0, g + 28.0, y + 24.0, SCORE))
    for b in range(5):
        bx = g + 54.0 + b * 22.5
        P.append(rect(bx, y + 5.0, 19.5, 19.0, SCORE))
        for s in range(1, 8):
            P.append(line(bx, y + 5.0 + 19.0 * s / 8.0, bx + 19.5, y + 5.0 + 19.0 * s / 8.0, SCORE))
    y += Hu + Hs + T + g + lab

    P.append(label("BACK WALL (INCLUDES 16 MM HC-SR501 PIR KNOCK-OUT SCORE FOR RESIDENCE 1)", g, y - 2))
    P.append(stilt_wall(W, Hu, Hs, 5, True, f_legs, leg_w, g, y))
    P.append(circle(g + 32.0, y + 18.0, 8.0, SCORE))  # Optional PIR lens knockout
    P.append(rect(g + W * 0.5 - 18.0, y + 20.0, 36.0, 13.0, CUT, rx=2))
    for b in range(3):
        bx = g + 110.0 + b * 20.0
        P.append(rect(bx, y + 6.0, 16.0, 16.0, SCORE))
    y += Hu + Hs + T + g + lab

    P.append(label("LEFT & RIGHT SIDE STILT WALLS", g, y - 2))
    P.append(stilt_wall(D, Hu, Hs, 5, False, s_legs, leg_w, g, y))
    P.append(rect(g + 14.0, y + 5.0, 54.0, 19.0, SCORE))
    for s in range(1, 8):
        P.append(line(g + 14.0, y + 5.0 + 19.0 * s / 8.0, g + 68.0, y + 5.0 + 19.0 * s / 8.0, SCORE))

    sx2 = g + D + g
    P.append(stilt_wall(D, Hu, Hs, 5, False, s_legs, leg_w, sx2, y))
    P.append(rect(sx2 + 14.0, y + 5.0, 54.0, 19.0, SCORE))
    for s in range(1, 8):
        P.append(line(sx2 + 14.0, y + 5.0 + 19.0 * s / 8.0, sx2 + 68.0, y + 5.0 + 19.0 * s / 8.0, SCORE))
    y += Hu + Hs + T + g + lab

    fw, fd = W - 2 * T - 0.4, D - 2 * T - 0.4
    P.append(label("UPPER FLOOR DECK (PI ZERO 2 WH M2.5 58x23 + 12 MM CABLE HOLE)", g, y - 2))
    P.append(rect(g, y, fw, fd, CUT))
    pizero_holes(P, g + 22.0, y + 18.0)
    P.append(circle(g + fw - 28.0, y + fd * 0.5, 6.0, CUT))
    col1_h = y + fd + g

    # Column 2: Corrugated roof + Roof locator + Plinth Base + Palms/Shrubs
    X2 = max(g + W, sx2 + D) + g + 8
    y2 = g + lab
    rw, rd = W + 22.0, D + 22.0
    P.append(label("CORRUGATED VERANDAH ROOF, LIFTS OFF", X2, y2 - 2))
    P.append(rect(X2, y2, rw, rd, CUT, rx=1.5))
    P.append(line(X2 + 26.0, y2 + rd * 0.5, X2 + rw - 26.0, y2 + rd * 0.5, SCORE))
    for rx_rib in range(int(X2 + 5), int(X2 + rw - 4), 4):
        P.append(line(rx_rib, y2 + 2.0, rx_rib, y2 + rd - 2.0, SCORE))
    y2 += rd + g + lab

    P.append(label("ROOF LOCATOR, GLUE UNDER ROOF, CENTRED", X2, y2 - 2))
    P.append(rect(X2, y2, fw, fd, CUT))
    y2 += fd + g + lab

    bw, bd = W + 38.0, D + 42.0
    P.append(label("PLINTH BASE (STILT SLOTS + PALM & GARDEN SLOTS + CABLE HOLE)", X2, y2 - 2))
    P.append(rect(X2, y2, bw, bd, CUT, rx=6.0))
    hx0, hy0 = X2 + 19.0, y2 + 14.0
    P.append(rect(hx0, hy0, W, D, SCORE))
    for lx in f_legs:
        P.append(rect(hx0 + lx, hy0, leg_w, T, CUT))
        P.append(rect(hx0 + lx, hy0 + D - T, leg_w, T, CUT))
    for ly in s_legs:
        P.append(rect(hx0, hy0 + ly, T, leg_w, CUT))
        P.append(rect(hx0 + W - T, hy0 + ly, T, leg_w, CUT))
    P.append(circle(X2 + bw - 48.0, hy0 + D * 0.5, 6.0, CUT))
    # Front garden & palm slots
    P.append(rect(X2 + 12.0 + 9.0, y2 + bd - 12.0, 6.0, T, CUT))
    P.append(rect(X2 + 12.0 + 29.0, y2 + bd - 12.0, 6.0, T, CUT))
    P.append(rect(X2 + 86.0, y2 + bd - 12.0, 6.0, T, CUT))
    P.append(rect(X2 + 114.0, y2 + bd - 12.0, 6.0, T, CUT))
    P.append(rect(X2 + bw - 52.0 + 9.0, y2 + bd - 12.0, 6.0, T, CUT))
    P.append(rect(X2 + bw - 52.0 + 29.0, y2 + bd - 12.0, 6.0, T, CUT))
    y2 += bd + g + lab

    P.append(label("PALMS x2 & TROPICAL VERANDAH SHRUBS x2", X2, y2 - 2))
    pw1, ph1 = palm(P, X2, y2, 58.0, r=13.0)
    pw2, ph2 = palm(P, X2 + pw1 + 6.0, y2 + 6.0, 50.0, r=12.0)
    shrub(P, X2 + pw1 + pw2 + 14.0, y2 + 10.0, 42.0, 26.0)
    shrub(P, X2 + pw1 + pw2 + 62.0, y2 + 10.0, 42.0, 24.0)
    y2 += max(ph1, ph2 + 6.0) + g

    W_tot = X2 + max(bw, pw1 + pw2 + 108.0) + g
    H_tot = max(col1_h, y2)
    return write_svg(P, W_tot, H_tot, os.path.join(out_dir, "home1-verandah-house-cutsheet.svg"))


# ---------------------------------------------------------------------------
# 6. DARWIN DATA CENTRE & BMS (data-centre.jpeg)
# ---------------------------------------------------------------------------
def build_data_centre(out_dir):
    P = []
    g = 8.0
    lab = 5.0
    # Main windowless hall 124 x 82 x 110 mm + Left service core 34 x 62 x 122 mm
    W, D, Hh = 124.0, 82.0, 110.0
    Cw, Cd, Ch = 34.0, 62.0, 122.0

    y = g + lab
    P.append(label("MAIN HALL FRONT WALL (CLAD GRID + GROUND LOBBY + AWNING SLOT)", g, y - 2))
    P.append(wall(W, Hh, 9, True, g, y))
    # Awning slot above ground floor (y + Hh - 20)
    ay = y + Hh - 20.0
    P.append(rect(g + 12.0, ay, 36.0, T, CUT))
    P.append(rect(g + W - 48.0, ay, 36.0, T, CUT))
    # Upper clad grid + 5 vertical fin placement score lanes
    for row in range(1, 4):
        ry = y + row * 22.0
        P.append(line(g + T, ry, g + W - T, ry, SCORE))
    for f in range(5):
        fx = g + 44.0 + f * 15.5
        P.append(rect(fx, y + 2.0, 6.0, ay - y - 2.0, SCORE))
        if f < 4:
            for d_i in range(7):
                dy0 = y + 6.0 + d_i * 11.5
                P.append(line(fx + 6.0, dy0, fx + 15.5, dy0 + 8.0, SCORE))
    # Ground floor plant doors & louvres
    for gx_d in (10.0, 42.0, 78.0):
        P.append(rect(g + gx_d, ay + 5.0, 22.0, 13.0, SCORE))
        P.append(line(g + gx_d + 11.0, ay + 5.0, g + gx_d + 11.0, ay + 18.0, SCORE))
    y += Hh + g + lab

    P.append(label("MAIN HALL BACK WALL (40 MM BMS FAN VENT, M3 HOLES, DS18B20 & CABLE PORT)", g, y - 2))
    P.append(wall(W, Hh, 9, True, g, y))
    # 40 mm 5V BMS cooling fan vent (32x32 mm M3 screw pattern)
    fcx, fcy = g + W * 0.5, y + 34.0
    for r_v in (7.0, 13.0, 18.0):
        P.append(circle(fcx, fcy, r_v, CUT if r_v == 18.0 else SCORE))
    # Actually cut 4 slotted fan arcs or 6 vent bars so centre stays intact! Let's replace 18mm full cut with 5 vent slots:
    P.pop()  # remove full 18mm cut circle and put 5 clean horizontal airflow slots + M3 screw holes
    for vs in range(-2, 3):
        P.append(rect(fcx - 15.0, fcy + vs * 6.5 - 2.0, 30.0, 4.0, CUT, rx=1.8))
    for mdx in (-16.0, 16.0):
        for mdy in (-16.0, 16.0):
            P.append(circle(fcx + mdx, fcy + mdy, 1.6, CUT))
    P.append(circle(g + 24.0, y + 34.0, 3.2, CUT))  # DS18B20 probe hole
    P.append(rect(fcx - 20.0, y + Hh - 20.0, 40.0, 15.0, CUT, rx=2.0))
    y += Hh + g + lab

    P.append(label("MAIN HALL SIDE WALLS x2", g, y - 2))
    P.append(wall(D, Hh, 9, False, g, y))
    P.append(wall(D, Hh, 9, False, g + D + g, y))
    y += Hh + g + lab

    # 5 Vertical facade fins + cantilevered awning strip
    P.append(label("GLUE-ON FRONT VERTICAL FINS x5 & GROUND AWNING CANOPY", g, y - 2))
    for f in range(5):
        P.append(rect(g + f * 10.0, y, 6.5, Hh - 22.0, CUT))
    # Awning with two 36mm tenons matching front wall slots
    ax0 = g + 56.0
    aw_pts = [
        (ax0, y + T),
        (ax0 + 12.0, y + T),
        (ax0 + 12.0, y),
        (ax0 + 48.0, y),
        (ax0 + 48.0, y + T),
        (ax0 + W - 48.0, y + T),
        (ax0 + W - 48.0, y),
        (ax0 + W - 12.0, y),
        (ax0 + W - 12.0, y + T),
        (ax0 + W + 6.0, y + T),
        (ax0 + W + 6.0, y + T + 14.0),
        (ax0, y + T + 14.0),
    ]
    P.append(poly(aw_pts, CUT, True))
    col1_h = y + Hh - 22.0 + g

    # Column 2: Left Red Service Tower (4 walls + cap), Rooftop Slotted Plant Screen, Roof + Locator, Oval Base
    X2 = g + 2 * D + g + 18.0
    y2 = g + lab
    P.append(label("LEFT SERVICE TOWER WALLS (34 x 62 x 122 MM, GLUES FLUSH AGAINST LEFT SIDE)", X2, y2 - 2))
    P.append(wall(Cw, Ch, 9, True, X2, y2))
    P.append(wall(Cw, Ch, 9, True, X2 + Cw + g, y2))
    P.append(wall(Cd, Ch, 9, False, X2 + 2 * (Cw + g), y2))
    for k in range(1, 5):
        P.append(line(X2 + T, y2 + k * 24.0, X2 + Cw - T, y2 + k * 24.0, SCORE))
    P.append(rect(X2 + 2 * (Cw + g) + Cd + g, y2, Cw, Cd, CUT))  # core roof cap
    y2 += Ch + g + lab

    P.append(label("ROOFTOP CONDENSER LOUVRE CAGE (FRONT/BACK 104x20, SIDES 64x20)", X2, y2 - 2))
    for r_i in range(2):
        rx0 = X2 + r_i * 112.0
        P.append(wall(104.0, 20.0, 3, True, rx0, y2))
        for s_i in range(16):
            P.append(rect(rx0 + 7.0 + s_i * 5.7, y2 + 3.0, 2.6, 14.0, CUT, rx=0.6))
    y2 += 20.0 + g + lab
    for r_i in range(2):
        rx0 = X2 + r_i * 72.0
        P.append(wall(64.0, 20.0, 3, False, rx0, y2))
        for s_i in range(9):
            P.append(rect(rx0 + 7.0 + s_i * 5.7, y2 + 3.0, 2.6, 14.0, CUT, rx=0.6))
    y2 += 20.0 + g + lab

    P.append(label("MAIN HALL ROOF (LIFTS OFF) & ROOF LOCATOR", X2, y2 - 2))
    P.append(rect(X2, y2, W, D, CUT))
    P.append(rect(X2 + W + g, y2, W - 2 * T - 0.4, D - 2 * T - 0.4, CUT))
    y2 += D + g + lab

    bw, bd = 206.0, 128.0
    bcx, bcy = X2 + bw * 0.5, y2 + bd * 0.5
    P.append(label("OVAL PLINTH BASE (PI 4 M2.5 58x49 + SUBSEA CLS CABLE HOLE)", X2, y2 - 2))
    P.append(ellipse(bcx, bcy, bw * 0.5, bd * 0.5, CUT))
    tot_w = Cw + W
    fx0, fy0 = bcx - tot_w * 0.5, bcy - D * 0.5
    P.append(rect(fx0, fy0 + (D - Cd), Cw, Cd, SCORE))
    P.append(rect(fx0 + Cw, fy0, W, D, SCORE))
    pi4_holes(P, fx0 + Cw + 22.0, fy0 + 16.0)
    P.append(circle(fx0 + Cw + W - 20.0, fy0 + D * 0.5, 6.0, CUT))
    y2 += bd + g

    W_tot = X2 + max(2 * (Cw + g) + Cd + g + Cw, W + g + W, bw) + g
    H_tot = max(col1_h, y2)
    return write_svg(P, W_tot, H_tot, os.path.join(out_dir, "data-centre-cutsheet.svg"))


# ---------------------------------------------------------------------------
# 7. ROYAL DARWIN HOSPITAL + AMBULANCE (Royal-Darwin-Hospital.jpeg)
# ---------------------------------------------------------------------------
def build_hospital(out_dir):
    P = []
    g = 8.0
    lab = 5.0
    W, D, Hh = 142.0, 82.0, 108.0
    Tw, Td, Th = 34.0, 48.0, 122.0

    y = g + lab
    P.append(label("MAIN WARD BLOCK FRONT WALL (7 RIBBON WINDOW BANDS + CANOPY SLOT)", g, y - 2))
    P.append(wall(W, Hh, 9, True, g, y))
    # Top mechanical louvre band + 7 ribbon window floors
    for b in range(6):
        P.append(rect(g + 12.0 + b * 15.0, y + 6.0, 12.0, 4.5, ENG))
    for fl in range(7):
        wy = y + 15.0 + fl * 9.0
        P.append(rect(g + 12.0, wy, 90.0, 5.2, SCORE))
        for m in range(1, 6):
            P.append(line(g + 12.0 + m * 15.0, wy, g + 12.0 + m * 15.0, wy + 5.2, SCORE))
    # Right vertical stairwell glazing
    P.append(rect(g + 112.0, y + 6.0, 14.0, Hh - 14.0, SCORE))
    P.append(line(g + 119.0, y + 6.0, g + 119.0, y + Hh - 8.0, SCORE))
    # Emergency canopy rear tab slot
    P.append(rect(g + 16.0, y + Hh - 26.0, 44.0, T, CUT))
    y += Hh + g + lab

    P.append(label("MAIN WARD BLOCK BACK WALL (CABLE PORT + GENERATOR COOLING VENTS)", g, y - 2))
    P.append(wall(W, Hh, 9, True, g, y))
    P.append(rect(g + W * 0.5 - 20.0, y + Hh - 20.0, 40.0, 15.0, CUT, rx=2.0))
    for v in range(6):
        P.append(rect(g + 26.0 + v * 15.0, y + 12.0, 9.0, 3.2, CUT, rx=1.4))
    y += Hh + g + lab

    P.append(label("MAIN WARD SIDE WALLS x2", g, y - 2))
    P.append(wall(D, Hh, 9, False, g, y))
    P.append(wall(D, Hh, 9, False, g + D + g, y))
    y += Hh + g + lab

    # Emergency Porte-Cochere Canopy + L-shaped Vertical "Emergency <-" Pylon + St John Ambulance
    P.append(label("EMERGENCY CANOPY DECK, SUPPORT POSTS x2, BLADE SIGN & ST JOHN AMBULANCE", g, y - 2))
    # Canopy roof (72 x 44 mm) with rear 44mm tenon into front wall + 2 front post slots
    can_pts = [
        (g + 14.0, y),
        (g + 58.0, y),
        (g + 58.0, y + T),
        (g + 72.0, y + T),
        (g + 72.0, y + T + 42.0),
        (g, y + T + 42.0),
        (g, y + T),
        (g + 14.0, y + T),
    ]
    P.append(poly(can_pts, CUT, True))
    P.append(rect(g + 8.0, y + T + 34.0, 6.0, T, CUT))
    P.append(rect(g + 58.0, y + T + 34.0, 6.0, T, CUT))

    # Two canopy columns (26mm clear height + top & bottom 3mm tenons)
    for ci in range(2):
        px = g + 78.0 + ci * 12.0
        P.append(rect(px, y, 6.0, 26.0 + 2 * T, CUT))

    # L-shaped Emergency pylon sign (vertical blade + top flag pointing left)
    ex = g + 106.0
    ey = y
    ep_pts = [
        (ex, ey),
        (ex + 28.0, ey),
        (ex + 24.0, ey + 9.0),
        (ex + 10.0, ey + 9.0),
        (ex + 10.0, ey + 42.0),
        (ex + 8.0, ey + 42.0),
        (ex + 8.0, ey + 42.0 + T),
        (ex + 2.0, ey + 42.0 + T),
        (ex + 2.0, ey + 42.0),
        (ex, ey + 42.0),
    ]
    P.append(poly(ep_pts, CUT, True))
    p_em, _ = text_outline("Emergency", ex + 7.2, ey + 39.0, 3.6, ENG, "bold", rotate_deg=90.0)
    P.append(p_em)
    P.append(circle(ex + 19.5, ey + 4.5, 2.8, SCORE))
    P.append(line(ex + 21.2, ey + 4.5, ex + 17.8, ey + 4.5, ENG))

    # St John Emergency Ambulance Standee (76 x 34 mm)
    ax = g + 142.0
    ay = y + 6.0
    amb = [
        (2.0, 28.0),
        (1.5, 21.0),
        (10.0, 14.0),
        (22.0, 4.0),
        (72.0, 2.0),
        (74.0, 27.0),
        (64.0, 28.0),
        (60.0, 33.0),
        (52.0, 33.0),
        (48.0, 28.0),
        (43.0, 28.0),
        (43.0, 28.0 + T),
        (31.0, 28.0 + T),
        (31.0, 28.0),
        (23.0, 28.0),
        (19.0, 33.0),
        (11.0, 33.0),
        (7.0, 28.0),
    ]
    P.append(poly([(ax + px, ay + py) for px, py in amb], CUT, True))
    P.append(poly([(ax + 12, ay + 14), (ax + 22, ay + 6), (ax + 30, ay + 6), (ax + 30, ay + 15)], SCORE, True))
    P.append(rect(ax + 33.0, ay + 6.0, 36.0, 10.0, SCORE, rx=1.0))
    P.append(circle(ax + 15.0, ay + 28.0, 4.6, SCORE))
    P.append(circle(ax + 56.0, ay + 28.0, 4.6, SCORE))
    for c in range(22):
        for r_i in range(2):
            if (c + r_i) % 2 == 0:
                P.append(rect(ax + 8.0 + c * 2.9, ay + 20.5 + r_i * 1.6, 2.7, 1.5, ENG))
    p_sj, _ = text_outline("AMBULANCE", ax + 35.0, ay + 12.8, 3.0, ENG, "bold")
    P.append(p_sj)
    col1_h = y + 48.0 + g

    # Column 2: Front-left Lift Core Tower, Palms beside Cap, Main Roof + Locator, Oval Base
    X2 = max(g + 2 * D + g, ax + 78.0) + g + 6.0
    y2 = g + lab
    P.append(label("LIFT SHAFT TOWER (34 x 48 x 122 MM), CAP & DARWIN PALMS x3", X2, y2 - 2))
    P.append(wall(Tw, Th, 9, True, X2, y2))
    P.append(wall(Tw, Th, 9, True, X2 + Tw + g, y2))
    P.append(wall(Td, Th, 9, False, X2 + 2 * (Tw + g), y2))
    cap_x = X2 + 2 * (Tw + g) + Td + g
    P.append(rect(cap_x, y2, Tw, Td, CUT))
    py_p = y2 + Td + g
    palm(P, cap_x, py_p, 44.0, r=12.0)
    palm(P, cap_x + 28.0, py_p + 6.0, 36.0, r=11.0)
    palm(P, cap_x + 54.0, py_p, 42.0, r=12.0)
    y2 += Th + g + lab

    P.append(label("MAIN WARD ROOF (LIFTS OFF) & ROOF LOCATOR", X2, y2 - 2))
    P.append(rect(X2, y2, W, D, CUT))
    P.append(rect(X2 + W + g, y2, W - 2 * T - 0.4, D - 2 * T - 0.4, CUT))
    y2 += D + g + lab

    bw, bd = 264.0, 174.0
    bcx, bcy = X2 + bw * 0.5, y2 + bd * 0.5
    P.append(label("OVAL PLINTH BASE (PI 4 M2.5 58x49, CANOPY, SIGN, AMBULANCE & PALM SLOTS)", X2, y2 - 2))
    P.append(ellipse(bcx, bcy, bw * 0.5, bd * 0.5, CUT))
    tot_hw = Tw + W
    hx0, hy0 = bcx - tot_hw * 0.5 + Tw, bcy - D * 0.5 - 14.0
    P.append(rect(hx0, hy0, W, D, SCORE))
    P.append(rect(hx0 - Tw, hy0 + 16.0, Tw, Td, SCORE))
    pi4_holes(P, hx0 + 24.0, hy0 + 16.0)
    P.append(rect(hx0 + 22.0, hy0 + D + 26.0, 6.0, T, CUT))
    P.append(rect(hx0 + 72.0, hy0 + D + 26.0, 6.0, T, CUT))
    P.append(rect(hx0 + 10.0, hy0 + D + 30.0, 6.0, T, CUT))
    P.append(rect(hx0 + 86.0, hy0 + D + 20.0, 12.0, T, CUT))
    P.append(rect(hx0 - 22.0, hy0 + D + 10.0, 6.0, T, CUT))
    P.append(rect(hx0 + W - 2.0, hy0 + D + 8.0, 6.0, T, CUT))
    P.append(rect(hx0 - 26.0, hy0 + D + 20.0, 6.0, T, CUT))
    y2 += bd + g

    W_tot = max(X2 + max(W + g + W, bw), cap_x + 82.0) + g
    H_tot = max(col1_h, y2)
    return write_svg(P, W_tot, H_tot, os.path.join(out_dir, "hospital-cutsheet.svg"))


# ---------------------------------------------------------------------------
# 8. ICONIC BAGOT ROAD WATER TOWER (iconic-watertower-bagot-rd.jpeg)
# ---------------------------------------------------------------------------
def build_watertower(out_dir):
    P = []
    g = 8.0
    lab = 5.0

    # Cylindrical tank 96 mm outer dia -> wrap circumference = pi * (96 - T) ~ 292 mm
    R_tank = 48.0
    wrap_w = 292.2
    wrap_h = 54.0

    y = g + lab
    P.append(label("LIVING-HINGE TANK WRAP (WRAPS AROUND 93 MM CORE DISCS; COCKATOO MURAL OUTSIDE)", g, y - 2))
    # Tank wrap rectangle with tab-and-slot end seam
    P.append(rect(g, y, wrap_w, wrap_h, CUT))
    # Living hinge kerf bands on left & right quarters (leaving 96mm centre front crisp for cockatoo mural!)
    kerf_bend_zone(P, g + 4.0, y, 88.0, wrap_h, pitch=2.6)
    kerf_bend_zone(P, g + wrap_w - 92.0, y, 88.0, wrap_h, pitch=2.6)

    # Centrepiece engraved Red-Tailed Black Cockatoo + Top End river bands (centred at g + wrap_w/2)
    mcx, mcy = g + wrap_w * 0.5, y + wrap_h * 0.52
    # Flowing Top End river lines behind cockatoo
    for band in (-14.0, -6.0, 6.0, 14.0):
        wpts = []
        for i in range(25):
            u = (i - 12) / 12.0
            wx = mcx + u * 54.0
            wy = mcy + band + 5.5 * math.sin(u * math.pi * 2.0)
            wpts.append((wx, wy))
        P.append(poly(wpts, SCORE, False))

    # Engraved Red-Tailed Black Cockatoo silhouette (spread wings + fanned tail + crest)
    wing_r = [
        (0.0, -10.0),   # head crown / crest
        (3.0, -13.0),
        (4.5, -8.5),    # neck
        (14.0, -16.0),  # inner wing leading edge
        (38.0, -23.0),  # wing tip top primary
        (33.0, -17.5),
        (40.0, -17.0),  # primary 2
        (34.0, -12.5),
        (38.0, -11.5),  # primary 3
        (31.0, -7.5),
        (34.0, -6.0),   # primary 4
        (25.0, -2.5),
        (16.0, 1.5),
        (7.5, 4.0),     # flank
        (13.5, 19.0),   # fanned tail outer
        (8.0, 21.0),
        (4.5, 13.0),    # tail bar notch (leaves striking wood/red-tail band!)
        (3.0, 21.5),
        (0.0, 22.0),
    ]
    cockatoo_pts = [(mcx + px, mcy + py) for px, py in wing_r] + [
        (mcx - px, mcy + py) for px, py in reversed(wing_r[:-1])
    ]
    P.append(poly(cockatoo_pts, ENG, True))
    y += wrap_h + g + lab

    # Row 2: 4x Cross-Braced X-Truss Support Frames (50 wide x 78 tall; non-overlapping octagonal square plan)
    P.append(label("CROSS-BRACED X-TRUSS LEG FRAMES x4 (SLOT INTO BASE & TANK PLATFORM DECK)", g, y - 2))
    tw_f, th_f = 50.0, 78.0
    for ti in range(4):
        tx = g + ti * (tw_f + 10.0)
        f_pts = [
            (tx + 4.0, y),
            (tx + 12.0, y),
            (tx + 12.0, y + T),
            (tx + tw_f - 12.0, y + T),
            (tx + tw_f - 12.0, y),
            (tx + tw_f - 4.0, y),
            (tx + tw_f - 4.0, y + T),
            (tx + tw_f, y + T),
            (tx + tw_f, y + T + th_f),
            (tx + tw_f - 4.0, y + T + th_f),
            (tx + tw_f - 4.0, y + 2 * T + th_f),
            (tx + tw_f - 12.0, y + 2 * T + th_f),
            (tx + tw_f - 12.0, y + T + th_f),
            (tx + 12.0, y + T + th_f),
            (tx + 12.0, y + 2 * T + th_f),
            (tx + 4.0, y + 2 * T + th_f),
            (tx + 4.0, y + T + th_f),
            (tx, y + T + th_f),
            (tx, y + T),
            (tx + 4.0, y + T),
        ]
        P.append(poly(f_pts, CUT, True))
        cx_f, cy_f = tx + tw_f * 0.5, y + T + th_f * 0.5
        m_leg = 6.2
        b_pad = 4.0
        P.append(poly([(tx + m_leg + 2, y + T + m_leg), (tx + tw_f - m_leg - 2, y + T + m_leg), (cx_f, cy_f - b_pad)], CUT, True))
        P.append(poly([(tx + m_leg + 2, y + T + th_f - m_leg), (tx + tw_f - m_leg - 2, y + T + th_f - m_leg), (cx_f, cy_f + b_pad)], CUT, True))
        P.append(poly([(tx + m_leg, y + T + m_leg + 3), (cx_f - b_pad, cy_f), (tx + m_leg, y + T + th_f - m_leg - 3)], CUT, True))
        P.append(poly([(tx + tw_f - m_leg, y + T + m_leg + 3), (cx_f + b_pad, cy_f), (tx + tw_f - m_leg, y + T + th_f - m_leg - 3)], CUT, True))
    y += th_f + 2 * T + g + lab

    # Row 3: Tank Platform Disc (112mm dia) & Inner Core Discs x2 (93mm dia)
    P.append(label("TANK PLATFORM DECK (112 MM) & INNER TANK CORE DISCS x2 (93 MM)", g, y - 2))
    dcx, dcy = g + 56.0, y + 56.0
    P.append(circle(dcx, dcy, 56.0, CUT))
    P.append(circle(dcx, dcy, 46.5, SCORE))
    P.append(circle(dcx, dcy, 6.0, CUT))
    for s_off in (-30.0, 30.0):
        P.append(rect(dcx - tw_f * 0.5 + 4.0, dcy + s_off - T * 0.5, 8.0, T, CUT))
        P.append(rect(dcx + tw_f * 0.5 - 12.0, dcy + s_off - T * 0.5, 8.0, T, CUT))
        P.append(rect(dcx + s_off - T * 0.5, dcy - tw_f * 0.5 + 4.0, T, 8.0, CUT))
        P.append(rect(dcx + s_off - T * 0.5, dcy + tw_f * 0.5 - 12.0, T, 8.0, CUT))

    for ci in range(2):
        ccx = g + 120.0 + 48.0 + ci * 102.0
        ccy = y + 52.0
        P.append(circle(ccx, ccy, 46.5, CUT))
        P.append(circle(ccx, ccy, 6.0, CUT))

    y3 = y + 116.0 + g + lab
    # Row 4: Oval Base + Horizontal Safety Ladder + Slotted Rooftop Handrail Strip
    bcx, bcy = g + 82.0, y3 + 58.0
    P.append(label("OVAL BASE (164 x 116 MM), ROOFTOP HANDRAIL & EXTERNAL SAFETY LADDER", g, y3 - 2))
    P.append(ellipse(bcx, bcy, 82.0, 58.0, CUT))
    P.append(circle(bcx, bcy, 6.0, CUT))
    for s_off in (-30.0, 30.0):
        P.append(rect(bcx - tw_f * 0.5 + 4.0, bcy + s_off - T * 0.5, 8.0, T, CUT))
        P.append(rect(bcx + tw_f * 0.5 - 12.0, bcy + s_off - T * 0.5, 8.0, T, CUT))
        P.append(rect(bcx + s_off - T * 0.5, bcy - tw_f * 0.5 + 4.0, T, 8.0, CUT))
        P.append(rect(bcx + s_off - T * 0.5, bcy + tw_f * 0.5 - 12.0, T, 8.0, CUT))
    P.append(rect(bcx - 56.0, bcy - 6.0, T, 12.0, CUT))

    hx0 = g + 174.0
    P.append(rect(hx0, y3 + 10.0, 220.0, 12.0, CUT))
    for r_w in range(18):
        P.append(rect(hx0 + 4.0 + r_w * 11.8, y3 + 12.0, 8.8, 3.2, CUT))
        P.append(rect(hx0 + 4.0 + r_w * 11.8, y3 + 16.8, 8.8, 3.2, CUT))

    ly_lad = y3 + 34.0
    lad_len = th_f + wrap_h
    P.append(rect(hx0, ly_lad, lad_len, 12.0, CUT))
    for rung in range(18):
        P.append(rect(hx0 + 5.0 + rung * 7.0, ly_lad + 2.5, 3.8, 7.0, CUT))

    W_tot = max(g + 120.0 + 204.0, hx0 + 224.0) + g
    H_tot = y3 + 116.0 + g
    return write_svg(P, W_tot, H_tot, os.path.join(out_dir, "watertower-cutsheet.svg"))


# ---------------------------------------------------------------------------
# 9. CASUARINA SQUARE & SUPERMARKET (shopping-centre.jpeg)
# ---------------------------------------------------------------------------
def build_shopping_centre(out_dir):
    P = []
    g = 8.0
    lab = 5.0
    W, D, Hh = 156.0, 84.0, 74.0
    arch_rise = 20.0  # Curved barrel-vault crown rises 20 mm above side walls

    def arched_wall(ox, oy, is_front=True):
        # Finger-jointed vertical edges (height Hh) + smooth circular arch across top
        nseg = 7
        seg = Hh / nseg
        pts = []
        # Top arch left-to-right (from x=0 to x=W, rising arch_rise in middle)
        for i in range(25):
            u = i / 24.0
            px = ox + u * W
            py = oy + arch_rise * (1.0 - math.sin(u * math.pi))
            pts.append((px, py))
        # Right finger-jointed edge
        for i in range(nseg):
            notch = (i % 2 == 1)
            rx = ox + W - (T if notch else 0.0)
            pts.append((rx, oy + arch_rise + i * seg))
            pts.append((rx, oy + arch_rise + (i + 1) * seg))
        # Bottom edge + left finger-jointed edge
        pts.append((ox + T, oy + arch_rise + Hh))
        for i in reversed(range(nseg)):
            notch = (i % 2 == 1)
            lx = ox + (T if notch else 0.0)
            pts.append((lx, oy + arch_rise + (i + 1) * seg))
            pts.append((lx, oy + arch_rise + i * seg))
        P.append(poly(pts, CUT, True))

        if is_front:
            # Curtain-wall grid + arched CASUARINA SQUARE lettering + automatic sliding doors
            for r_y in range(1, 5):
                ly = oy + arch_rise + r_y * 10.5
                P.append(line(ox + 8.0, ly, ox + W - 8.0, ly, SCORE))
            for c_x in range(1, 7):
                lx = ox + c_x * (W / 7.0)
                P.append(line(lx, oy + arch_rise + 4.0, lx, oy + arch_rise + 44.0, SCORE))
            # Arched header lettering along curve
            title = "CASUARINA SQUARE"
            for idx, ch in enumerate(title):
                u = 0.14 + 0.72 * idx / (len(title) - 1)
                tx = ox + u * W - 2.2
                ty = oy + arch_rise * (1.0 - math.sin(u * math.pi)) + 12.5
                rot = -16.0 * math.cos(u * math.pi)
                pch, _ = text_outline(ch, tx, ty, 5.2, ENG, "bold", rotate_deg=-rot)
                P.append(pch)
            # Lower automatic sliding entry doors
            dy0 = oy + arch_rise + 48.0
            P.append(rect(ox + 26.0, dy0, W - 52.0, Hh - 48.0, SCORE))
            for d_x in (48.0, W * 0.5 - 12.0, W * 0.5, W * 0.5 + 12.0, W - 48.0):
                P.append(line(ox + d_x, dy0, ox + d_x, oy + arch_rise + Hh, SCORE))
        else:
            # Back wall: cable port + supermarket refrigeration vents
            P.append(rect(ox + W * 0.5 - 20.0, oy + arch_rise + Hh - 20.0, 40.0, 15.0, CUT, rx=2.0))
            for v in range(6):
                P.append(rect(ox + 34.0 + v * 15.0, oy + arch_rise + 10.0, 9.0, 3.2, CUT, rx=1.4))

    y = g + lab
    P.append(label("ARCHED FRONT FACADE (CASUARINA SQUARE + CURTAIN WALL + ENTRY DOORS)", g, y - 2))
    arched_wall(g, y, True)
    y += arch_rise + Hh + g + lab

    P.append(label("ARCHED BACK WALL (REFRIGERATION COMPRESSOR VENTS & CABLE PORT)", g, y - 2))
    arched_wall(g, y, False)
    y += arch_rise + Hh + g + lab

    P.append(label("SIDE WALLS x2 + FRONT V-STRUT CANOPY COLUMNS x2 + LOGO OVERLAY + 4WD", g, y - 2))
    P.append(wall(D, Hh, 7, False, g, y))
    P.append(wall(D, Hh, 7, False, g + D + g, y))

    # Two V-strut canopy support columns + Crescent-and-Leaf logo overlay + 4WD SUV standee
    vx0 = g + 2 * (D + g)
    for vi in range(2):
        vx = vx0 + vi * 28.0
        v_pts = [
            (vx, y),
            (vx + 22.0, y),
            (vx + 13.0, y + Hh),
            (vx + 13.0, y + Hh + T),
            (vx + 7.0, y + Hh + T),
            (vx + 7.0, y + Hh),
        ]
        P.append(poly(v_pts, CUT, True))
        P.append(poly([(vx + 5.0, y + 4.0), (vx + 17.0, y + 4.0), (vx + 10.5, y + 32.0)], CUT, True))

    # Casuarina crescent & tropical leaf as two separate non-overlapping glue-on overlays
    lx0 = vx0 + 58.0
    cres = []
    for i in range(15):
        a = math.radians(40.0 + i * 260.0 / 14.0)
        cres.append((lx0 + 15.0 + 13.0 * math.cos(a), y + 16.0 + 13.0 * math.sin(a)))
    for i in reversed(range(15)):
        a = math.radians(55.0 + i * 230.0 / 14.0)
        cres.append((lx0 + 18.5 + 9.2 * math.cos(a), y + 15.0 + 9.2 * math.sin(a)))
    P.append(poly(cres, CUT, True))

    lf0 = lx0 + 30.0
    leaf = [(lf0 + 2.0, y + 28.0), (lf0 + 12.0, y + 12.0), (lf0 + 28.0, y + 5.0), (lf0 + 20.0, y + 19.0)]
    P.append(poly(leaf, CUT, True))
    P.append(line(lf0 + 3.5, y + 26.5, lf0 + 26.0, y + 6.5, SCORE))

    # 4WD SUV Standee (64 x 28 mm)
    sx0, sy0 = vx0 + 58.0, y + 40.0
    suv = [
        (2.0, 22.0),
        (2.0, 14.0),
        (16.0, 11.0),
        (26.0, 3.0),
        (58.0, 3.0),
        (62.0, 13.0),
        (62.0, 21.0),
        (54.0, 22.0),
        (50.0, 26.5),
        (43.0, 26.5),
        (40.0, 22.0),
        (36.0, 22.0),
        (36.0, 22.0 + T),
        (26.0, 22.0 + T),
        (26.0, 22.0),
        (20.0, 22.0),
        (17.0, 26.5),
        (10.0, 26.5),
        (7.0, 22.0),
    ]
    P.append(poly([(sx0 + px, sy0 + py) for px, py in suv], CUT, True))
    P.append(poly([(sx0 + 18, sy0 + 11), (sx0 + 27, sy0 + 5), (sx0 + 56, sy0 + 5), (sx0 + 58, sy0 + 11)], SCORE, True))
    P.append(circle(sx0 + 13.5, sy0 + 22.0, 4.2, SCORE))
    P.append(circle(sx0 + 46.5, sy0 + 22.0, 4.2, SCORE))
    col1_h = y + Hh + T + g

    # Column 2: Kerf-Bent Barrel-Vault Canopy Roof, Oval Plinth Base (Pi 4 mounts), Palms & Ferns
    X2 = max(g + W, sx0 + 66.0) + g + 8.0
    y2 = g + lab
    rw, rd = 178.0, 110.0
    P.append(label("LIVING-HINGE CURVED BARREL-VAULT ROOF (CURVES OVER ARCHED WALLS & V-STRUTS)", X2, y2 - 2))
    P.append(rect(X2, y2, rw, rd, CUT, rx=2.0))
    kerf_bend_zone(P, X2 + 12.0, y2, rw - 24.0, rd, pitch=3.0)
    y2 += rd + g + lab

    bw, bd = 252.0, 168.0
    bcx, bcy = X2 + bw * 0.5, y2 + bd * 0.5
    P.append(label("OVAL PLINTH BASE (PI 4 M2.5 58x49, V-COLUMN, 4WD, PALM & FERN SLOTS)", X2, y2 - 2))
    P.append(ellipse(bcx, bcy, bw * 0.5, bd * 0.5, CUT))
    hx0, hy0 = bcx - W * 0.5, bcy - D * 0.5 - 8.0
    P.append(rect(hx0, hy0, W, D, SCORE))
    pi4_holes(P, hx0 + 22.0, hy0 + 16.0)
    P.append(circle(hx0 + W - 22.0, hy0 + D * 0.5, 6.0, CUT))
    P.append(rect(hx0 + 6.0, hy0 + D + 16.0, 6.0, T, CUT))
    P.append(rect(hx0 + W - 12.0, hy0 + D + 16.0, 6.0, T, CUT))
    P.append(rect(hx0 + W - 52.0, hy0 + D + 14.0, 10.0, T, CUT))
    P.append(rect(hx0 - 8.0, hy0 + D + 4.0, 6.0, T, CUT))
    P.append(rect(hx0 + 20.0, hy0 + D + 22.0, 6.0, T, CUT))
    P.append(rect(hx0 + 42.0, hy0 + D + 22.0, 6.0, T, CUT))
    y2 += bd + g + lab

    P.append(label("TROPICAL PALMS x2 & FORECOURT FERN SCREEN", X2, y2 - 2))
    palm(P, X2, y2, 48.0, r=13.0)
    palm(P, X2 + 30.0, y2 + 8.0, 40.0, r=11.0)
    shrub(P, X2 + 60.0, y2 + 16.0, 44.0, 24.0)
    y2 += 68.0 + g

    W_tot = X2 + bw + g
    H_tot = max(col1_h, y2)
    return write_svg(P, W_tot, H_tot, os.path.join(out_dir, "shopping-centre-cutsheet.svg"))
