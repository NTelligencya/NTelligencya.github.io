# build_carousel_assembly_check.py
# =============================================================================
# 3D Blender Assembly & Concealed Electronics Fit Check
# Model: Waterfront Crocodile Carousel + 'Tickets' Booth (Feature Piece)
# Source Cut Sheet: Laser files/High-Fidelity/waterfront-carousel-high-fidelity.svg
#
# What this script does:
#   1. Reads the real Trotec SVG cut sheet directly (all 82 red outer cut paths,
#      all magenta inner holes and slots, and all black raster engravings).
#   2. Verifies every 3D mechanical and concealed-electronics clearance in
#      millimetres (works in plain Python 3 on the command line OR inside Blender).
#   3. When run inside Blender 5.x, extrudes every laser-cut part to 3.00 mm MDF,
#      applies burnt laser-cut edges, lifted woodcut engravings (+0.06 mm so faces
#      never shimmer), 0.20 mm edge bevels, and procedural painted/raw MDF grain.
#   4. Builds the complete 1:1 concealed electronics kit inside the octagonal plinth
#      and 'Tickets' Booth:
#        - Raspberry Pi 4B / Pi 5 (85 x 56 mm) on 3.5 mm M2.5 brass standoffs
#        - ULN2003 stepper driver board (35 x 31 mm) on 3.5 mm M2.5 standoffs
#        - Arduino Nano v3 on screw-terminal carrier (43.2 x 18.0 mm)
#        - 28BYJ-48 geared stepper motor (28 mm body, 35 mm M3 ears, keyed shaft)
#        - 8x stationary rim 5 mm LEDs + axial 330 ohm resistors
#        - 1x 'Tickets' Booth interior window 5 mm LED + 3 rear tactile buttons + E-STOP
#   5. Applies all v4 Blender lighting and material fixes (AgX colour transform,
#      96 EEVEE render samples with raytracing, Light Path sky split, capped LED
#      emission <= 2.6, procedural Noise+Bump surface grain, and Depth of Field).
#   6. Animates 360 frames at 24 fps:
#        - Frames 1..216: smooth fairground carousel spin driven by the stepper shaft
#        - Frames 216..300: exploded cutaway inspection (front two plinth skirt panels
#          slide forward and upper carousel deck lifts 34 mm so you can inspect the
#          concealed Raspberry Pi, Arduino, ULN2003, and stepper clearances)
#        - Frames 300..360: hold cutaway pose for inspection
#   7. Saves Blender/waterfront-carousel-fit-check.blend and renders three high-res
#      PNG stills into Blender/Renders/carousel-v1-*.png.
#
# How to run in plain Python (runs the 3D clearance audit on the SVG):
#   python3 "Blender/build_carousel_assembly_check.py"
#
# How to run inside Blender 5.x (builds the 3D model, saves .blend & renders stills):
#   Blender > Scripting workspace > Open > select this file > Run Script
#   (Warning: clears all objects in the currently open Blender scene first.)
# =============================================================================

import json
import math
import os
import re
import sys
import xml.etree.ElementTree as ET

# Check whether we are running inside Blender (`bpy` available) or plain Python 3.
try:
    import bpy
    import bmesh
    from mathutils import Matrix, Vector
    IN_BLENDER = True
except ImportError:
    IN_BLENDER = False


# =============================================================================
# SECTION 1: PROJECT PATHS & PHYSICAL CONSTANTS (ALL SIZES IN MILLIMETRES)
# =============================================================================

T = 3.00            # 3.00 mm MDF sheet thickness (matches carousel_svg_gen.py)
KERF = 0.20         # 0.20 mm measured laser kerf on Trotec Speedy 360
ENG_LIFT = 0.06     # Lift engraving 0.06 mm off the wood face to stop Z-fighting

# Key Z-heights (measured upwards from Z = 0.0 at underside of the 168 mm Base Disc)
Z_BASE_BOT = 0.0
Z_BASE_TOP = T                          # 3.00 mm: top surface of Base Disc
PLINTH_STAND_H = 48.40                  # Standing height of all 8 scalloped plinth walls
Z_TOP_DECK_BOT = Z_BASE_TOP + PLINTH_STAND_H   # 51.40 mm: underside of Stationary Top Deck
Z_TOP_DECK_TOP = Z_TOP_DECK_BOT + T     # 54.40 mm: top surface of Stationary Top Deck
Z_MOTOR_DECK_BOT = Z_TOP_DECK_BOT - T   # 48.40 mm: self-centring Motor Deck glued under Top Deck
Z_MOTOR_DECK_TOP = Z_TOP_DECK_BOT       # 51.40 mm

# 28BYJ-48 stepper motor Z-stack (bolted underneath Internal Stepper Motor Deck)
MOTOR_CAN_R = 14.00                     # 28.0 mm diameter steel gearbox can
MOTOR_CAN_DEPTH = 19.80                 # 19.0 mm can + 0.8 mm mounting tab thickness
MOTOR_SHAFT_LEN = 10.00                 # Shaft rises 10.0 mm above mounting ear top face
Z_MOTOR_EARS = Z_MOTOR_DECK_BOT         # 48.40 mm: motor mounting tabs bolt flush here
Z_MOTOR_BOT = Z_MOTOR_EARS - MOTOR_CAN_DEPTH   # 28.60 mm: lowest point of stepper motor can
Z_SHAFT_TIP = Z_MOTOR_EARS + MOTOR_SHAFT_LEN   # 58.40 mm: tip of double-D stepper shaft

# Rotating Turntable & Shaft Collar Z-stack (sits on double-D flat Z = 52.40 .. 58.40 mm)
Z_COLLAR1_BOT = 52.40                   # 3.0 mm MDF Shaft Collar #1 inside 68 mm Top Deck well
Z_COLLAR1_TOP = 55.40                   # Rises 1.00 mm proud of Stationary Top Deck (54.40 mm)
Z_TURNTABLE_BOT = Z_COLLAR1_TOP         # 55.40 mm: +1.00 mm friction-free air gap above Top Deck
Z_TURNTABLE_TOP = Z_TURNTABLE_BOT + T   # 58.40 mm: flush with top of stepper shaft
COLUMN_SPAN_H = 84.00                   # Clear vertical span of centre column & riding poles
Z_CEILING_BOT = Z_TURNTABLE_TOP + COLUMN_SPAN_H  # 142.40 mm: underside of Canopy Ceiling Ring
Z_CEILING_TOP = Z_CEILING_BOT + T       # 145.40 mm: top surface of Canopy Ceiling Ring

# Octagon & radial constants
PLINTH_WALL_W = 62.00
R_PLINTH_OUTER = PLINTH_WALL_W / (2.0 * math.tan(math.pi / 8.0))  # 74.841 mm outer wall apothem
R_PLINTH_INNER = R_PLINTH_OUTER - T                               # 71.841 mm inner wall apothem
R_COLUMN_OUTER = 27.00                                            # 54.0 mm centre column outer apothem
R_BALUSTRADE = 78.80                                              # Stationary picket fence radius
R_LED_RING = 70.00                                                # 8x stationary 5 mm LEDs on Top Deck
R_CROC_MOUNT = 44.50                                              # 4x crocodile tangential slot radius
R_POLE_RING = 59.00                                               # 8x vine & fluted pole radius

# 'Tickets' Booth placement on the right side of the oval display baseboard
BOOTH_CX, BOOTH_CY = 118.0, -18.0
BOOTH_W, BOOTH_D, BOOTH_SIDE_H = 54.0, 44.0, 76.0

# Animation settings (24 frames per second, 15 seconds total)
FPS = 24
SPIN_END_FRAME = 216
CUTAWAY_OPEN_FRAME = 300
LAST_FRAME = 360


def find_project_root():
    """Finds the Cyber City Trotec Project root folder on macOS or Windows."""
    script_dir = os.path.dirname(os.path.abspath(__file__)) if "__file__" in globals() else os.getcwd()
    candidates = [
        os.path.normpath(os.path.join(script_dir, "..")),
        "/Users/sallydavis/ObsidianSyncVaults/2026-SYNC/Cyber City Trotec Project",
        "/Users/sallydavis/ObsidianSyncVaults/2026-SYNC/Cyber Trotec City Project",
        os.path.expanduser("~/Documents/2026-SYNC/Cyber City Trotec Project"),
    ]
    for folder in candidates:
        svg_test = os.path.join(folder, "Laser files", "High-Fidelity", "waterfront-carousel-high-fidelity.svg")
        if os.path.isfile(svg_test):
            return folder
    raise FileNotFoundError("Could not find Laser files/High-Fidelity/waterfront-carousel-high-fidelity.svg")


# =============================================================================
# SECTION 2: PURE-PYTHON SVG GEOMETRY PARSER (READS REAL CUT SHEET DIRECTLY)
# =============================================================================

def sample_svg_arc(x1, y1, rx, ry, phi_deg, large_arc, sweep, x2, y2, steps=18):
    """Converts an SVG elliptical arc command ('A') into evenly spaced (x, y) points."""
    if math.hypot(x2 - x1, y2 - y1) < 1e-6 or rx <= 0.0 or ry <= 0.0:
        return [(x2, y2)]
    phi = math.radians(phi_deg)
    cp, sp_ = math.cos(phi), math.sin(phi)
    dx2, dy2 = (x1 - x2) * 0.5, (y1 - y2) * 0.5
    x1p = cp * dx2 + sp_ * dy2
    y1p = -sp_ * dx2 + cp * dy2

    lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry)
    if lam > 1.0:
        scale = math.sqrt(lam)
        rx *= scale
        ry *= scale

    num = max(0.0, rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p)
    den = max(1e-12, rx * rx * y1p * y1p + ry * ry * x1p * x1p)
    sign = -1.0 if large_arc == sweep else 1.0
    coef = sign * math.sqrt(num / den)
    cxp = coef * (rx * y1p / ry)
    cyp = coef * (-ry * x1p / rx)
    cx = cp * cxp - sp_ * cyp + (x1 + x2) * 0.5
    cy = sp_ * cxp + cp * cyp + (y1 + y2) * 0.5

    def vec_angle(ux, uy, vx, vy):
        return math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)

    theta1 = vec_angle(1.0, 0.0, (x1p - cxp) / rx, (y1p - cyp) / ry)
    dtheta = vec_angle((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry)
    if sweep == 0 and dtheta > 0:
        dtheta -= 2.0 * math.pi
    elif sweep == 1 and dtheta < 0:
        dtheta += 2.0 * math.pi

    pts = []
    for k in range(1, steps + 1):
        th = theta1 + dtheta * (k / float(steps))
        px = cp * (rx * math.cos(th)) - sp_ * (ry * math.sin(th)) + cx
        py = sp_ * (rx * math.cos(th)) + cp * (ry * math.sin(th)) + cy
        pts.append((px, py))
    return pts


def sample_path_d(d_attr, curve_steps=8):
    """Turns an SVG <path d='...'> string (supporting M, L, Q, A, Z) into point rings."""
    tokens = re.findall(r"[MLQAZ]|[-+]?\d*\.?\d+", d_attr)
    rings, current = [], []
    i, cmd = 0, None
    while i < len(tokens):
        tk = tokens[i]
        if tk in ("M", "L", "Q", "A", "Z"):
            cmd = tk
            i += 1
            if cmd == "Z":
                if len(current) >= 3:
                    if math.hypot(current[0][0] - current[-1][0], current[0][1] - current[-1][1]) < 1e-4:
                        current.pop()
                    rings.append(current)
                current = []
            continue

        if cmd == "M":
            if len(current) >= 3:
                rings.append(current)
            current = [(float(tokens[i]), float(tokens[i + 1]))]
            i += 2
            cmd = "L"
        elif cmd == "L":
            current.append((float(tokens[i]), float(tokens[i + 1])))
            i += 2
        elif cmd == "Q":
            x0, y0 = current[-1]
            x1, y1 = float(tokens[i]), float(tokens[i + 1])
            x2, y2 = float(tokens[i + 2]), float(tokens[i + 3])
            for s in range(1, curve_steps + 1):
                t = s / float(curve_steps)
                mt = 1.0 - t
                current.append((
                    mt * mt * x0 + 2.0 * mt * t * x1 + t * t * x2,
                    mt * mt * y0 + 2.0 * mt * t * y1 + t * t * y2,
                ))
            i += 4
        elif cmd == "A":
            x0, y0 = current[-1]
            rx, ry, rot = float(tokens[i]), float(tokens[i + 1]), float(tokens[i + 2])
            fa, fs = int(float(tokens[i + 3])), int(float(tokens[i + 4]))
            x2, y2 = float(tokens[i + 5]), float(tokens[i + 6])
            current.extend(sample_svg_arc(x0, y0, rx, ry, rot, fa, fs, x2, y2, steps=16))
            i += 7
        else:
            i += 1

    if len(current) >= 3:
        rings.append(current)
    return rings


def element_to_rings(el, circle_steps=48):
    """Converts an SVG <circle>, <rect>, or <path> element into closed 2D point rings."""
    tag = el.tag.split("}")[-1]
    if tag == "circle":
        cx = float(el.attrib["cx"])
        cy = float(el.attrib["cy"])
        r = float(el.attrib["r"])
        return [[
            (cx + r * math.cos(2.0 * math.pi * k / circle_steps),
             cy + r * math.sin(2.0 * math.pi * k / circle_steps))
            for k in range(circle_steps)
        ]]
    if tag == "rect":
        x = float(el.attrib["x"])
        y = float(el.attrib["y"])
        w = float(el.attrib["width"])
        h = float(el.attrib["height"])
        rx = min(float(el.attrib.get("rx", "0") or 0.0), w * 0.5, h * 0.5)
        if rx <= 0.05:
            return [[(x, y), (x + w, y), (x + w, y + h), (x, y + h)]]
        pts = []
        corners = [
            (x + w - rx, y + rx, -math.pi * 0.5, 0.0),
            (x + w - rx, y + h - rx, 0.0, math.pi * 0.5),
            (x + rx, y + h - rx, math.pi * 0.5, math.pi),
            (x + rx, y + rx, math.pi, math.pi * 1.5),
        ]
        for ccx, ccy, a0, a1 in corners:
            for k in range(5):
                a = a0 + (a1 - a0) * (k / 4.0)
                pts.append((ccx + rx * math.cos(a), ccy + rx * math.sin(a)))
        return [pts]
    if tag == "path":
        return sample_path_d(el.attrib["d"])
    return []


def ring_bbox(ring):
    """Returns (xmin, ymin, xmax, ymax) for a 2D point ring."""
    xs = [p[0] for p in ring]
    ys = [p[1] for p in ring]
    return min(xs), min(ys), max(xs), max(ys)


def pt_in_poly_2d(x, y, poly):
    """Ray-casting point-in-polygon check so nested parts (like roof hub vs cupola) never mix holes."""
    inside = False
    n = len(poly)
    j = n - 1
    for i in range(n):
        xi, yi = poly[i]
        xj, yj = poly[j]
        if ((yi > y) != (yj > y)) and (x < (xj - xi) * (y - yi) / (yj - yi + 1e-12) + xi):
            inside = not inside
        j = i
    return inside


# Exact (width, height) bounding-box lookup table for all 82 parts on the sheet.
PART_DIMENSIONS = [
    (168.0, 168.0, "base_disc"),
    (166.0, 166.0, "top_deck"),
    (143.4, 143.4, "ceiling_ring"),
    (143.2, 143.2, "motor_deck"),
    (132.0, 132.0, "turntable"),
    (74.8,  36.6,  "crocodile"),
    (62.0,  51.4,  "plinth_wall"),
    (62.0,  33.7,  "valance"),
    (22.4,  90.0,  "column_panel"),
    (6.0,   90.0,  "fluted_pole"),
    (62.5,  26.0,  "rafter"),
    (52.0,  21.5,  "balustrade"),
    (90.0,  8.2,   "vine_pole"),
    (54.0,  87.5,  "booth_front"),
    (54.0,  76.0,  "booth_rear"),
    (44.0,  76.0,  "booth_side"),
    (54.0,  34.0,  "booth_backplate"),
    (47.6,  37.6,  "booth_ceiling"),
    (56.0,  26.1,  "booth_awning"),
    (46.0,  12.5,  "booth_ledge"),
    (19.0,  11.0,  "booth_bracket"),
    (48.0,  38.0,  "booth_floor"),
    (35.9,  35.9,  "roof_hub"),
    (22.0,  22.0,  "cupola_disc"),
    (16.0,  18.0,  "cupola_finial"),
    (54.0,  55.0,  "canopy_wedge"),
    (25.0,  25.0,  "shaft_collar"),
    (48.0,  23.0,  "kerf_gauge"),
]

CENTER_ORIGIN_PARTS = {
    "base_disc", "top_deck", "ceiling_ring", "motor_deck",
    "turntable", "roof_hub", "cupola_disc", "shaft_collar",
}


def parse_carousel_svg(svg_path):
    """Parses waterfront-carousel-high-fidelity.svg into classified parts with local origins."""
    root = ET.parse(svg_path).getroot()
    outer_rings = []
    inner_rings = []
    engrave_rings = []

    for el in root.iter():
        stroke = el.attrib.get("stroke", "none").lower()
        fill = el.attrib.get("fill", "none").lower()
        if stroke == "#ff0000":
            for r in element_to_rings(el, circle_steps=56):
                outer_rings.append(r)
        elif stroke == "#ff00ff":
            for r in element_to_rings(el, circle_steps=32):
                inner_rings.append(r)
        elif fill == "#000000":
            for r in element_to_rings(el, circle_steps=20):
                engrave_rings.append(r)

    # Sort parts in reading order (top-to-bottom rows, then left-to-right) so indexed parts
    # such as Plinth Wall #8 (cable arch) and alternating Valances stay in exact order.
    outer_sorted = sorted(outer_rings, key=lambda r: (round(ring_bbox(r)[1] / 12.0), ring_bbox(r)[0]))

    parts = {}
    unclassified = []
    for ring in outer_sorted:
        b = ring_bbox(ring)
        w, h = b[2] - b[0], b[3] - b[1]
        best_sw, best_sh, best_name = min(
            PART_DIMENSIONS, key=lambda item: math.hypot(w - item[0], h - item[1])
        )
        if math.hypot(w - best_sw, h - best_sh) < 0.85:
            kind = best_name
        else:
            unclassified.append((round(w, 2), round(h, 2)))
            continue

        # Attach inner holes and black engravings whose test point lies inside this part's polygon.
        my_holes = []
        for hr in inner_rings:
            hb = ring_bbox(hr)
            hcx, hcy = (hb[0] + hb[2]) * 0.5, (hb[1] + hb[3]) * 0.5
            if b[0] <= hcx <= b[2] and b[1] <= hcy <= b[3] and pt_in_poly_2d(hcx, hcy, ring):
                my_holes.append(hr)

        my_eng = []
        for er in engrave_rings:
            px, py = er[0]
            if b[0] <= px <= b[2] and b[1] <= py <= b[3] and pt_in_poly_2d(px, py, ring):
                my_eng.append(er)

        # Pick a clean, meaningful local origin (ox, oy) for each part type so 3D glue-up math is exact.
        if kind in CENTER_ORIGIN_PARTS:
            ox, oy = (b[0] + b[2]) * 0.5, (b[1] + b[3]) * 0.5
        elif kind == "crocodile":
            # Midpoint between the two foot tenons (xmin + 30.9 mm) and foot sole line (ymax - 3.0 mm)
            ox, oy = b[0] + 30.9, b[3] - T
        elif kind == "rafter":
            # Centre of bottom tenon shoulder (xmin + 9.0 mm, ymax - 3.0 mm)
            ox, oy = b[0] + 9.0, b[3] - T
        elif kind == "vine_pole":
            # Left tenon tip, vertical centreline
            ox, oy = b[0], (b[1] + b[3]) * 0.5
        elif kind == "fluted_pole":
            # Horizontal centreline, top tenon tip
            ox, oy = (b[0] + b[2]) * 0.5, b[1]
        elif kind == "balustrade":
            # Horizontal centreline, bottom rail shoulder (ymax - 3.0 mm)
            ox, oy = (b[0] + b[2]) * 0.5, b[3] - T
        elif kind == "cupola_finial":
            # Horizontal centreline, tenon shoulder (ymax - 6.5 mm)
            ox, oy = (b[0] + b[2]) * 0.5, b[3] - 6.5
        elif kind == "canopy_wedge":
            # Check whether this wedge was inverted on the cut sheet for nesting:
            # Measure horizontal span near top (ymin + 2 mm) vs bottom (ymax - 2 mm).
            top_xs = [p[0] for p in ring if p[1] < b[1] + 5.0]
            bot_xs = [p[0] for p in ring if p[1] > b[3] - 5.0]
            inverted = (max(top_xs) - min(top_xs)) > (max(bot_xs) - min(bot_xs))
            cx_w, cy_w = (b[0] + b[2]) * 0.5, (b[1] + b[3]) * 0.5
            if inverted:
                rot180 = lambda pts: [(2.0 * cx_w - x, 2.0 * cy_w - y) for (x, y) in pts]
                ring = rot180(ring)
                my_holes = [rot180(hr) for hr in my_holes]
                my_eng = [rot180(er) for er in my_eng]
                b = ring_bbox(ring)
            # Origin at bottom eave midpoint (cx_w, ymax)
            ox, oy = (b[0] + b[2]) * 0.5, b[3]
        else:
            # Rectangular / arched panels: top-left corner (xmin, ymin)
            ox, oy = b[0], b[1]

        shift = lambda pts: [(x - ox, y - oy) for (x, y) in pts]
        parts.setdefault(kind, []).append({
            "bbox_sheet": b,
            "size": (round(w, 2), round(h, 2)),
            "outline": shift(ring),
            "holes": [shift(hr) for hr in my_holes],
            "engrave": [shift(er) for er in my_eng],
        })

    return parts, unclassified


# =============================================================================
# SECTION 3: MATHEMATICAL 3D FIT & CLEARANCE VERIFIER (RUNS EVERY TIME)
# =============================================================================

def audit_carousel_assembly(svg_path):
    """Computes exact 3D clearances from the parsed SVG cut sheet and component specs."""
    parts, unclassified = parse_carousel_svg(svg_path)
    counts = {k: len(v) for k, v in sorted(parts.items())}
    total_parts = sum(counts.values())

    # 1. Concealed plinth XY electronics layout (in 3D plinth coords: Rear = +Y, Front = -Y)
    # Base Disc is rotated so the Ø 13 mm floor grommet sits at Rear (0.0, +62.0).
    # That maps SVG (dx, dy) from (bcx, bcy) -> 3D (X = dx, Y = -dy):
    #   Raspberry Pi 4B / Pi 5 (85 x 56 mm): centre (0.0, +18.0) -> X[-42.5..+42.5], Y[-10.0..+46.0]
    #   ULN2003 driver (35 x 31 mm):         centre (-24.0, -31.0) -> X[-41.5..-6.5], Y[-46.5..-15.5]
    #   Arduino Nano carrier (43.2 x 18.0):  centre (+23.0, -31.0) -> X[+1.4..+44.6], Y[-40.0..-22.0]
    oct_diag_limit = R_PLINTH_INNER * math.sqrt(2.0)  # 101.60 mm for |X| + |Y| inside octagon

    boards = {
        "Raspberry Pi 4B / Pi 5": {"x": (-42.5, 42.5), "y": (-10.0, 46.0), "z": (6.5, 24.1)},
        "ULN2003 Stepper Driver": {"x": (-41.5, -6.5), "y": (-46.5, -15.5), "z": (6.5, 19.5)},
        "Arduino Nano Carrier":   {"x": (1.4, 44.6),   "y": (-40.0, -22.0), "z": (6.5, 19.0)},
    }

    wall_margins = {}
    for bname, spec in boards.items():
        corners = [(x, y) for x in spec["x"] for y in spec["y"]]
        min_margin = min(
            min(R_PLINTH_INNER - abs(x), R_PLINTH_INNER - abs(y), (oct_diag_limit - abs(x) - abs(y)) / math.sqrt(2.0))
            for x, y in corners
        )
        wall_margins[bname] = round(min_margin, 2)

    gap_pi_uln = round(boards["Raspberry Pi 4B / Pi 5"]["y"][0] - boards["ULN2003 Stepper Driver"]["y"][1], 2)
    gap_pi_nano = round(boards["Raspberry Pi 4B / Pi 5"]["y"][0] - boards["Arduino Nano Carrier"]["y"][1], 2)
    gap_uln_nano = round(boards["Arduino Nano Carrier"]["x"][0] - boards["ULN2003 Stepper Driver"]["x"][1], 2)

    # 2. Plinth vertical Z-stack clearance (28BYJ-48 motor can vs Raspberry Pi 4B / Pi 5)
    pi_top_z = boards["Raspberry Pi 4B / Pi 5"]["z"][1]     # 24.10 mm
    motor_pi_z_clearance = round(Z_MOTOR_BOT - pi_top_z, 2) # 28.60 - 24.10 = +4.50 mm

    # 3. Turntable spin & crocodile-to-balustrade radial clearance
    croc_pts = parts["crocodile"][0]["outline"]
    max_tangential = max(abs(p[0]) for p in croc_pts)       # ~43.9 mm from tenon midpoint
    croc_tip_radius = round(math.hypot(R_CROC_MOUNT, max_tangential), 2)
    balustrade_inner_r = round(R_BALUSTRADE - T * 0.5, 2)   # 77.30 mm
    croc_to_balustrade_gap = round(balustrade_inner_r - croc_tip_radius, 2)
    turntable_air_gap = round(Z_TURNTABLE_BOT - Z_TOP_DECK_TOP, 2)
    turntable_to_led_gap = round((R_LED_RING - 2.5) - 66.0, 2)

    # 4. Canopy Ceiling Ring vs Valance inner wall check (compare edge midpoint apothems)
    ceiling_pts = parts["ceiling_ring"][0]["outline"]
    n_c = len(ceiling_pts)
    ceiling_apothem = round(min(
        math.hypot((ceiling_pts[i][0] + ceiling_pts[(i + 1) % n_c][0]) * 0.5,
                   (ceiling_pts[i][1] + ceiling_pts[(i + 1) % n_c][1]) * 0.5)
        for i in range(n_c)
    ), 2)
    ceiling_valance_fit = round(R_PLINTH_INNER - ceiling_apothem, 2)

    # 5. Plinth wall standing-height uniformity across all 8 walls (including Panel 8 cable arch)
    plinth_heights = [round(p["size"][1], 2) for p in parts["plinth_wall"]]
    plinth_height_spread = round(max(plinth_heights) - min(plinth_heights), 3)

    # 6. 'Tickets' Booth internal operator button & LED clearances
    # Booth internal cavity: X width = 54 - 6 = 48.0 mm, Y depth = 44 - 6 = 38.0 mm
    # Window backplate sits 18 mm behind front wall outer face -> 19.5 mm clear rear wiring bay!
    booth_wiring_bay_depth = round(BOOTH_D - 18.0 - T * 1.5, 2)  # 21.50 mm rear compartment for buttons & E-STOP

    checks = {
        "svg_total_parts_parsed": total_parts,
        "svg_unclassified_shapes": len(unclassified),
        "plinth_wall_height_spread_mm": plinth_height_spread,
        "motor_to_pi_vertical_clearance_mm": motor_pi_z_clearance,
        "pcb_gap_pi_to_uln2003_mm": gap_pi_uln,
        "pcb_gap_pi_to_nano_mm": gap_pi_nano,
        "pcb_gap_uln2003_to_nano_mm": gap_uln_nano,
        "pcb_min_wall_margins_mm": wall_margins,
        "turntable_vertical_air_gap_mm": turntable_air_gap,
        "turntable_rim_to_led_lens_gap_mm": turntable_to_led_gap,
        "croc_max_sweep_radius_mm": croc_tip_radius,
        "croc_to_balustrade_radial_gap_mm": croc_to_balustrade_gap,
        "canopy_ceiling_to_valance_clearance_mm": ceiling_valance_fit,
        "tickets_booth_rear_switch_bay_depth_mm": booth_wiring_bay_depth,
    }
    checks["all_clearances_pass"] = (
        total_parts == 82
        and len(unclassified) == 0
        and plinth_height_spread == 0.0
        and motor_pi_z_clearance >= 3.0
        and gap_pi_uln >= 4.0
        and gap_pi_nano >= 4.0
        and gap_uln_nano >= 4.0
        and min(wall_margins.values()) >= 8.0
        and turntable_air_gap >= 0.8
        and croc_to_balustrade_gap >= 10.0
        and ceiling_valance_fit >= 0.0
        and booth_wiring_bay_depth >= 18.0
    )
    return parts, counts, checks


# =============================================================================
# SECTION 4: BLENDER 5.x 3D SCENE, MATERIALS, ELECTRONICS & ANIMATION BUILDER
# =============================================================================

def build_blender_scene(project_root, svg_path, parts):
    """Builds the full 3D MDF assembly, concealed electronics, lighting, and animation in Blender."""

    # -------------------------------------------------------------------------
    # 4A. Clean slate & 1:1 millimetre scene units
    # -------------------------------------------------------------------------
    for ob in list(bpy.data.objects):
        bpy.data.objects.remove(ob, do_unlink=True)
    for block_coll in (
        bpy.data.meshes, bpy.data.curves, bpy.data.materials,
        bpy.data.cameras, bpy.data.lights, bpy.data.actions,
    ):
        for item in list(block_coll):
            if item.users == 0:
                block_coll.remove(item)

    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 0.001   # 1 Blender unit = 1.00 mm
    scene.unit_settings.length_unit = "MILLIMETERS"
    bpy.context.preferences.edit.keyframe_new_interpolation_type = "BEZIER"

    # -------------------------------------------------------------------------
    # 4B. Procedural materials (Noise -> Bump grain, capped LED glow <= 2.6)
    # -------------------------------------------------------------------------
    def srgb_to_linear(hex_int):
        out = []
        for shift in (16, 8, 0):
            c = ((hex_int >> shift) & 255) / 255.0
            out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
        return (out[0], out[1], out[2], 1.0)

    def make_material(name, hex_int, rough=0.68, metal=0.0, glow=0.0,
                      noise_scale=180.0, bump_dist=0.14):
        """Creates a Principled BSDF material with subtle procedural Noise+Bump surface grain."""
        mat = bpy.data.materials.new(name)
        mat.use_nodes = True
        nt = mat.node_tree
        bsdf = nt.nodes.get("Principled BSDF")
        bsdf.inputs["Base Color"].default_value = srgb_to_linear(hex_int)
        bsdf.inputs["Roughness"].default_value = rough
        bsdf.inputs["Metallic"].default_value = metal

        # Keep Emission Strength <= 2.6 so AgX highlights stay colourful and never clip white.
        if glow > 0.0:
            if "Emission Color" in bsdf.inputs:
                bsdf.inputs["Emission Color"].default_value = srgb_to_linear(hex_int)
                bsdf.inputs["Emission Strength"].default_value = min(glow, 2.6)

        if bump_dist > 0.0 and glow == 0.0:
            tex_coord = nt.nodes.new("ShaderNodeTexCoord")
            noise = nt.nodes.new("ShaderNodeTexNoise")
            noise.inputs["Scale"].default_value = noise_scale
            noise.inputs["Detail"].default_value = 5.0
            noise.inputs["Roughness"].default_value = 0.65

            bump = nt.nodes.new("ShaderNodeBump")
            bump.inputs["Strength"].default_value = 0.22
            bump.inputs["Distance"].default_value = bump_dist

            nt.links.new(tex_coord.outputs["Object"], noise.inputs["Vector"])
            nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
            nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

        mat.diffuse_color = srgb_to_linear(hex_int)
        return mat

    # Palette inspired by the painted Gothic-Victorian NT Carousel & raw 3 mm MDF contrast
    M = {
        "mdf_raw":      make_material("MDF Raw Face", 0xD8BC90, rough=0.78, noise_scale=240.0, bump_dist=0.12),
        "mdf_cream":    make_material("MDF Warm Parchment", 0xE5CFA8, rough=0.72, noise_scale=210.0, bump_dist=0.10),
        "mdf_burn":     make_material("MDF Laser Char Edge", 0x3D2414, rough=0.90, noise_scale=320.0, bump_dist=0.16),
        "engrave":      make_material("Laser Woodcut Engraving", 0x2A170B, rough=0.94, noise_scale=300.0, bump_dist=0.08),
        "teal_paint":   make_material("Weathered Fairground Teal", 0x3D767E, rough=0.62, noise_scale=140.0, bump_dist=0.15),
        "croc_verdigris": make_material("Saltwater Crocodile Verdigris", 0x3B6E63, rough=0.56, noise_scale=190.0, bump_dist=0.16),
        "crimson_paint": make_material("Circus Signboard Crimson", 0x9E3A33, rough=0.60, noise_scale=150.0, bump_dist=0.12),
        "brass_trim":   make_material("Aged Victorian Brass", 0xB8924A, rough=0.36, metal=0.82, noise_scale=220.0, bump_dist=0.08),
        "plinth_slate": make_material("Display Baseboard Slate", 0x4A5358, rough=0.80, noise_scale=95.0, bump_dist=0.18),
        "pcb_green":    make_material("Raspberry Pi PCB Green", 0x1B6F3A, rough=0.42, bump_dist=0.04),
        "pcb_blue":     make_material("Driver & Nano PCB Blue", 0x194A8D, rough=0.42, bump_dist=0.04),
        "chip_black":   make_material("IC Package Black", 0x151719, rough=0.35, bump_dist=0.03),
        "metal_silver": make_material("Steel & Tin Shielding", 0xC8CDD2, rough=0.26, metal=0.95, bump_dist=0.03),
        "brass_metal":  make_material("Brass Standoff & Pins", 0xD4A234, rough=0.28, metal=0.92, bump_dist=0.02),
        "wire_teal":    make_material("Insulated Wire Teal", 0x228B8D, rough=0.50, bump_dist=0.0),
        "wire_red":     make_material("Insulated Wire Red", 0xC42B22, rough=0.50, bump_dist=0.0),
        "wire_black":   make_material("Insulated Wire Black", 0x17181A, rough=0.55, bump_dist=0.0),
        "wire_amber":   make_material("Insulated Wire Amber", 0xDF9B1B, rough=0.50, bump_dist=0.0),
        "led_emerald":  make_material("Fairground Emerald LED", 0x3AF2B2, rough=0.22, glow=2.4, bump_dist=0.0),
        "led_amber":    make_material("Warm Fairground Gold LED", 0xFFD27D, rough=0.22, glow=2.4, bump_dist=0.0),
        "estop_red":    make_material("E-Stop Mushroom Cap", 0xD1261F, rough=0.38, bump_dist=0.05),
    }

    # -------------------------------------------------------------------------
    # 4C. Geometry helpers (2D SVG curve fill -> 3D extruded MDF mesh + bevel)
    # -------------------------------------------------------------------------
    def link_obj(ob, parent=None):
        scene.collection.objects.link(ob)
        if parent is not None:
            ob.parent = parent
        return ob

    def make_empty(name, loc=(0.0, 0.0, 0.0), parent=None):
        ob = bpy.data.objects.new(name, None)
        ob.empty_display_size = 12.0
        ob.location = loc
        return link_obj(ob, parent)

    def rings_to_mesh(name, rings, thickness):
        """Uses Blender's 2D cyclic curve fill so outer boundaries and inner holes extrude cleanly."""
        cu = bpy.data.curves.new(name, "CURVE")
        cu.dimensions = "2D"
        cu.fill_mode = "BOTH"
        cu.extrude = thickness * 0.5
        for ring in rings:
            if len(ring) < 3:
                continue
            sp_curve = cu.splines.new("POLY")
            sp_curve.points.add(len(ring) - 1)
            for pt_obj, (x, y) in zip(sp_curve.points, ring):
                pt_obj.co = (x, y, 0.0, 1.0)
            sp_curve.use_cyclic_u = True
        tmp = bpy.data.objects.new(name + "_tmp", cu)
        scene.collection.objects.link(tmp)
        deps = bpy.context.evaluated_depsgraph_get()
        me = bpy.data.meshes.new_from_object(tmp.evaluated_get(deps))
        me.name = name
        bpy.data.objects.remove(tmp)
        bpy.data.curves.remove(cu)
        return me

    def add_micro_bevel(ob, width=0.18):
        """Adds a 0.18 mm 2-segment bevel so MDF edges catch realistic rim highlights."""
        bev = ob.modifiers.new(name="EdgeBevel", type="BEVEL")
        bev.width = width
        bev.segments = 2
        bev.limit_method = "ANGLE"
        bev.angle_limit = math.radians(35.0)
        bev.clamp_overlap = True

    def place_cut_part(name, part, origin, across, down, out, parent,
                       face_mat="mdf_raw", add_bevel=True, include_engrave=True):
        """Extrudes one SVG part to 3.00 mm MDF and transforms it into its 3D assembly pose.
        The engraved front face sits at local z = 0, and the back face sits at local z = -T."""
        ax = Vector(across).normalized()
        dy = Vector(down).normalized()
        oz = Vector(out).normalized()
        place = Matrix((
            (ax.x, dy.x, oz.x, origin[0]),
            (ax.y, dy.y, oz.y, origin[1]),
            (ax.z, dy.z, oz.z, origin[2]),
            (0.0,  0.0,  0.0,  1.0),
        ))

        me = rings_to_mesh(name, [part["outline"]] + part["holes"], T)
        for v in me.vertices:
            v.co.z -= T * 0.5
        me.materials.append(M[face_mat])
        me.materials.append(M["mdf_burn"])
        for poly in me.polygons:
            if abs(poly.normal.z) < 0.5:
                poly.material_index = 1

        body = link_obj(bpy.data.objects.new(name, me), parent)
        body.matrix_basis = place
        if add_bevel:
            add_micro_bevel(body, width=0.16)

        if include_engrave and part["engrave"]:
            em = rings_to_mesh(name + "_Engraving", part["engrave"], 0.02)
            for v in em.vertices:
                v.co.z += ENG_LIFT
            em.materials.append(M["engrave"])
            eng_ob = link_obj(bpy.data.objects.new(name + "_Engraving", em), parent)
            eng_ob.matrix_basis = place

        return body

    def make_box(name, centre, size, mat_key, parent=None, bevel_w=0.15):
        bm = bmesh.new()
        verts = bmesh.ops.create_cube(bm, size=1.0)["verts"]
        bmesh.ops.transform(
            bm,
            matrix=Matrix.Translation(centre) @ Matrix.Diagonal((size[0], size[1], size[2], 1.0)),
            verts=verts,
        )
        me = bpy.data.meshes.new(name)
        bm.to_mesh(me)
        bm.free()
        ob = link_obj(bpy.data.objects.new(name, me), parent)
        ob.data.materials.append(M[mat_key])
        if bevel_w > 0.0:
            add_micro_bevel(ob, width=bevel_w)
        return ob

    def make_cyl(name, centre, radius, depth, axis, mat_key, parent=None, segs=32):
        bm = bmesh.new()
        verts = bmesh.ops.create_cone(
            bm, cap_ends=True, segments=segs, radius1=radius, radius2=radius, depth=depth
        )["verts"]
        rot = Matrix.Identity(4)
        if axis == "X":
            rot = Matrix.Rotation(math.radians(90.0), 4, "Y")
        elif axis == "Y":
            rot = Matrix.Rotation(math.radians(90.0), 4, "X")
        bmesh.ops.transform(bm, matrix=Matrix.Translation(centre) @ rot, verts=verts)
        me = bpy.data.meshes.new(name)
        bm.to_mesh(me)
        bm.free()
        for poly in me.polygons:
            poly.use_smooth = (len(poly.vertices) == 4)
        ob = link_obj(bpy.data.objects.new(name, me), parent)
        ob.data.materials.append(M[mat_key])
        return ob

    def make_wire(name, pts, radius, mat_key, parent=None):
        cu = bpy.data.curves.new(name, "CURVE")
        cu.dimensions = "3D"
        cu.bevel_depth = radius
        cu.bevel_resolution = 3
        cu.use_fill_caps = True
        spline = cu.splines.new("BEZIER")
        spline.bezier_points.add(len(pts) - 1)
        for bp, p in zip(spline.bezier_points, pts):
            bp.co = p
            bp.handle_left_type = "AUTO"
            bp.handle_right_type = "AUTO"
        ob = link_obj(bpy.data.objects.new(name, cu), parent)
        ob.data.materials.append(M[mat_key])
        return ob

    # -------------------------------------------------------------------------
    # 4D. Scene hierarchy handles (supports spinning + exploded cutaway check)
    # -------------------------------------------------------------------------
    root_rig = make_empty("Waterfront_Carousel_Scene")
    plinth_static = make_empty("Plinth_Stationary", parent=root_rig)
    plinth_cutaway_front = make_empty("Plinth_Front_Cutaway_Walls", parent=root_rig)
    upper_lift_rig = make_empty("Upper_Deck_Cutaway_Lift", parent=root_rig)
    turntable_spin = make_empty("Turntable_Rotating_Assembly", parent=upper_lift_rig)
    electronics_rig = make_empty("Concealed_Electronics_Suite", parent=root_rig)
    booth_rig = make_empty("Tickets_Booth_Assembly", loc=(BOOTH_CX, BOOTH_CY, 0.0), parent=root_rig)

    # Oval display baseboard cradling both the Carousel and the 'Tickets' Booth
    bm_oval = bmesh.new()
    oval_verts = bmesh.ops.create_cone(
        bm_oval, cap_ends=True, segments=72, radius1=1.0, radius2=1.0, depth=6.0
    )["verts"]
    bmesh.ops.transform(
        bm_oval,
        matrix=Matrix.Translation((32.0, -4.0, -3.0)) @ Matrix.Diagonal((150.0, 106.0, 1.0, 1.0)),
        verts=oval_verts,
    )
    me_oval = bpy.data.meshes.new("Oval_Display_Plinth")
    bm_oval.to_mesh(me_oval)
    bm_oval.free()
    for poly in me_oval.polygons:
        poly.use_smooth = (len(poly.vertices) == 4)
    ob_oval = link_obj(bpy.data.objects.new("Oval_Display_Plinth", me_oval), root_rig)
    ob_oval.data.materials.append(M["plinth_slate"])
    add_micro_bevel(ob_oval, width=0.6)

    # Studio cyclorama floor plane beneath the oval plinth so contact shadows ground the model
    make_box("Studio_Tabletop", (32.0, 20.0, -7.0), (1400.0, 1100.0, 2.0), "mdf_cream", bevel_w=0.0)

    # -------------------------------------------------------------------------
    # 4E. Glue-up of Stationary Plinth, Balustrade & Self-Centring Motor Deck
    # -------------------------------------------------------------------------
    # 1. Base Disc (168 mm): SVG -Y (grommet at bcy - 62) maps to Rear +Y (+62 mm)
    place_cut_part(
        "Plinth_Base_Disc", parts["base_disc"][0],
        origin=(0.0, 0.0, Z_BASE_TOP),
        across=(1.0, 0.0, 0.0), down=(0.0, -1.0, 0.0), out=(0.0, 0.0, 1.0),
        parent=plinth_static, face_mat="mdf_cream",
    )

    # 2. 8x Baroque Clam-Shell Plinth Skirt Walls around the octagon:
    #    Wall index 7 (cable arch) is placed at Rear (+Y, ang = +90 deg).
    #    Front-facing walls (near -Y, ang = -90 deg and -45 deg) attach to `plinth_cutaway_front`
    #    so they slide forward cleanly during the cutaway electronics inspection!
    wall_angles_deg = [-90.0, -45.0, 0.0, 45.0, 135.0, 180.0, -135.0, 90.0]
    for idx, ang_deg in enumerate(wall_angles_deg):
        ar = math.radians(ang_deg)
        nx, ny = math.cos(ar), math.sin(ar)        # Outward face normal
        tx, ty = -math.sin(ar), math.cos(ar)       # Rightward tangent when looking from outside
        # Local (0, 0) of plinth_wall is top-left (left = -tx * 31 mm, top tenon tip = Z_TOP_DECK_TOP)
        wx0 = R_PLINTH_OUTER * nx - (PLINTH_WALL_W * 0.5) * tx
        wy0 = R_PLINTH_OUTER * ny - (PLINTH_WALL_W * 0.5) * ty
        target_parent = plinth_cutaway_front if idx in (0, 1) else plinth_static
        place_cut_part(
            f"Plinth_Skirt_Wall_{idx + 1}", parts["plinth_wall"][idx],
            origin=(wx0, wy0, Z_TOP_DECK_TOP),
            across=(tx, ty, 0.0), down=(0.0, 0.0, -1.0), out=(nx, ny, 0.0),
            parent=target_parent, face_mat="teal_paint",
        )

    # 3. Stationary Plinth Top Deck (166 mm octagon): rotated -90 deg so the open passenger
    #    boarding gap (k = 0 in SVG) faces straight towards Front (-Y)!
    place_cut_part(
        "Stationary_Plinth_Top_Deck", parts["top_deck"][0],
        origin=(0.0, 0.0, Z_TOP_DECK_TOP),
        across=(0.0, -1.0, 0.0), down=(1.0, 0.0, 0.0), out=(0.0, 0.0, 1.0),
        parent=upper_lift_rig, face_mat="mdf_cream",
    )

    # 4. Internal Stepper Motor Deck (143.2 mm octagon): glued flush underneath Top Deck
    #    Note: SVG (mcx, mcy + 8.0) motor-can centre maps to (X = 0, Y = -8.0) or with
    #    across=(1,0,0), down=(0,1,0), out=(0,0,-1) -> back face at Z_MOTOR_DECK_TOP, engraved/score
    #    face facing down at Z_MOTOR_DECK_BOT, motor can at (0.0, +8.0) towards rear!
    place_cut_part(
        "Internal_Stepper_Motor_Deck", parts["motor_deck"][0],
        origin=(0.0, 0.0, Z_MOTOR_DECK_BOT),
        across=(-1.0, 0.0, 0.0), down=(0.0, 1.0, 0.0), out=(0.0, 0.0, -1.0),
        parent=upper_lift_rig, face_mat="mdf_raw",
    )

    # 5. 7x Victorian Gothic Picket Balustrade Segments around Stationary Top Deck
    #    k = 0 (-90 deg Front) is the open passenger boarding entrance; k = 1..7 hold segments.
    for b_idx in range(7):
        ang_deg = -90.0 + (b_idx + 1) * 45.0
        ar = math.radians(ang_deg)
        nx, ny = math.cos(ar), math.sin(ar)
        tx, ty = -math.sin(ar), math.cos(ar)
        place_cut_part(
            f"Victorian_Balustrade_{b_idx + 1}", parts["balustrade"][b_idx],
            origin=((R_BALUSTRADE + T * 0.5) * nx, (R_BALUSTRADE + T * 0.5) * ny, Z_TOP_DECK_TOP),
            across=(tx, ty, 0.0), down=(0.0, 0.0, -1.0), out=(nx, ny, 0.0),
            parent=upper_lift_rig, face_mat="teal_paint",
        )

    # -------------------------------------------------------------------------
    # 4F. Glue-up of Rotating Carousel Assembly (Turntable, Crocs, Column, Canopy)
    # -------------------------------------------------------------------------
    # Shaft Collars #1 (under Turntable) & #2 (inside column base)
    place_cut_part(
        "Shaft_Collar_Lower", parts["shaft_collar"][0],
        origin=(0.0, 0.0, Z_COLLAR1_TOP),
        across=(1.0, 0.0, 0.0), down=(0.0, 1.0, 0.0), out=(0.0, 0.0, 1.0),
        parent=turntable_spin, face_mat="mdf_burn", add_bevel=False, include_engrave=False,
    )
    place_cut_part(
        "Rotating_Turntable_132mm", parts["turntable"][0],
        origin=(0.0, 0.0, Z_TURNTABLE_TOP),
        across=(1.0, 0.0, 0.0), down=(0.0, 1.0, 0.0), out=(0.0, 0.0, 1.0),
        parent=turntable_spin, face_mat="mdf_cream",
    )
    place_cut_part(
        "Shaft_Collar_Upper", parts["shaft_collar"][1],
        origin=(0.0, 0.0, Z_TURNTABLE_TOP + T),
        across=(1.0, 0.0, 0.0), down=(0.0, 1.0, 0.0), out=(0.0, 0.0, 1.0),
        parent=turntable_spin, face_mat="mdf_raw", add_bevel=False, include_engrave=False,
    )

    # 8x Two-Tier Waisted Gothic-Baroque Centre Column Panels
    for c_idx in range(8):
        ar = math.radians(c_idx * 45.0)
        nx, ny = math.cos(ar), math.sin(ar)
        tx, ty = -math.sin(ar), math.cos(ar)
        col_w = 22.4
        place_cut_part(
            f"Centre_Column_Panel_{c_idx + 1}", parts["column_panel"][c_idx],
            origin=(R_COLUMN_OUTER * nx - col_w * 0.5 * tx, R_COLUMN_OUTER * ny - col_w * 0.5 * ty, Z_CEILING_TOP),
            across=(tx, ty, 0.0), down=(0.0, 0.0, -1.0), out=(nx, ny, 0.0),
            parent=turntable_spin, face_mat="teal_paint",
        )

    # 4x Advent-Calendar-Grade 2D Saltwater Crocodiles (mounted tangentially at r = 44.5 mm)
    for k in range(4):
        ar = math.radians(k * 90.0)
        nx, ny = math.cos(ar), math.sin(ar)
        tx, ty = -math.sin(ar), math.cos(ar)   # Snout faces anticlockwise around carousel
        place_cut_part(
            f"Saltwater_Crocodile_{k + 1}", parts["crocodile"][k],
            origin=((R_CROC_MOUNT + T * 0.5) * nx, (R_CROC_MOUNT + T * 0.5) * ny, Z_TURNTABLE_TOP),
            across=(tx, ty, 0.0), down=(0.0, 0.0, -1.0), out=(nx, ny, 0.0),
            parent=turntable_spin, face_mat="croc_verdigris",
        )

    # 4x Entwined Jungle-Vine Riding Poles + 4x Fluted Victorian Outer Poles (alternating at r = 59 mm)
    for k in range(8):
        ar = math.radians(22.5 + k * 45.0)
        nx, ny = math.cos(ar), math.sin(ar)
        tx, ty = -math.sin(ar), math.cos(ar)
        px = R_POLE_RING * nx + (T * 0.5) * tx
        py = R_POLE_RING * ny + (T * 0.5) * ty
        if k % 2 == 0:
            # Vine pole is drawn horizontally in SVG (x = 0..90 -> top-to-bottom along -Z)
            place_cut_part(
                f"Entwined_Vine_Pole_{k // 2 + 1}", parts["vine_pole"][k // 2],
                origin=(px, py, Z_CEILING_TOP),
                across=(0.0, 0.0, -1.0), down=(nx, ny, 0.0), out=(tx, ty, 0.0),
                parent=turntable_spin, face_mat="brass_trim",
            )
        else:
            place_cut_part(
                f"Fluted_Outer_Pole_{k // 2 + 1}", parts["fluted_pole"][k // 2],
                origin=(px, py, Z_CEILING_TOP),
                across=(nx, ny, 0.0), down=(0.0, 0.0, -1.0), out=(tx, ty, 0.0),
                parent=turntable_spin, face_mat="brass_trim",
            )

    # Octagonal Canopy Ceiling Ring (143.6 mm flat-to-flat) + 8x Alternating Canopy Valances
    place_cut_part(
        "Canopy_Ceiling_Ring", parts["ceiling_ring"][0],
        origin=(0.0, 0.0, Z_CEILING_TOP),
        across=(1.0, 0.0, 0.0), down=(0.0, 1.0, 0.0), out=(0.0, 0.0, 1.0),
        parent=turntable_spin, face_mat="mdf_cream",
    )
    for v_idx in range(8):
        ar = math.radians(v_idx * 45.0)
        nx, ny = math.cos(ar), math.sin(ar)
        tx, ty = -math.sin(ar), math.cos(ar)
        vx0 = (R_PLINTH_OUTER + 0.04) * nx - (PLINTH_WALL_W * 0.5) * tx
        vy0 = (R_PLINTH_OUTER + 0.04) * ny - (PLINTH_WALL_W * 0.5) * ty
        place_cut_part(
            f"Canopy_Valance_{v_idx + 1}", parts["valance"][v_idx],
            origin=(vx0, vy0, Z_CEILING_TOP + 9.5),
            across=(tx, ty, 0.0), down=(0.0, 0.0, -1.0), out=(nx, ny, 0.0),
            parent=turntable_spin, face_mat="teal_paint",
        )

    # 8x Pitched Canopy Roof Rafters + Notched Roof Hub + 8x Roof Wedges + Cupola Finial
    for r_idx in range(8):
        ar = math.radians(r_idx * 45.0)
        nx, ny = math.cos(ar), math.sin(ar)
        tx, ty = -math.sin(ar), math.cos(ar)
        place_cut_part(
            f"Canopy_Roof_Rafter_{r_idx + 1}", parts["rafter"][r_idx],
            origin=(64.0 * nx + (T * 0.5) * tx, 64.0 * ny + (T * 0.5) * ty, Z_CEILING_TOP),
            across=(-nx, -ny, 0.0), down=(0.0, 0.0, -1.0), out=(tx, ty, 0.0),
            parent=turntable_spin, face_mat="mdf_raw",
        )

    Z_ROOF_HUB = Z_CEILING_TOP + 19.5
    place_cut_part(
        "Canopy_Roof_Hub", parts["roof_hub"][0],
        origin=(0.0, 0.0, Z_ROOF_HUB),
        across=(1.0, 0.0, 0.0), down=(0.0, 1.0, 0.0), out=(0.0, 0.0, 1.0),
        parent=turntable_spin, face_mat="mdf_burn",
    )

    # 8x Trapezoidal Engraved Canopy Roof Wedges resting on the 8 pitched facets
    r_eave, z_eave = 70.8, Z_CEILING_TOP + 2.2
    pitch_rad = math.atan2(20.6, 51.0)  # ~22 deg roof slope matching rafter top edge
    cp_w, sp_w = math.cos(pitch_rad), math.sin(pitch_rad)
    for w_idx in range(8):
        ar = math.radians(22.5 + w_idx * 45.0)
        nx, ny = math.cos(ar), math.sin(ar)
        tx, ty = -math.sin(ar), math.cos(ar)
        # Wedge local (0, 0) is bottom eave midpoint; local -Y runs up the roof slope (`up_slope`)
        down_slope = (nx * cp_w, ny * cp_w, -sp_w)
        out_norm = (nx * sp_w, ny * sp_w, cp_w)
        fmat = "teal_paint" if (w_idx % 2 == 0) else "mdf_cream"
        place_cut_part(
            f"Canopy_Roof_Wedge_{w_idx + 1}", parts["canopy_wedge"][w_idx],
            origin=(r_eave * nx, r_eave * ny, z_eave),
            across=(tx, ty, 0.0), down=down_slope, out=out_norm,
            parent=turntable_spin, face_mat=fmat,
        )

    place_cut_part(
        "Cupola_Step_Disc", parts["cupola_disc"][0],
        origin=(0.0, 0.0, Z_ROOF_HUB + 4.5),
        across=(1.0, 0.0, 0.0), down=(0.0, 1.0, 0.0), out=(0.0, 0.0, 1.0),
        parent=turntable_spin, face_mat="brass_trim",
    )
    place_cut_part(
        "Cupola_Finial_Cap", parts["cupola_finial"][0],
        origin=(0.0, T * 0.5, Z_ROOF_HUB + 4.5),
        across=(1.0, 0.0, 0.0), down=(0.0, 0.0, -1.0), out=(0.0, 1.0, 0.0),
        parent=turntable_spin, face_mat="brass_trim",
    )

    # -------------------------------------------------------------------------
    # 4G. Glue-up of Complete Finger-Jointed 'Tickets' Booth (54 x 44 x 88 mm)
    # -------------------------------------------------------------------------
    # Booth local coordinates: X in [-27..+27], Front Y = -22, Rear Y = +22, Z = 0..87.5
    hw_b, hd_b = BOOTH_W * 0.5, BOOTH_D * 0.5
    place_cut_part(
        "Booth_Floor", parts["booth_floor"][0],
        origin=(-24.0, -19.0, T),
        across=(1.0, 0.0, 0.0), down=(0.0, 1.0, 0.0), out=(0.0, 0.0, 1.0),
        parent=booth_rig, face_mat="mdf_raw",
    )
    place_cut_part(
        "Booth_Front_Facade", parts["booth_front"][0],
        origin=(-hw_b, -hd_b, 87.5),
        across=(1.0, 0.0, 0.0), down=(0.0, 0.0, -1.0), out=(0.0, -1.0, 0.0),
        parent=booth_rig, face_mat="teal_paint",
    )
    place_cut_part(
        "Booth_Rear_Operator_Wall", parts["booth_rear"][0],
        origin=(hw_b, hd_b, BOOTH_SIDE_H),
        across=(-1.0, 0.0, 0.0), down=(0.0, 0.0, -1.0), out=(0.0, 1.0, 0.0),
        parent=booth_rig, face_mat="teal_paint",
    )
    place_cut_part(
        "Booth_Side_Left", parts["booth_side"][0],
        origin=(-hw_b, hd_b, BOOTH_SIDE_H),
        across=(0.0, -1.0, 0.0), down=(0.0, 0.0, -1.0), out=(-1.0, 0.0, 0.0),
        parent=booth_rig, face_mat="teal_paint",
    )
    place_cut_part(
        "Booth_Side_Right", parts["booth_side"][1],
        origin=(hw_b, -hd_b, BOOTH_SIDE_H),
        across=(0.0, 1.0, 0.0), down=(0.0, 0.0, -1.0), out=(1.0, 0.0, 0.0),
        parent=booth_rig, face_mat="teal_paint",
    )
    place_cut_part(
        "Booth_NT_Window_Backplate", parts["booth_backplate"][0],
        origin=(-hw_b, -hd_b + 18.0, 62.0),
        across=(1.0, 0.0, 0.0), down=(0.0, 0.0, -1.0), out=(0.0, -1.0, 0.0),
        parent=booth_rig, face_mat="mdf_cream",
    )
    place_cut_part(
        "Booth_LED_Ceiling", parts["booth_ceiling"][0],
        origin=(-23.8, -18.8, 65.5),
        across=(1.0, 0.0, 0.0), down=(0.0, 1.0, 0.0), out=(0.0, 0.0, 1.0),
        parent=booth_rig, face_mat="mdf_raw",
    )
    # Pitched 7-ribbed scalloped circus awning over the ticket window
    aw_pitch = math.radians(38.0)
    place_cut_part(
        "Booth_Scalloped_Awning", parts["booth_awning"][0],
        origin=(-28.0, -hd_b + 1.5, 66.2),
        across=(1.0, 0.0, 0.0),
        down=(0.0, -math.cos(aw_pitch), -math.sin(aw_pitch)),
        out=(0.0, -math.sin(aw_pitch), math.cos(aw_pitch)),
        parent=booth_rig, face_mat="crimson_paint",
    )
    place_cut_part(
        "Booth_Counter_Ledge", parts["booth_ledge"][0],
        origin=(-23.0, -hd_b + 1.5, 35.0),
        across=(1.0, 0.0, 0.0), down=(0.0, -1.0, 0.0), out=(0.0, 0.0, 1.0),
        parent=booth_rig, face_mat="brass_trim",
    )
    for bk in range(2):
        bx_br = -18.0 if bk == 0 else 18.0
        place_cut_part(
            f"Booth_Ledge_Bracket_{bk + 1}", parts["booth_bracket"][bk],
            origin=(bx_br, -hd_b, 32.0),
            across=(0.0, -1.0, 0.0), down=(0.0, 0.0, -1.0), out=(1.0, 0.0, 0.0),
            parent=booth_rig, face_mat="brass_trim",
        )

    # -------------------------------------------------------------------------
    # 4H. 1:1 Concealed Electronics Suite (Plinth + Deck Rim + 'Tickets' Booth)
    # -------------------------------------------------------------------------
    # 1. Raspberry Pi 4B / Pi 5 (85.0 x 56.0 x 1.6 mm) at (0.0, +18.0) on 3.5 mm M2.5 standoffs
    pi_cx, pi_cy = 0.0, 18.0
    z_pcb_bot = Z_BASE_TOP + 3.5            # 6.50 mm
    z_pcb_top = z_pcb_bot + 1.6             # 8.10 mm
    for hx in (-39.0, 19.0):
        for hy in (pi_cy - 24.5, pi_cy + 24.5):
            make_cyl("Pi_M25_Standoff", (hx, hy, Z_BASE_TOP + 1.75), 2.2, 3.5, "Z", "brass_metal", electronics_rig, 6)
    make_box("Raspberry_Pi_PCB_85x56", (pi_cx, pi_cy, z_pcb_bot + 0.8), (85.0, 56.0, 1.6), "pcb_green", electronics_rig)
    make_box("Pi_Broadcom_SoC_Heatsink", (-12.0, pi_cy + 2.0, z_pcb_top + 2.5), (15.0, 15.0, 5.0), "metal_silver", electronics_rig)
    make_box("Pi_GPIO_40Pin_Header", (-10.0, pi_cy + 24.5, z_pcb_top + 4.2), (51.0, 5.0, 8.5), "chip_black", electronics_rig)
    # Tallest ports on Raspberry Pi (USB-A x2 + RJ45 Ethernet = 16.0 mm above PCB -> Z = 24.10 mm)
    make_box("Pi_USB3_Dual_Stack", (34.5, pi_cy - 9.0, z_pcb_top + 7.8), (17.0, 13.5, 15.6), "metal_silver", electronics_rig)
    make_box("Pi_USB2_Dual_Stack", (34.5, pi_cy + 9.0, z_pcb_top + 7.8), (17.0, 13.5, 15.6), "metal_silver", electronics_rig)
    make_box("Pi_RJ45_Ethernet", (33.5, pi_cy - 21.0, z_pcb_top + 8.0), (19.0, 16.0, 16.0), "metal_silver", electronics_rig)
    make_box("Pi_USBC_Power_Socket", (-31.5, pi_cy + 25.0, z_pcb_top + 1.6), (9.0, 7.5, 3.2), "metal_silver", electronics_rig)

    # 2. ULN2003 Stepper Driver Board (35.0 x 31.0 x 1.6 mm) at (-24.0, -31.0)
    uln_cx, uln_cy = -24.0, -31.0
    for dx in (-15.5, 15.5):
        for dy in (-13.75, 13.75):
            make_cyl("ULN_M25_Standoff", (uln_cx + dx, uln_cy + dy, Z_BASE_TOP + 1.75), 2.0, 3.5, "Z", "brass_metal", electronics_rig, 6)
    make_box("ULN2003_Driver_PCB_35x31", (uln_cx, uln_cy, z_pcb_bot + 0.8), (35.0, 31.0, 1.6), "pcb_blue", electronics_rig)
    make_box("ULN2003_DIP16_IC", (uln_cx, uln_cy, z_pcb_top + 2.0), (19.5, 7.0, 4.0), "chip_black", electronics_rig)
    make_box("ULN2003_XH5P_Motor_Socket", (uln_cx + 11.0, uln_cy + 10.0, z_pcb_top + 3.5), (13.0, 5.8, 7.0), "mdf_cream", electronics_rig)
    for k_led in range(4):
        make_cyl(f"ULN_Phase_LED_{k_led+1}", (uln_cx - 10.0 + k_led * 4.5, uln_cy - 10.5, z_pcb_top + 1.5),
                 1.2, 3.0, "Z", "led_emerald", electronics_rig, 16)

    # 3. Arduino Nano v3 on Screw-Terminal Carrier (43.2 x 18.0 x 1.6 mm) at (+23.0, -31.0)
    nano_cx, nano_cy = 23.0, -31.0
    for dx in (-19.0, 19.0):
        for dy in (-7.5, 7.5):
            make_cyl("Nano_M25_Standoff", (nano_cx + dx, nano_cy + dy, Z_BASE_TOP + 1.75), 2.0, 3.5, "Z", "brass_metal", electronics_rig, 6)
    make_box("Arduino_Nano_v3_PCB_43x18", (nano_cx, nano_cy, z_pcb_bot + 0.8), (43.2, 18.0, 1.6), "pcb_blue", electronics_rig)
    make_box("ATmega328P_MCU", (nano_cx - 2.0, nano_cy, z_pcb_top + 1.0), (7.5, 7.5, 2.0), "chip_black", electronics_rig)
    make_box("Nano_USBC_Socket", (nano_cx + 17.5, nano_cy, z_pcb_top + 1.8), (7.5, 9.0, 3.4), "metal_silver", electronics_rig)

    # 4. 28BYJ-48 Geared Stepper Motor bolted underneath Internal Stepper Motor Deck (upper_lift_rig)
    #    Can centre is at (0.0, +8.0), shaft is at (0.0, 0.0) rising to Z = 58.40 mm!
    stepper_grp = make_empty("Stepper_28BYJ48", parent=upper_lift_rig)
    make_cyl("Stepper_Can_28mm", (0.0, 8.0, Z_MOTOR_EARS - 0.8 - 9.5), MOTOR_CAN_R, 19.0, "Z", "metal_silver", stepper_grp, 40)
    make_box("Stepper_Mounting_Tab_Span", (0.0, 8.0, Z_MOTOR_EARS - 0.4), (42.0, 7.0, 0.8), "metal_silver", stepper_grp, bevel_w=0.05)
    for sx_m3 in (-17.5, 17.5):
        make_cyl("Stepper_M3_Bolt", (sx_m3, 8.0, Z_MOTOR_EARS + 2.2), 1.6, 8.0, "Z", "brass_metal", stepper_grp, 12)
    make_box("Stepper_Wire_Chute_Blue", (0.0, 21.5, Z_MOTOR_EARS - 7.5), (14.6, 7.0, 12.0), "pcb_blue", stepper_grp)
    make_cyl("Stepper_Boss_9mm", (0.0, 0.0, Z_MOTOR_EARS + 0.75), 4.5, 1.5, "Z", "metal_silver", stepper_grp, 24)
    make_cyl("Stepper_Keyed_Shaft_5mm", (0.0, 0.0, Z_MOTOR_EARS + 5.0), 2.45, 10.0, "Z", "brass_metal", stepper_grp, 24)

    # 5. 8x Stationary Deck Rim 5 mm LEDs + axial 330 ohm resistors
    for k in range(8):
        ar = math.radians(-67.5 + k * 45.0)
        lx, ly = R_LED_RING * math.cos(ar), R_LED_RING * math.sin(ar)
        led_mat = "led_emerald" if (k % 2 == 0) else "led_amber"
        make_cyl(f"Deck_Rim_LED_{k+1}", (lx, ly, Z_TOP_DECK_TOP + 1.4), 2.45, 5.2, "Z", led_mat, upper_lift_rig, 20)
        make_cyl(f"Deck_LED_Flange_{k+1}", (lx, ly, Z_TOP_DECK_BOT - 0.5), 2.85, 1.0, "Z", led_mat, upper_lift_rig, 20)
        make_cyl(f"Resistor_330R_{k+1}", (lx * 0.88, ly * 0.88, Z_MOTOR_DECK_BOT - 2.2), 1.1, 6.2, "X", "mdf_raw", upper_lift_rig, 12)

    # 6. 'Tickets' Booth Interior Window LED + 3 Rear Tactile Pushbuttons + 12 mm Red E-STOP
    make_cyl("Booth_Window_5mm_LED", (0.0, -8.8, 63.2), 2.45, 5.5, "Z", "led_amber", booth_rig, 20)
    for b_i, b_name in enumerate(("RUN", "FAST", "SLOW")):
        bx_sw = 13.5 - b_i * 13.5
        make_cyl(f"Booth_Button_{b_name}", (bx_sw, hd_b + 1.8, BOOTH_SIDE_H - 26.0), 3.1, 5.0, "Y", "teal_paint", booth_rig, 20)
    make_cyl("Booth_EStop_Bezel", (0.0, hd_b + 1.2, BOOTH_SIDE_H - 48.0), 6.8, 2.5, "Y", "wire_amber", booth_rig, 24)
    make_cyl("Booth_EStop_Mushroom", (0.0, hd_b + 4.2, BOOTH_SIDE_H - 48.0), 8.5, 5.0, "Y", "estop_red", booth_rig, 28)

    # 7. Internal Wiring Harnesses & Rear Concealed Umbilical Conduit (zero front-exposed wires!)
    make_wire("Wire_Nano_to_ULN2003", [
        (nano_cx - 12.0, nano_cy + 5.0, z_pcb_top + 2.0),
        (0.0, -24.0, 14.0),
        (uln_cx + 10.0, uln_cy - 4.0, z_pcb_top + 2.0),
    ], 0.85, "wire_amber", electronics_rig)
    make_wire("Wire_ULN2003_to_Stepper", [
        (uln_cx + 11.0, uln_cy + 10.0, z_pcb_top + 6.0),
        (-14.0, -6.0, 22.0),
        (-6.0, 18.0, 32.0),
        (0.0, 23.0, Z_MOTOR_EARS - 8.0),
    ], 1.1, "wire_teal", electronics_rig)
    make_wire("Wire_Booth_Umbilical_Rear", [
        (0.0, 62.0, Z_BASE_TOP + 4.0),
        (0.0, 82.0, 5.0),
        (68.0, 42.0, 3.0),
        (BOOTH_CX, BOOTH_CY + hd_b - 2.0, 6.0),
    ], 1.6, "wire_black", electronics_rig)
    make_wire("Wire_Main_USBC_Rear_Exit", [
        (-31.5, pi_cy + 26.0, z_pcb_top + 1.6),
        (-10.0, 58.0, 8.0),
        (0.0, 92.0, 5.0),
        (0.0, 130.0, 3.0),
    ], 1.8, "wire_red", electronics_rig)

    # -------------------------------------------------------------------------
    # 4I. Animation: Fairground Spin (1..216) + Exploded Plinth Fit Check (216..300)
    # -------------------------------------------------------------------------
    scene.frame_start = 1
    scene.frame_end = LAST_FRAME
    scene.render.fps = FPS

    # Smooth carousel rotation (two full turns across frames 1..216, then gentle quarter-turn)
    for f, rot_z in ((1, 0.0), (SPIN_END_FRAME, 4.0 * math.pi), (LAST_FRAME, 4.5 * math.pi)):
        turntable_spin.rotation_euler = (0.0, 0.0, rot_z)
        turntable_spin.keyframe_insert(data_path="rotation_euler", frame=f)

    # Cutaway inspection: slide front two plinth skirt panels forward (-Y) & lift upper deck (+Z)
    for f, wall_loc, lift_loc in (
        (1,                  (0.0, 0.0, 0.0),    (0.0, 0.0, 0.0)),
        (SPIN_END_FRAME,     (0.0, 0.0, 0.0),    (0.0, 0.0, 0.0)),
        (CUTAWAY_OPEN_FRAME, (-18.0, -68.0, 0.0), (0.0, 0.0, 34.0)),
        (LAST_FRAME,         (-18.0, -68.0, 0.0), (0.0, 0.0, 34.0)),
    ):
        plinth_cutaway_front.location = wall_loc
        plinth_cutaway_front.keyframe_insert(data_path="location", frame=f)
        upper_lift_rig.location = lift_loc
        upper_lift_rig.keyframe_insert(data_path="location", frame=f)

    # -------------------------------------------------------------------------
    # 4J. v4 Lighting, AgX Colour Management, EEVEE Raytracing & Depth-of-Field Cameras
    # -------------------------------------------------------------------------
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x = 1920
    scene.render.resolution_y = 1080
    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except TypeError:
        pass

    # EEVEE Next (Blender 4.2 / 5.x) anti-aliasing & raytracing settings
    eevee = scene.eevee
    for attr, val in (
        ("taa_render_samples", 96),
        ("taa_samples", 32),
        ("use_raytracing", True),
        ("shadow_ray_count", 4),
        ("shadow_step_count", 8),
    ):
        if hasattr(eevee, attr):
            setattr(eevee, attr, val)

    # Key warm fairground sun + cool dusk rim light + gentle front fill
    sun_key = link_obj(bpy.data.objects.new("Key_Sun", bpy.data.lights.new("Key_Sun", "SUN")))
    sun_key.data.energy = 3.2
    sun_key.data.color = (1.0, 0.93, 0.84)
    sun_key.data.angle = math.radians(5.5)
    sun_key.rotation_euler = (math.radians(48.0), math.radians(-12.0), math.radians(32.0))

    rim_area = link_obj(bpy.data.objects.new("Dusk_Teal_Rim", bpy.data.lights.new("Dusk_Teal_Rim", "AREA")))
    rim_area.data.energy = 0.85
    rim_area.data.color = (0.52, 0.88, 0.95)
    rim_area.data.size = 0.45
    rim_area.location = (-240.0, 260.0, 220.0)
    rim_area.rotation_euler = (math.radians(120.0), 0.0, math.radians(-135.0))

    # World Sky Texture split via Light Path -> Is Camera Ray (low bounce light = crisp shadows!)
    world = scene.world or bpy.data.worlds.new("Carousel_World")
    scene.world = world
    world.use_nodes = True
    wnt = world.node_tree
    wnt.nodes.clear()
    w_out = wnt.nodes.new("ShaderNodeOutputWorld")
    w_mix = wnt.nodes.new("ShaderNodeMixShader")
    w_lp = wnt.nodes.new("ShaderNodeLightPath")
    w_bg_light = wnt.nodes.new("ShaderNodeBackground")
    w_bg_cam = wnt.nodes.new("ShaderNodeBackground")
    w_sky = wnt.nodes.new("ShaderNodeTexSky")
    if hasattr(w_sky, "sky_type"):
        try:
            w_sky.sky_type = "NISHITA"
        except TypeError:
            pass
    w_bg_light.inputs["Strength"].default_value = 0.26
    w_bg_cam.inputs["Color"].default_value = srgb_to_linear(0x1D2D35)
    w_bg_cam.inputs["Strength"].default_value = 0.85

    wnt.links.new(w_sky.outputs["Color"], w_bg_light.inputs["Color"])
    wnt.links.new(w_lp.outputs["Is Camera Ray"], w_mix.inputs["Fac"])
    wnt.links.new(w_bg_light.outputs["Background"], w_mix.inputs[1])
    wnt.links.new(w_bg_cam.outputs["Background"], w_mix.inputs[2])
    wnt.links.new(w_mix.outputs["Shader"], w_out.inputs["Surface"])

    # Three Track-To cameras with subtle Depth of Field (f/4.0)
    def make_tracked_camera(name, loc, target_loc, lens_mm=50.0, fstop=4.0):
        tgt = make_empty(name + "_Target", loc=target_loc, parent=root_rig)
        cam_data = bpy.data.cameras.new(name)
        cam_data.lens = lens_mm
        cam_data.clip_start = 5.0
        cam_data.clip_end = 5000.0
        cam_data.dof.use_dof = True
        cam_data.dof.focus_object = tgt
        cam_data.dof.aperture_fstop = fstop
        cam_ob = link_obj(bpy.data.objects.new(name, cam_data))
        cam_ob.location = loc
        trk = cam_ob.constraints.new(type="TRACK_TO")
        trk.target = tgt
        trk.track_axis = "TRACK_NEGATIVE_Z"
        trk.up_axis = "UP_Y"
        return cam_ob

    cam_hero = make_tracked_camera(
        "Cam_Hero_ThreeQuarter",
        loc=(-155.0, -355.0, 148.0),
        target_loc=(28.0, -6.0, 76.0),
        lens_mm=50.0, fstop=4.5,
    )
    cam_cutaway = make_tracked_camera(
        "Cam_Cutaway_Plinth_FitCheck",
        loc=(-75.0, -245.0, 102.0),
        target_loc=(2.0, -4.0, 36.0),
        lens_mm=45.0, fstop=4.0,
    )
    cam_croc = make_tracked_camera(
        "Cam_Crocodile_Detail",
        loc=(-115.0, -195.0, 92.0),
        target_loc=(-24.0, -42.0, 72.0),
        lens_mm=65.0, fstop=3.5,
    )
    scene.camera = cam_hero

    # Save .blend file and render three verification stills if running headless or via Run Script
    renders_dir = os.path.join(project_root, "Blender", "Renders")
    os.makedirs(renders_dir, exist_ok=True)
    blend_path = os.path.join(project_root, "Blender", "waterfront-carousel-fit-check.blend")
    scene.frame_set(18)
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)

    render_jobs = [
        (cam_hero,    18,  os.path.join(renders_dir, "carousel-v1-assembled-hero.png")),
        (cam_cutaway, 310, os.path.join(renders_dir, "carousel-v1-cutaway-fit-check.png")),
        (cam_croc,    36,  os.path.join(renders_dir, "carousel-v1-crocodile-detail.png")),
    ]
    for cam_ob, frame_no, out_png in render_jobs:
        scene.camera = cam_ob
        scene.frame_set(frame_no)
        scene.render.filepath = out_png
        bpy.ops.render.render(write_still=True)

    scene.camera = cam_hero
    scene.frame_set(1)
    return {
        "blend_saved": blend_path,
        "renders": [r[2] for r in render_jobs],
        "objects_created": len(bpy.data.objects),
    }


# =============================================================================
# MAIN ENTRY POINT
# =============================================================================

if __name__ == "__main__":
    project_root = find_project_root()
    svg_file = os.path.join(
        project_root, "Laser files", "High-Fidelity", "waterfront-carousel-high-fidelity.svg"
    )
    parts, counts, checks = audit_carousel_assembly(svg_file)

    print("=== WATERFRONT CROCODILE CAROUSEL - 3D FIT & CLEARANCE AUDIT ===")
    print(f"SVG Cut Sheet : {svg_file}")
    print(f"Parts Parsed  : {checks['svg_total_parts_parsed']} (unclassified: {checks['svg_unclassified_shapes']})")
    print(json.dumps({"part_counts": counts, "clearance_checks": checks}, indent=2))

    if IN_BLENDER:
        build_info = build_blender_scene(project_root, svg_file, parts)
        print("Blender 3D Assembly Complete:", json.dumps(build_info, indent=2))
