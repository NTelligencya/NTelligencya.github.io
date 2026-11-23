"""Parametric 3 mm MDF Trotec Speedy 360 cut sheets for Cyber City Darwin:
1. hwy-signs-cutsheet.svg       (Hwy-signs.png / Stuart Highway Spine)
2. cdu-entrance-sign-cutsheet.svg (Uni-front-entrance.png / CDU Entrance)
3. police-vehicle-cutsheet.svg  (police-vehicle.jpeg / NT Police Hilux Utility)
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


def write_svg(parts, W, H, out_path):
    content = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W:.1f}mm" height="{H:.1f}mm" '
        f'viewBox="0 0 {W:.1f} {H:.1f}">\n' + "\n".join(p for p in parts if p) + "\n</svg>\n"
    )
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(content)
    return (W, H)


# ---------------------------------------------------------------------------
# 1. STUART HIGHWAY SIGNS (Hwy-signs.png + mock ups catalogue.pdf p.1)
# ---------------------------------------------------------------------------
def build_hwy_signs(out_dir):
    P = []
    g = 8.0
    lab = 5.0

    def route_shield(P, sx, sy, w=11.0, h=13.5):
        pts = [
            (sx, sy),
            (sx + w, sy),
            (sx + w, sy + h * 0.68),
            (sx + w * 0.5, sy + h),
            (sx, sy + h * 0.68),
        ]
        P.append(poly(pts, SCORE, True))
        pts_in = [
            (sx + 1.2, sy + 1.2),
            (sx + w - 1.2, sy + 1.2),
            (sx + w - 1.2, sy + h * 0.65),
            (sx + w * 0.5, sy + h - 1.4),
            (sx + 1.2, sy + h * 0.65),
        ]
        P.append(poly(pts_in, SCORE, True))
        t1, tw = text_outline("1", 0, 0, 6.2, ENG, "bold")
        t1, _ = text_outline("1", sx + (w - tw) * 0.5, sy + 9.2, 6.2, ENG, "bold")
        P.append(t1)

    def distance_sign(ox, oy, top_town="Howard Springs"):
        sw, sh = 96.0, 62.0
        leg_h = 28.0
        leg_w = 6.0
        lx1, lx2 = ox + 18.0, ox + sw - 24.0
        r = 5.0

        # Unified outer silhouette: rounded sign board + two integrated post legs + 3mm base tenons
        d = (
            f"M{ox + r:.2f},{oy:.2f} "
            f"L{ox + sw - r:.2f},{oy:.2f} A{r:.2f},{r:.2f} 0 0 1 {ox + sw:.2f},{oy + r:.2f} "
            f"L{ox + sw:.2f},{oy + sh - r:.2f} A{r:.2f},{r:.2f} 0 0 1 {ox + sw - r:.2f},{oy + sh:.2f} "
            f"L{lx2 + leg_w:.2f},{oy + sh:.2f} "
            f"L{lx2 + leg_w:.2f},{oy + sh + leg_h + T:.2f} "
            f"L{lx2:.2f},{oy + sh + leg_h + T:.2f} "
            f"L{lx2:.2f},{oy + sh:.2f} "
            f"L{lx1 + leg_w:.2f},{oy + sh:.2f} "
            f"L{lx1 + leg_w:.2f},{oy + sh + leg_h + T:.2f} "
            f"L{lx1:.2f},{oy + sh + leg_h + T:.2f} "
            f"L{lx1:.2f},{oy + sh:.2f} "
            f"L{ox + r:.2f},{oy + sh:.2f} A{r:.2f},{r:.2f} 0 0 1 {ox:.2f},{oy + sh - r:.2f} "
            f"L{ox:.2f},{oy + r:.2f} A{r:.2f},{r:.2f} 0 0 1 {ox + r:.2f},{oy:.2f} Z"
        )
        P.append(f'<path d="{d}" {CUT}/>')
        # Score shoulder lines across post tops + double highway sign border
        P.append(line(lx1, oy + sh, lx1 + leg_w, oy + sh, SCORE))
        P.append(line(lx2, oy + sh, lx2 + leg_w, oy + sh, SCORE))
        P.append(line(lx1, oy + sh + leg_h, lx1 + leg_w, oy + sh + leg_h, SCORE))
        P.append(line(lx2, oy + sh + leg_h, lx2 + leg_w, oy + sh + leg_h, SCORE))
        P.append(rect(ox + 2.4, oy + 2.4, sw - 4.8, sh - 4.8, SCORE, rx=3.6))
        P.append(rect(ox + 4.0, oy + 4.0, sw - 8.0, sh - 8.0, SCORE, rx=2.6))

        route_shield(P, ox + 8.0, oy + 7.2, 11.0, 13.0)
        p_hwy, _ = text_outline("STUART HWY", ox + 24.0, oy + 16.0, 5.2, ENG, "bold")
        P.append(p_hwy)

        rows = [
            (top_town, "3"),
            ("Adelaide River", "90"),
            ("Katherine", "290"),
            ("Alice Springs", "1464"),
        ]
        ry = oy + 27.5
        for town, km in rows:
            pt, _ = text_outline(town, ox + 8.0, ry, 5.0, ENG, "bold")
            P.append(pt)
            _, kw = text_outline(km, 0, 0, 5.0, ENG, "bold")
            pk, _ = text_outline(km, ox + sw - 8.5 - kw, ry, 5.0, ENG, "bold")
            P.append(pk)
            ry += 9.2
        return sw, sh + leg_h + T

    def one_way_sign(ox, oy):
        sw, sh = 23.0, 30.0
        leg_h = 24.0
        leg_w = 5.0
        lx = ox + (sw - leg_w) * 0.5
        r = 3.0
        d = (
            f"M{ox + r:.2f},{oy:.2f} L{ox + sw - r:.2f},{oy:.2f} "
            f"A{r:.2f},{r:.2f} 0 0 1 {ox + sw:.2f},{oy + r:.2f} "
            f"L{ox + sw:.2f},{oy + sh - r:.2f} A{r:.2f},{r:.2f} 0 0 1 {ox + sw - r:.2f},{oy + sh:.2f} "
            f"L{lx + leg_w:.2f},{oy + sh:.2f} L{lx + leg_w:.2f},{oy + sh + leg_h + T:.2f} "
            f"L{lx:.2f},{oy + sh + leg_h + T:.2f} L{lx:.2f},{oy + sh:.2f} "
            f"L{ox + r:.2f},{oy + sh:.2f} A{r:.2f},{r:.2f} 0 0 1 {ox:.2f},{oy + sh - r:.2f} "
            f"L{ox:.2f},{oy + r:.2f} A{r:.2f},{r:.2f} 0 0 1 {ox + r:.2f},{oy:.2f} Z"
        )
        P.append(f'<path d="{d}" {CUT}/>')
        P.append(rect(ox + 1.8, oy + 1.8, sw - 3.6, sh - 3.6, SCORE, rx=2.0))
        for idx, word in enumerate(("ONE", "WAY")):
            _, ww = text_outline(word, 0, 0, 4.4, ENG, "bold")
            pw, _ = text_outline(word, ox + (sw - ww) * 0.5, oy + 9.8 + idx * 7.4, 4.4, ENG, "bold")
            P.append(pw)
        # Engraved left arrow at bottom
        ay = oy + 23.6
        arrow_pts = [
            (ox + 4.2, ay),
            (ox + 9.2, ay - 3.0),
            (ox + 9.2, ay - 1.1),
            (ox + sw - 4.2, ay - 1.1),
            (ox + sw - 4.2, ay + 1.1),
            (ox + 9.2, ay + 1.1),
            (ox + 9.2, ay + 3.0),
        ]
        P.append(poly(arrow_pts, ENG, True))
        return sw, sh + leg_h + T

    def chevron_sign(ox, oy):
        sw, sh = 96.0, 42.0
        leg_h = 28.0
        leg_w = 6.0
        lx1, lx2 = ox + 22.0, ox + sw - 28.0
        tip = 13.0
        pts = [
            (ox + tip, oy),
            (ox + sw, oy),
            (ox + sw, oy + sh),
            (lx2 + leg_w, oy + sh),
            (lx2 + leg_w, oy + sh + leg_h + T),
            (lx2, oy + sh + leg_h + T),
            (lx2, oy + sh),
            (lx1 + leg_w, oy + sh),
            (lx1 + leg_w, oy + sh + leg_h + T),
            (lx1, oy + sh + leg_h + T),
            (lx1, oy + sh),
            (ox + tip, oy + sh),
            (ox, oy + sh * 0.5),
        ]
        P.append(poly(pts, CUT, True))
        P.append(poly([
            (ox + tip + 1.5, oy + 2.4),
            (ox + sw - 2.4, oy + 2.4),
            (ox + sw - 2.4, oy + sh - 2.4),
            (ox + tip + 1.5, oy + sh - 2.4),
            (ox + 3.0, oy + sh * 0.5),
        ], SCORE, True))
        # Engraved chevron arrow band
        P.append(poly([
            (ox + 15.0, oy + 5.0),
            (ox + 24.0, oy + 5.0),
            (ox + 13.5, oy + sh * 0.5),
            (ox + 24.0, oy + sh - 5.0),
            (ox + 15.0, oy + sh - 5.0),
            (ox + 4.8, oy + sh * 0.5),
        ], ENG, True))
        p1, _ = text_outline("STUART HWY", ox + 30.0, oy + 15.5, 5.2, ENG, "bold")
        p2, _ = text_outline("Darwin", ox + 32.0, oy + 30.5, 6.2, ENG, "bold")
        P.append(p1)
        P.append(p2)
        route_shield(P, ox + 75.0, oy + 20.0, 11.5, 14.0)
        return sw, sh + leg_h + T

    y1 = g + lab
    P.append(label("SIGN 1, SOUTHBOUND DISTANCE (HOWARD SPRINGS 3)", g, y1 - 2))
    w1, h1 = distance_sign(g, y1, "Howard Springs")

    x2 = g + w1 + g + 4
    P.append(label("SIGN 2, DARWIN BOUND DISTANCE (DARWIN 3)", x2, y1 - 2))
    w2, h2 = distance_sign(x2, y1, "Darwin")

    x3 = x2 + w2 + g + 4
    P.append(label("ONE WAY x2", x3, y1 - 2))
    ow_w, ow_h = one_way_sign(x3, y1)
    one_way_sign(x3 + ow_w + g, y1)

    y2 = y1 + max(h1, h2, ow_h) + g + lab
    P.append(label("SIGN 3, CHEVRON DIRECTIONAL (STUART HWY DARWIN)", g, y2 - 2))
    cw, ch = chevron_sign(g, y2)

    # Oval bases on right of row 2
    bx = g + cw + g + 8
    by = y2
    P.append(label("OVAL BASES x3 (6 x 3 MM POST SLOTS)", bx, by - 2))
    for i in range(2):
        cy = by + 18.0 + i * 40.0
        cx = bx + 62.0
        P.append(ellipse(cx, cy, 62.0, 17.0, CUT))
        s0 = cx - 48.0
        P.append(rect(s0 + 18.0, cy - T * 0.5, 6.0, T, CUT))
        P.append(rect(s0 + 72.0, cy - T * 0.5, 6.0, T, CUT))
        P.append(rect(cx + 42.0, cy + 3.0 - T * 0.5, 5.0, T, CUT))

    cy3 = by + 18.0 + 2 * 40.0
    cx3 = bx + 62.0
    P.append(ellipse(cx3, cy3, 56.0, 16.0, CUT))
    P.append(rect(cx3 - 26.0, cy3 - T * 0.5, 6.0, T, CUT))
    P.append(rect(cx3 + 20.0, cy3 - T * 0.5, 6.0, T, CUT))

    W = max(x3 + 2 * ow_w + 2 * g, bx + 124.0 + g)
    H = max(y2 + ch + g, cy3 + 18.0 + g)
    return write_svg(P, W, H, os.path.join(out_dir, "hwy-signs-cutsheet.svg"))


# ---------------------------------------------------------------------------
# 2. CDU ENTRANCE SIGN (Uni-front-entrance.png)
# ---------------------------------------------------------------------------
def build_cdu_sign(out_dir):
    P = []
    g = 8.0
    lab = 5.0

    sw, sh = 144.0, 46.0
    tenon_w = 14.0
    t1_x, t2_x = 24.0, sw - 24.0 - tenon_w

    def sign_outline(ox, oy, with_tenons=True):
        # Gentle subtle architectural crown across top (3mm rise at centre)
        arch_pts = []
        for i in range(21):
            u = i / 20.0
            px = ox + u * sw
            py = oy + 3.0 * (1.0 - math.sin(u * math.pi))
            arch_pts.append((px, py))
        if with_tenons:
            bot_pts = [
                (ox + sw, oy + sh),
                (ox + t2_x + tenon_w, oy + sh),
                (ox + t2_x + tenon_w, oy + sh + T),
                (ox + t2_x, oy + sh + T),
                (ox + t2_x, oy + sh),
                (ox + t1_x + tenon_w, oy + sh),
                (ox + t1_x + tenon_w, oy + sh + T),
                (ox + t1_x, oy + sh + T),
                (ox + t1_x, oy + sh),
                (ox, oy + sh),
            ]
        else:
            bot_pts = [(ox + sw, oy + sh), (ox, oy + sh)]
        P.append(poly(arch_pts + bot_pts, CUT, True))

    y = g + lab
    P.append(label("FRONT MONUMENT PLATE, ENGRAVED CDU CREST AND WORDMARK", g, y - 2))
    sign_outline(g, y, True)
    P.append(line(g + t1_x, y + sh, g + t1_x + tenon_w, y + sh, SCORE))
    P.append(line(g + t2_x, y + sh, g + t2_x + tenon_w, y + sh, SCORE))

    # Engraved CDU shield crest on left
    cx, cy = g + 26.0, y + 23.0
    # Top shield header bars
    for k in range(3):
        P.append(rect(cx - 11.0, cy - 12.5 + k * 2.4, 22.0, 1.4, ENG))
    P.append(rect(cx - 11.0, cy - 12.5, 5.2, 6.2, ENG))
    # Lower shield U-outline + 7-petal compass/fan rosette
    shield_pts = [(cx - 11.0, cy - 4.2), (cx + 11.0, cy - 4.2)]
    for i in range(13):
        a = math.radians(i * 180.0 / 12.0)
        shield_pts.append((cx + 11.0 * math.cos(a), cy - 1.0 + 12.0 * math.sin(a)))
    P.append(poly(shield_pts, SCORE, True))
    for k in range(8):
        ang = math.radians(k * 45.0)
        rx = cx + 4.8 * math.cos(ang)
        ry = cy + 2.2 + 4.8 * math.sin(ang)
        P.append(circle(rx, ry, 1.45, ENG))
    P.append(circle(cx, cy + 2.2, 2.2, SCORE))
    # Twin Territory wave ribbons below shield
    for dy in (12.8, 16.0):
        wave_top = []
        wave_bot = []
        for i in range(15):
            u = i / 14.0
            wx = cx - 7.0 + u * 21.0
            wy = cy + dy - 3.5 * math.sin(u * math.pi * 1.3) - u * 2.5
            wave_top.append((wx, wy))
            wave_bot.append((wx, wy + 1.8))
        P.append(poly(wave_top + list(reversed(wave_bot)), ENG, True))

    # Engraved typography: Charles Darwin / UNIVERSITY
    p_cd, _ = text_outline("Charles Darwin", g + 44.0, y + 23.5, 8.6, ENG, "bold")
    p_uni, _ = text_outline("U N I V E R S I T Y", g + 44.5, y + 34.5, 4.4, ENG, "bold")
    P.append(p_cd)
    P.append(p_uni)

    y += sh + T + g + lab
    P.append(label("OPTIONAL BACKING LAMINATE LAYER (GLUE BEHIND FRONT FOR 6 MM SLAB)", g, y - 2))
    sign_outline(g, y, False)

    # Rear triangular gussets + grass tufts on right of backing plate
    gx = g + sw + g + 4
    gy = g + lab
    P.append(label("REAR SUPPORT GUSSETS x2 & TROPICAL TUFT INSERTS x2", gx, gy - 2))
    for i in range(2):
        ox = gx + i * 26.0
        gus = [
            (ox, gy),
            (ox, gy + 26.0),
            (ox + 4.0, gy + 26.0),
            (ox + 4.0, gy + 26.0 + T),
            (ox + 12.0, gy + 26.0 + T),
            (ox + 12.0, gy + 26.0),
            (ox + 18.0, gy + 26.0),
        ]
        P.append(poly(gus, CUT, True))

    # Two spiky tropical grass tufts (seen on painted CDU sign corners)
    for i in range(2):
        tx = gx + i * 32.0
        ty = gy + 38.0
        tuft = [
            (tx + 4, ty + 18),
            (tx, ty + 6),
            (tx + 7, ty + 13),
            (tx + 8, ty + 1),
            (tx + 13, ty + 12),
            (tx + 18, ty),
            (tx + 19, ty + 12),
            (tx + 26, ty + 5),
            (tx + 22, ty + 18),
            (tx + 16, ty + 18),
            (tx + 16, ty + 18 + T),
            (tx + 10, ty + 18 + T),
            (tx + 10, ty + 18),
        ]
        P.append(poly(tuft, CUT, True))

    y += sh + g + lab
    bw, bh = 172.0, 54.0
    bcx, bcy = g + bw * 0.5, y + bh * 0.5
    P.append(label("OVAL PLINTH BASE (SIGN SLOTS + GUSSET SLOTS + TUFT SLOTS)", g, y - 2))
    P.append(ellipse(bcx, bcy, bw * 0.5, bh * 0.5, CUT))
    sx0 = bcx - sw * 0.5
    P.append(rect(sx0 + t1_x, bcy - T * 0.5, tenon_w, T, CUT))
    P.append(rect(sx0 + t2_x, bcy - T * 0.5, tenon_w, T, CUT))
    # Rear gusset slots behind sign
    P.append(rect(sx0 + t1_x + 3.0, bcy - T * 0.5 - 10.0, T, 8.0, CUT))
    P.append(rect(sx0 + t2_x + 3.0, bcy - T * 0.5 - 10.0, T, 8.0, CUT))
    # Front corner grass tuft slots
    P.append(rect(sx0 + 6.0, bcy + 6.0, 6.0, T, CUT))
    P.append(rect(sx0 + sw - 12.0, bcy + 6.0, 6.0, T, CUT))

    W = gx + 66.0 + g
    H = y + bh + g
    return write_svg(P, W, H, os.path.join(out_dir, "cdu-entrance-sign-cutsheet.svg"))


# ---------------------------------------------------------------------------
# 3. NT POLICE UTILITY STANDEE (police-vehicle.jpeg)
# ---------------------------------------------------------------------------
def build_police_vehicle(out_dir):
    P = []
    g = 8.0
    lab = 5.0

    def ute_profile(ox, oy, include_strut=True):
        # 136 mm long x 54 mm tall NT Police dual-cab Hilux with high canopy & lightbar
        # Coordinates relative to top-left (ox, oy); ground line at y = oy + 50, tyres dip to oy + 53
        w1x, w2x, wy, wr = 30.0, 110.0, 43.0, 10.5
        body = [
            (4.0, 41.0),    # lower front bumper skirt
            (1.5, 34.0),    # bullbar/bumper nose
            (3.0, 26.5),    # headlight corner
            (12.0, 23.0),   # bonnet front
            (34.0, 19.5),   # bonnet cowl
            (50.0, 8.5),    # windscreen top
            (50.0, 5.5),    # lightbar front
            (69.0, 5.5),    # lightbar rear
            (69.0, 8.0),    # cab roof
            (84.0, 8.0),    # cab rear
            (86.0, 2.0),    # high rear canopy front
            (131.0, 2.0),   # canopy rear top
            (133.5, 19.0),  # canopy rear bottom / tub top
            (134.0, 35.5),  # tailgate / rear bumper
            (123.0, 38.0),  # behind rear wheel
        ]
        # Rear wheel bottom arc
        for i in range(9):
            a = math.radians(15.0 + i * 150.0 / 8.0)
            body.append((w2x + wr * math.cos(a), wy + wr * math.sin(a)))
        if include_strut:
            body += [
                (97.0, 40.5),
                (76.0, 41.0),
                (76.0, 52.0 + T),  # central standee support strut + 3mm base tenon
                (62.0, 52.0 + T),
                (62.0, 41.5),
                (43.0, 42.0),
            ]
        else:
            body += [(97.0, 40.5), (43.0, 42.0)]
        # Front wheel bottom arc
        for i in range(9):
            a = math.radians(15.0 + i * 150.0 / 8.0)
            body.append((w1x + wr * math.cos(a), wy + wr * math.sin(a)))
        body += [(17.0, 42.5), (9.0, 43.5)]

        pts = [(ox + px, oy + py) for (px, py) in body]
        P.append(poly(pts, CUT, True))
        if include_strut:
            P.append(line(ox + 62.0, oy + 52.0, ox + 76.0, oy + 52.0, SCORE))

        # Score windows, doors, canopy, bumper grille, and alloy wheels
        P.append(poly([(ox + 36, oy + 19.5), (ox + 51, oy + 10.0), (ox + 66, oy + 10.0), (ox + 65, oy + 20.0)], SCORE, True))
        P.append(poly([(ox + 68, oy + 10.0), (ox + 82, oy + 10.0), (ox + 82, oy + 20.0), (ox + 68, oy + 20.0)], SCORE, True))
        # Door outlines & handles
        P.append(poly([(ox + 45, oy + 20.5), (ox + 66, oy + 20.5), (ox + 66, oy + 39.5), (ox + 45, oy + 40.0)], SCORE, True))
        P.append(poly([(ox + 68, oy + 20.5), (ox + 84, oy + 20.5), (ox + 84, oy + 39.0), (ox + 68, oy + 39.5)], SCORE, True))
        P.append(rect(ox + 60, oy + 23.0, 4.0, 1.5, SCORE, rx=0.6))
        P.append(rect(ox + 78, oy + 23.0, 4.0, 1.5, SCORE, rx=0.6))
        # Rear canopy panel seam + emergency lightbar pods
        P.append(rect(ox + 88, oy + 4.0, 42.0, 14.5, SCORE, rx=1.2))
        for lx in (50.5, 55.0, 59.5, 64.0):
            P.append(rect(ox + lx, oy + 5.7, 4.2, 2.2, SCORE))
        P.append(rect(ox + 50.5, oy + 5.7, 4.2, 2.2, ENG))
        P.append(rect(ox + 64.0, oy + 5.7, 4.2, 2.2, ENG))

        # Front grille + headlight detail
        P.append(rect(ox + 4.0, oy + 28.0, 10.0, 7.0, SCORE, rx=1.0))
        P.append(line(ox + 4.0, oy + 31.5, ox + 14.0, oy + 31.5, SCORE))
        P.append(poly([(ox + 15.0, oy + 25.0), (ox + 26.0, oy + 23.5), (ox + 24.0, oy + 27.5), (ox + 15.0, oy + 28.0)], SCORE, True))

        # Wheels & 6-spoke rims
        for wx in (w1x, w2x):
            P.append(circle(ox + wx, oy + wy, wr - 0.5, SCORE))
            P.append(circle(ox + wx, oy + wy, 6.4, SCORE))
            P.append(circle(ox + wx, oy + wy, 2.0, SCORE))
            for s in range(6):
                ang = math.radians(s * 60.0)
                P.append(line(
                    ox + wx + 2.0 * math.cos(ang), oy + wy + 2.0 * math.sin(ang),
                    ox + wx + 6.4 * math.cos(ang), oy + wy + 6.4 * math.sin(ang),
                    SCORE
                ))

        # Engraved 3-row NT Police Sillitoe chequerboard stripe along body flank
        x_start, x_end = 27.0, 132.5
        cols = 42
        cw = (x_end - x_start) / cols
        ch = 1.45
        for c in range(cols):
            u = c / cols
            sx = ox + x_start + c * cw
            # Gentle rake upward toward rear tub
            sy_base = oy + 27.2 - u * 4.2
            for r_idx in range(3):
                if (c + r_idx) % 2 == 0:
                    P.append(rect(sx, sy_base + r_idx * ch, cw * 0.96, ch * 0.94, ENG))

        return 136.0, 52.0 + T

    y = g + lab
    P.append(label("NT POLICE HILUX STANDEE A (SLOTS INTO OVAL BASE)", g, y - 2))
    uw, uh = ute_profile(g, y, True)

    y2 = y + uh + g + lab
    P.append(label("OPTIONAL SECOND BODY LAYER B (FOR CHUNKY LAMINATED UTE OR SECOND VEHICLE)", g, y2 - 2))
    ute_profile(g, y2, True)

    # Right column: Oval bases x2 + optional 3D wheel rim overlays x4
    rx = g + uw + g + 8
    ry = g + lab
    P.append(label("OVAL STANDEE BASES x2 (14 x 3 MM CENTRE STRUT SLOT)", rx, ry - 2))
    for i in range(2):
        cy = ry + 22.0 + i * 50.0
        cx = rx + 76.0
        P.append(ellipse(cx, cy, 76.0, 20.0, CUT))
        P.append(rect(cx - 7.0, cy - T * 0.5, 14.0, T, CUT))

    wy0 = ry + 106.0
    P.append(label("OPTIONAL GLUE-ON 3D WHEEL OVERLAYS x4", rx, wy0 - 2))
    for i in range(4):
        wcx = rx + 14.0 + i * 26.0
        wcy = wy0 + 13.0
        P.append(circle(wcx, wcy, 10.2, CUT))
        P.append(circle(wcx, wcy, 6.2, SCORE))
        P.append(circle(wcx, wcy, 2.0, CUT))

    W = rx + 152.0 + g
    H = max(y2 + uh + g, wy0 + 28.0 + g)
    return write_svg(P, W, H, os.path.join(out_dir, "police-vehicle-cutsheet.svg"))
