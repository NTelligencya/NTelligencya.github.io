"""Parametric 3 mm MDF Trotec Speedy 360 cut sheet for the Waterfront Crocodile Carousel.

Matches the bespoke Darwin Waterfront saltwater crocodile fairground carousel model:
  - Circular plinth base (164 mm) with Pi 4 M2.5 (58 x 49 mm) & ULN2003 mounts
  - 8x finger-jointed octagonal plinth walls (58 x 36 mm)
  - Stationary motor deck (140 mm octagon) with eccentric 28BYJ-48 mount (35 mm M3 ears)
  - Rotating 140 mm turntable with 5 x 3 mm double-flat keyed shaft hole + 2x boss collars
  - 4x saddled Darwin saltwater crocodile ride figures with engraved scutes, teeth & saddle
  - 8x central column panels with ornate arched frame engraving
  - Canopy ring (142 mm) with 4x 5 mm PWM LED holes + 8x vertical hanger poles
  - 4x Scalloped Valance A (Darwin palm-bay oval vignette + shell crest + pearl festoons)
  - 4x Scalloped Valance B (Cameo medallion + pearl festoon garlands)
  - 8x pitched roof rafters + top hub disc + waving pennant flag finial + kerf test strip

Fits cleanly on a single 760 x 480 mm sheet inside the 800 x 500 mm Trotec Speedy 360 bed.
"""
import math
import os
from glyphs import text_outline

T = 3.0
CUT = 'fill="none" stroke="#ff0000" stroke-width="0.1"'
SCORE = 'fill="none" stroke="#0000ff" stroke-width="0.1"'
ENG = 'fill="#000000" stroke="none"'
ENG_LINE = 'fill="none" stroke="#000000" stroke-width="0.35"'


def _lbl(s, x, y, cap=2.1):
    p, _ = text_outline(s, x, y, cap, style='fill="#00aa00" stroke="none"', weight="normal")
    return p


def _txt(s, x, y, cap=2.8):
    p, w = text_outline(s, x, y, cap, style=ENG, weight="bold")
    return p, w


def _octagon_path(cx, cy, flat_diam, style=CUT):
    # flat_diam = distance across opposite flat sides; circumradius R = flat_diam / (2 * cos(pi/8))
    R = flat_diam / (2.0 * math.cos(math.pi / 8.0))
    pts = []
    for k in range(8):
        ang = math.pi / 8.0 + k * (math.pi / 4.0)
        pts.append((cx + R * math.cos(ang), cy + R * math.sin(ang)))
    d = "M" + " L".join(f"{x:.2f},{y:.2f}" for x, y in pts) + " Z"
    return f'<path d="{d}" {style}/>'


def _keyed_shaft_path(cx, cy, r=2.55, flat_half=1.52):
    # 28BYJ-48 output shaft: 5 mm diameter with two parallel flats 3.0 mm apart (left/right flats at x = +-1.52)
    dy = math.sqrt(max(0.01, r * r - flat_half * flat_half))
    xL, xR = cx - flat_half, cx + flat_half
    yT, yB = cy - dy, cy + dy
    d = (
        f"M{xL:.2f},{yT:.2f} "
        f"A{r:.2f},{r:.2f} 0 0 1 {xR:.2f},{yT:.2f} "
        f"L{xR:.2f},{yB:.2f} "
        f"A{r:.2f},{r:.2f} 0 0 1 {xL:.2f},{yB:.2f} Z"
    )
    return f'<path d="{d}" {CUT}/>'


def _plinth_wall(ox, oy, w=58.0, h=36.0, nseg=5, cable_notch=False):
    seg = h / nseg
    pts = []
    # Tab on bottom & top centre (14 mm wide x 3 mm deep)
    tw = 14.0
    pts.append((ox + T, oy))
    pts.append((ox + (w - tw) / 2.0, oy))
    pts.append((ox + (w - tw) / 2.0, oy - T))
    pts.append((ox + (w + tw) / 2.0, oy - T))
    pts.append((ox + (w + tw) / 2.0, oy))
    pts.append((ox + w - T, oy))
    for i in range(nseg):
        xr = ox + w if (i % 2 == 1) else (ox + w - T)
        pts.append((xr, oy + i * seg))
        pts.append((xr, oy + (i + 1) * seg))
    # Bottom edge with locator tenon (or cable cutout on panel 8)
    pts.append((ox + (w + tw) / 2.0, oy + h))
    if not cable_notch:
        pts.append((ox + (w + tw) / 2.0, oy + h + T))
        pts.append((ox + (w - tw) / 2.0, oy + h + T))
    pts.append((ox + (w - tw) / 2.0, oy + h))
    pts.append((ox + T, oy + h))
    for i in reversed(range(nseg)):
        xl = ox if (i % 2 == 0) else (ox + T)
        pts.append((xl, oy + (i + 1) * seg))
        pts.append((xl, oy + i * seg))
    out = [f'<path d="M{" L".join(f"{x:.2f},{y:.2f}" for x, y in pts)} Z" {CUT}/>']
    out.append(f'<rect x="{ox+7:.2f}" y="{oy+5:.2f}" width="{w-14:.2f}" height="{h-10:.2f}" rx="1.5" {SCORE}/>')
    if cable_notch:
        out.append(f'<rect x="{ox+w/2-7:.2f}" y="{oy+h-11:.2f}" width="14.00" height="11.00" rx="2" {CUT}/>')
    return "\n".join(out)


def _crocodile(ox, oy):
    """Saddled Darwin saltwater crocodile (68 mm long x 27 mm tall + 3 mm base tenon)."""
    # Silhouette coordinates relative to (ox, oy), facing right like image2.jpeg
    outline = [
        (2.0, 17.5),    # tail tip
        (8.5, 16.2),    # tail scute 1
        (10.0, 14.8),
        (13.0, 15.2),   # tail scute 2
        (14.5, 13.6),
        (18.0, 13.8),   # tail base
        (22.5, 11.2),   # rear saddle cantle
        (26.5, 9.4),    # saddle seat dip
        (26.5, 7.0),    # vertical pole slot left lip
        (29.5, 7.0),    # vertical pole slot bottom (3.0 mm wide for 3 mm hanger bar)
        (29.5, 9.2),    # saddle pommel
        (34.5, 10.0),   # neck scutes
        (39.0, 8.2),    # brow / eye ridge
        (43.5, 8.0),
        (48.0, 10.2),   # snout bridge
        (56.5, 10.6),   # upper snout
        (61.5, 9.6),    # upturned nostril boss
        (65.5, 11.5),   # snout tip
        (65.0, 14.2),   # upper jaw tooth line end
        (54.0, 15.2),   # mouth cleft
        (64.2, 16.0),   # lower jaw tip
        (62.5, 18.2),   # chin
        (51.0, 19.2),   # throat pouch
        (45.5, 21.0),   # chest
        (48.5, 25.5),   # front leg forward
        (51.5, 26.2),   # front toes
        (51.0, 27.0),
        (44.5, 27.0),   # front heel
        (42.0, 22.8),   # belly front
        (37.0, 23.0),
        (37.0, 27.0),   # tenon right shoulder
        (37.0, 30.0),   # 3 mm base tenon (18 mm wide: x=19..37)
        (19.0, 30.0),
        (19.0, 27.0),
        (25.0, 23.2),   # belly rear
        (23.5, 27.0),   # hind leg toes
        (17.5, 27.0),   # hind heel
        (18.5, 22.8),   # thigh
        (11.0, 21.5),   # lower tail sweep
        (4.5, 19.8),
    ]
    d = "M" + " L".join(f"{ox+x:.2f},{oy+y:.2f}" for x, y in outline) + " Z"
    els = [f'<path d="{d}" {CUT}/>']

    # Engraved eye, nostril, jaw teeth & ornate saddle blanket + scale rows
    els.append(f'<circle cx="{ox+42.2:.2f}" cy="{oy+10.4:.2f}" r="1.15" {ENG}/>')
    els.append(f'<circle cx="{ox+61.2:.2f}" cy="{oy+11.0:.2f}" r="0.65" {ENG}/>')
    # Interlocking teeth along jaw
    for tx in (53.5, 55.8, 58.0, 60.2, 62.4):
        els.append(f'<polygon points="{ox+tx:.2f},{oy+14.8:.2f} {ox+tx+1.0:.2f},{oy+14.8:.2f} {ox+tx+0.5:.2f},{oy+16.0:.2f}" {ENG}/>')
    # Ornate saddle blanket & scalloped skirt
    els.append(
        f'<path d="M{ox+22.5:.2f},{oy+11.8:.2f} Q{ox+28.0:.2f},{oy+10.2:.2f} {ox+34.0:.2f},{oy+11.5:.2f} '
        f'L{ox+35.2:.2f},{oy+18.5:.2f} Q{ox+28.0:.2f},{oy+20.8:.2f} {ox+21.5:.2f},{oy+18.5:.2f} Z" {SCORE}/>'
    )
    els.append(f'<ellipse cx="{ox+28.2:.2f}" cy="{oy+15.2:.2f}" rx="3.8" ry="2.6" {ENG_LINE}/>')
    # Bridle / collar strap
    els.append(f'<line x1="{ox+35.2:.2f}" y1="{oy+12.0:.2f}" x2="{ox+44.5:.2f}" y2="{oy+19.5:.2f}" {SCORE}/>')
    # Dorsal & tail scute scales
    for sx, sy in [(8, 17.6), (11.5, 17.0), (15, 16.2), (18.5, 15.5), (36.5, 13.0), (39.5, 14.2), (15.5, 19.2), (19.5, 19.8)]:
        els.append(f'<rect x="{ox+sx:.2f}" y="{oy+sy:.2f}" width="2.2" height="1.1" rx="0.4" {ENG}/>')
    return "\n".join(els)


def _valance_panel(ox, oy, kind="palm"):
    """Scalloped canopy fascia panel (56 mm wide x 32 mm tall) matching image2.jpeg."""
    w, h = 56.0, 32.0
    # Top has central scallop crown, bottom has 3 graceful fairground scallops, sides have 3 mm finger notches
    d = (
        f"M{ox+T:.2f},{oy+4.0:.2f} "
        f"Q{ox+14.0:.2f},{oy+4.0:.2f} {ox+20.0:.2f},{oy+1.5:.2f} "
        f"Q{ox+28.0:.2f},{oy-1.2:.2f} {ox+36.0:.2f},{oy+1.5:.2f} "
        f"Q{ox+42.0:.2f},{oy+4.0:.2f} {ox+w-T:.2f},{oy+4.0:.2f} "
        f"L{ox+w-T:.2f},{oy+10.0:.2f} L{ox+w:.2f},{oy+10.0:.2f} "
        f"L{ox+w:.2f},{oy+20.0:.2f} L{ox+w-T:.2f},{oy+20.0:.2f} "
        f"L{ox+w-T:.2f},{oy+27.5:.2f} "
        f"Q{ox+46.0:.2f},{oy+32.5:.2f} {ox+37.5:.2f},{oy+28.0:.2f} "
        f"Q{ox+28.0:.2f},{oy+33.5:.2f} {ox+18.5:.2f},{oy+28.0:.2f} "
        f"Q{ox+10.0:.2f},{oy+32.5:.2f} {ox+T:.2f},{oy+27.5:.2f} "
        f"L{ox+T:.2f},{oy+20.0:.2f} L{ox:.2f},{oy+20.0:.2f} "
        f"L{ox:.2f},{oy+10.0:.2f} L{ox+T:.2f},{oy+10.0:.2f} Z"
    )
    els = [f'<path d="{d}" {CUT}/>']
    # Crown shell ornament
    els.append(f'<circle cx="{ox+28.0:.2f}" cy="{oy+4.2:.2f}" r="2.1" {ENG_LINE}/>')
    # Beaded pearl festoons along lower scallops
    for k in range(11):
        bx = ox + 7.0 + k * 4.2
        by = oy + 25.0 + 2.4 * math.sin(k * math.pi / 5.0)
        els.append(f'<circle cx="{bx:.2f}" cy="{by:.2f}" r="0.75" {ENG}/>')

    if kind == "palm":
        # Oval Darwin harbour palm vignette
        els.append(f'<ellipse cx="{ox+28.0:.2f}" cy="{oy+15.2:.2f}" rx="16.5" ry="8.2" {ENG_LINE}/>')
        els.append(f'<ellipse cx="{ox+28.0:.2f}" cy="{oy+15.2:.2f}" rx="18.0" ry="9.5" {SCORE}/>')
        # Water horizon + tropical palms left & right
        els.append(f'<line x1="{ox+13.5:.2f}" y1="{oy+18.2:.2f}" x2="{ox+42.5:.2f}" y2="{oy+18.2:.2f}" {ENG_LINE}/>')
        for px, lean in ((19.0, 2.2), (37.0, -2.2)):
            els.append(f'<path d="M{ox+px:.2f},{oy+21.0:.2f} Q{ox+px+lean:.2f},{oy+15.5:.2f} {ox+px+lean*1.3:.2f},{oy+11.5:.2f}" {ENG_LINE}/>')
            cx, cy = ox + px + lean * 1.3, oy + 11.5
            for a in (-2.4, -1.7, -0.9, -0.2, 0.4):
                els.append(f'<line x1="{cx:.2f}" y1="{cy:.2f}" x2="{cx+4.2*math.cos(a):.2f}" y2="{cy+3.2*math.sin(a):.2f}" {ENG_LINE}/>')
    else:
        # Cameo medallion + side pearl garlands
        els.append(f'<ellipse cx="{ox+28.0:.2f}" cy="{oy+15.0:.2f}" rx="5.2" ry="7.4" {ENG_LINE}/>')
        els.append(f'<ellipse cx="{ox+28.0:.2f}" cy="{oy+15.0:.2f}" rx="7.0" ry="9.2" {SCORE}/>')
        for side_s in (-1, 1):
            for step in range(1, 5):
                bx = ox + 28.0 + side_s * (7.5 + step * 3.3)
                by = oy + 12.5 + step * 1.4
                els.append(f'<circle cx="{bx:.2f}" cy="{by:.2f}" r="0.7" {ENG}/>')
    return "\n".join(els)


def build_waterfront_carousel(out_dir):
    W, H = 760.0, 480.0
    P = []

    # Sheet Title Header (Ruby operator green)
    P.append(_lbl("CYBER CITY DARWIN - WATERFRONT CROCODILE CAROUSEL (3 MM MDF, 1:1 MM, 760 x 480 MM SHEET)", 10, 8, 2.5))
    P.append(_lbl("RED #FF0000 = CUT   BLUE #0000FF = SCORE   BLACK #000000 = ENGRAVE   GREEN #00AA00 = IGNORE", 10, 13, 2.0))

    # 1. CIRCULAR PLINTH BASE (Ø 164 mm) -> centre at (96, 106)
    bcx, bcy = 96.0, 106.0
    P.append(_lbl("1. PLINTH BASE DISC (164 MM) - PI 4 M2.5 + ULN2003 MOUNTS", 14, 21))
    P.append(f'<circle cx="{bcx:.2f}" cy="{bcy:.2f}" r="82.00" {CUT}/>')
    P.append(_octagon_path(bcx, bcy, 140.0, style=SCORE))
    # 8 mortise slots around the 140 mm octagon perimeter for plinth wall bottom tabs (14 x 3 mm)
    r_flat = 70.0 - T / 2.0
    for k in range(8):
        ang = k * (math.pi / 4.0)
        deg = k * 45.0
        P.append(
            f'<g transform="translate({bcx:.2f},{bcy:.2f}) rotate({deg:.1f})">'
            f'<rect x="-7.00" y="{r_flat - T/2:.2f}" width="14.00" height="{T:.2f}" {CUT}/>'
            f'</g>'
        )
    # Pi 4 M2.5 mounting holes (58 x 49 mm) centred inside base
    for dx in (-29.0, 29.0):
        for dy in (-24.5, 24.5):
            P.append(f'<circle cx="{bcx+dx:.2f}" cy="{bcy+dy:.2f}" r="1.40" {CUT}/>')
    # Rear cable pass-through hole (12 mm)
    P.append(f'<circle cx="{bcx:.2f}" cy="{bcy-52.0:.2f}" r="6.00" {CUT}/>')
    t_front, tw_f = _txt("DARWIN WATERFRONT", 0, 0, 3.0)
    t_front, _ = _txt("DARWIN WATERFRONT", bcx - tw_f / 2.0, bcy + 74.5, 3.0)
    P.append(t_front)

    # 2. STATIONARY MOTOR DECK (140 mm octagon) -> centre at (268, 106)
    mcx, mcy = 268.0, 106.0
    P.append(_lbl("2. STATIONARY MOTOR DECK (28BYJ-48 MOUNT, 35 MM M3 EARS)", 192, 21))
    P.append(_octagon_path(mcx, mcy, 140.0, style=CUT))
    for k in range(8):
        deg = k * 45.0
        P.append(
            f'<g transform="translate({mcx:.2f},{mcy:.2f}) rotate({deg:.1f})">'
            f'<rect x="-7.00" y="{r_flat - T/2:.2f}" width="14.00" height="{T:.2f}" {CUT}/>'
            f'</g>'
        )
    # 28BYJ-48 output shaft sits 8 mm eccentric from motor body centre:
    # Place shaft boss dead-centre at (mcx, mcy) -> M3 mounting ears sit at (mcx +- 17.5, mcy + 8.0)
    P.append(f'<circle cx="{mcx:.2f}" cy="{mcy:.2f}" r="5.00" {CUT}/>')
    P.append(f'<circle cx="{mcx-17.5:.2f}" cy="{mcy+8.0:.2f}" r="1.65" {CUT}/>')
    P.append(f'<circle cx="{mcx+17.5:.2f}" cy="{mcy+8.0:.2f}" r="1.65" {CUT}/>')
    P.append(f'<circle cx="{mcx:.2f}" cy="{mcy+8.0:.2f}" r="14.00" {SCORE}/>')
    # LED wire pass-through hole
    P.append(f'<circle cx="{mcx+32.0:.2f}" cy="{mcy-28.0:.2f}" r="4.50" {CUT}/>')

    # 3. ROTATING 140 MM TURNTABLE DISC -> centre at (96, 276)
    tcx, tcy = 96.0, 276.0
    P.append(_lbl("3. ROTATING TURNTABLE (140 MM) - 4 CROC SLOTS + KEYED SHAFT", 14, 198))
    P.append(f'<circle cx="{tcx:.2f}" cy="{tcy:.2f}" r="70.00" {CUT}/>')
    P.append(_keyed_shaft_path(tcx, tcy))
    P.append(_octagon_path(tcx, tcy, 54.0, style=SCORE))
    # 4 Saltwater crocodile slots (18 x 3 mm) at 0, 90, 180, 270 deg at radius 46 mm (tangential orientation)
    for k in range(4):
        deg = k * 90.0
        P.append(
            f'<g transform="translate({tcx:.2f},{tcy:.2f}) rotate({deg:.1f})">'
            f'<rect x="-9.00" y="-47.50" width="18.00" height="{T:.2f}" {CUT}/>'
            f'</g>'
        )
    # 8 outer canopy pole mortises (3 x 3 mm) at radius 61 mm
    for k in range(8):
        deg = 22.5 + k * 45.0
        P.append(
            f'<g transform="translate({tcx:.2f},{tcy:.2f}) rotate({deg:.1f})">'
            f'<rect x="-1.50" y="-62.50" width="{T:.2f}" height="{T:.2f}" {CUT}/>'
            f'</g>'
        )

    # 4. CANOPY SUPPORT RING (142 mm) -> centre at (268, 276)
    ccx, ccy = 268.0, 276.0
    P.append(_lbl("4. CANOPY CEILING RING (142 MM) - 4x 5 MM PWM LED HOLES", 192, 198))
    P.append(f'<circle cx="{ccx:.2f}" cy="{ccy:.2f}" r="71.00" {CUT}/>')
    P.append(f'<circle cx="{ccx:.2f}" cy="{ccy:.2f}" r="22.00" {CUT}/>')
    # 8 matching outer pole mortises + 8 rafter heel slots + 4x 5 mm LED holes
    for k in range(8):
        deg = 22.5 + k * 45.0
        P.append(
            f'<g transform="translate({ccx:.2f},{ccy:.2f}) rotate({deg:.1f})">'
            f'<rect x="-1.50" y="-62.50" width="{T:.2f}" height="{T:.2f}" {CUT}/>'
            f'<rect x="-1.50" y="-68.50" width="{T:.2f}" height="6.00" {SCORE}/>'
            f'</g>'
        )
    for k in range(4):
        ang = math.pi / 4.0 + k * (math.pi / 2.0)
        P.append(f'<circle cx="{ccx + 44.0*math.cos(ang):.2f}" cy="{ccy + 44.0*math.sin(ang):.2f}" r="2.55" {CUT}/>')

    # 5. 8x OCTAGONAL PLINTH WALLS (58 x 36 mm) -> bottom-left grid (2 rows x 4 cols)
    P.append(_lbl("5. OCTAGONAL FINGER-JOINTED PLINTH WALLS x8 (PANEL 8 HAS CABLE PORT)", 14, 358))
    for idx in range(8):
        col = idx % 4
        row = idx // 4
        wx = 14.0 + col * 66.0
        wy = 364.0 + row * 50.0
        P.append(_plinth_wall(wx, wy, cable_notch=(idx == 7)))

    # 6. 4x SADDLED SALTWATER CROCODILE FIGURES -> top-right quadrant (x=360..660, y=24..100)
    P.append(_lbl("6. DARWIN SALTWATER CROCODILE RIDE STANDEES x4 (SLOT INTO TURNTABLE)", 358, 21))
    for idx in range(4):
        col = idx % 2
        row = idx // 2
        P.append(_crocodile(360.0 + col * 76.0, 26.0 + row * 36.0))

    # D-Shaft glue-under torque collars x2 + Top Hub Disc + Pennant Flag Finial (x=522..745, y=24..96)
    P.append(_lbl("7. SHAFT COLLARS x2, ROOF HUB & FLAG", 522, 21))
    for k in range(2):
        scx, scy = 542.0 + k * 34.0, 44.0
        P.append(f'<circle cx="{scx:.2f}" cy="{scy:.2f}" r="14.00" {CUT}/>')
        P.append(_keyed_shaft_path(scx, scy))
    # Top roof hub disc (Ø 36 mm with 8 radial 3 mm slots + centre flag slot)
    hcx, hcy = 620.0, 48.0
    P.append(f'<circle cx="{hcx:.2f}" cy="{hcy:.2f}" r="18.00" {CUT}/>')
    P.append(f'<rect x="{hcx-1.5:.2f}" y="{hcy-4.0:.2f}" width="{T:.2f}" height="8.00" {CUT}/>')
    for k in range(8):
        deg = k * 45.0
        P.append(
            f'<g transform="translate({hcx:.2f},{hcy:.2f}) rotate({deg:.1f})">'
            f'<rect x="-1.50" y="-18.00" width="{T:.2f}" height="8.00" {CUT}/>'
            f'</g>'
        )
    # Waving swallowtail pennant flag finial (matching image2.jpeg)
    fx, fy = 656.0, 26.0
    flag_d = (
        f"M{fx+4.0:.2f},{fy+44.0:.2f} L{fx+4.0:.2f},{fy+2.0:.2f} "
        f"Q{fx+5.5:.2f},{fy:.2f} {fx+7.0:.2f},{fy+2.0:.2f} "
        f"L{fx+7.0:.2f},{fy+4.0:.2f} "
        f"Q{fx+16.0:.2f},{fy+2.0:.2f} {fx+26.0:.2f},{fy+5.0:.2f} "
        f"L{fx+21.0:.2f},{fy+9.5:.2f} L{fx+27.0:.2f},{fy+14.0:.2f} "
        f"Q{fx+16.0:.2f},{fy+16.5:.2f} {fx+7.0:.2f},{fy+14.0:.2f} "
        f"L{fx+7.0:.2f},{fy+44.0:.2f} Z"
    )
    P.append(f'<path d="{flag_d}" {CUT}/>')

    # Kerf test gauge (x=694..748, y=30..64)
    P.append(_lbl("KERF GAUGE", 694, 26, 1.9))
    P.append(f'<rect x="694.00" y="30.00" width="52.00" height="24.00" rx="1.5" {CUT}/>')
    for idx, kw in enumerate((2.85, 2.95, 3.00, 3.05)):
        kx = 700.0 + idx * 11.5
        P.append(f'<rect x="{kx:.2f}" y="30.00" width="{kw:.2f}" height="11.00" {CUT}/>')

    # 8. 8x SCALLOPED VALANCE FASCIA PANELS (4x Palm Vignette + 4x Cameo Medallion) -> x=358..748, y=110..260
    P.append(_lbl("8. SCALLOPED CANOPY VALANCES x8 (4x PALM HARBOUR VIGNETTE + 4x CAMEO MEDALLION)", 358, 106))
    for idx in range(8):
        col = idx % 4
        row = idx // 4
        vx = 358.0 + col * 98.0
        vy = 112.0 + row * 40.0
        # Keep inside 760 mm width: 4 cols * 96 mm -> let's use 2 rows of 4 at 96 mm? 358 + 4*96 = 742 < 760!
        vx = 358.0 + col * 96.0
        P.append(_valance_panel(vx, vy, kind=("palm" if idx % 2 == 0 else "cameo")))

    # 9. 8x CENTRAL OCTAGONAL COLUMN PANELS (22 x 82 mm) + 8x VERTICAL POLES (6 x 88 mm) -> x=358..748, y=204..310
    P.append(_lbl("9. CENTRAL COLUMN PANELS x8 (ENGRAVED ARCH) + CANOPY HANGER POLES x8", 358, 200))
    for idx in range(8):
        cx0 = 358.0 + idx * 25.5
        cy0 = 205.0
        P.append(f'<rect x="{cx0:.2f}" y="{cy0:.2f}" width="22.00" height="82.00" {CUT}/>')
        P.append(f'<rect x="{cx0+3.5:.2f}" y="{cy0+6.0:.2f}" width="15.00" height="70.00" rx="5.0" {ENG_LINE}/>')
        P.append(f'<rect x="{cx0+5.2:.2f}" y="{cy0+8.5:.2f}" width="11.60" height="65.00" rx="3.8" {SCORE}/>')
    for idx in range(8):
        px0 = 566.0 + idx * 10.5
        py0 = 205.0
        # 5.5 mm wide hanger pole with 3 x 3 mm top & bottom tenons (total 88 mm)
        pole_d = (
            f"M{px0+1.25:.2f},{py0:.2f} L{px0+4.25:.2f},{py0:.2f} "
            f"L{px0+4.25:.2f},{py0+T:.2f} L{px0+5.5:.2f},{py0+T:.2f} "
            f"L{px0+5.5:.2f},{py0+85.0:.2f} L{px0+4.25:.2f},{py0+85.0:.2f} "
            f"L{px0+4.25:.2f},{py0+88.0:.2f} L{px0+1.25:.2f},{py0+88.0:.2f} "
            f"L{px0+1.25:.2f},{py0+85.0:.2f} L{px0:.2f},{py0+85.0:.2f} "
            f"L{px0:.2f},{py0+T:.2f} L{px0+1.25:.2f},{py0+T:.2f} Z"
        )
        P.append(f'<path d="{pole_d}" {CUT}/>')

    # 10. 8x PITCHED ROOF RAFTERS (68 x 24 mm) -> x=358..748, y=308..460
    P.append(_lbl("10. PITCHED CANOPY ROOF RAFTERS x8 (SLOT INTO TOP HUB & CANOPY RING)", 358, 304))
    for idx in range(8):
        col = idx % 4
        row = idx // 4
        rx0 = 358.0 + col * 96.0
        ry0 = 310.0 + row * 42.0
        rafter_d = (
            f"M{rx0:.2f},{ry0+28.0:.2f} "
            f"L{rx0+66.0:.2f},{ry0+4.0:.2f} "
            f"L{rx0+72.0:.2f},{ry0+4.0:.2f} "
            f"L{rx0+72.0:.2f},{ry0+12.0:.2f} "
            f"L{rx0+69.0:.2f},{ry0+12.0:.2f} "
            f"L{rx0+69.0:.2f},{ry0+20.0:.2f} "
            f"L{rx0+12.0:.2f},{ry0+28.0:.2f} "
            f"L{rx0+12.0:.2f},{ry0+31.0:.2f} "
            f"L{rx0+6.0:.2f},{ry0+31.0:.2f} "
            f"L{rx0+6.0:.2f},{ry0+28.0:.2f} Z"
        )
        P.append(f'<path d="{rafter_d}" {CUT}/>')

    out_svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W:.0f}mm" height="{H:.0f}mm" viewBox="0 0 {W:.0f} {H:.0f}">\n'
        + "\n".join(P)
        + "\n</svg>\n"
    )
    out_file = os.path.join(out_dir, "waterfront-carousel-cutsheet.svg")
    with open(out_file, "w", encoding="utf-8") as f:
        f.write(out_svg)
    return (W, H)
