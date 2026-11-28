# Trotec Ruby Profile and Fidelity Workflow Guide

## Technical terms and acronyms used in this file

### Laser and material terms
- **CO2 laser**: A carbon-dioxide gas laser (such as the Trotec Speedy 360) suited to cutting and engraving wood, MDF, and acrylic.
- **Kerf**: The narrow strip of material vapourised away by the laser beam during a cut, typically 0.12 to 0.20 mm wide on 3 mm raw MDF with a 2-inch lens.
- **Kerf compensation**: Adjusting drawn tab widths outward and slot widths inward by half the kerf so laser-cut parts press together snugly without gaps.
- **MDF (Medium Density Fibreboard)**: Engineered wood sheet made from fine wood fibres and resin. Raw 3 mm MDF cuts cleanly, engraves dark brown, and takes acrylic primer and paint well.
- **Strut**: A narrow bridge of wood left between two cut-out openings, such as a window mullion or lattice bar. In 3 mm raw MDF, keep struts at least 2.0 mm wide so they do not char away or snap.
- **Z-offset (defocus)**: Deliberately shifting the laser table slightly away from exact focus (typically +0.5 to +2.0 mm in Ruby). A wider beam spot lowers power density and burns wood noticeably darker and wider.

### Software and file terms
- **DPI (Dots Per Inch)**: The horizontal and vertical resolution used during raster engraving; higher DPI gives smoother curves and deeper fills at the cost of extra machine time.
- **Hairline**: A very thin vector stroke (0.1 mm in these SVGs) that tells laser software to follow the path as a cut or score line rather than raster-engraving it.
- **Layer colour mapping**: The system Trotec Ruby uses to match RGB colours in an imported SVG to individual laser processes (Engrave, Cut, or Skip).
- **Raster engraving**: Scanning the laser head back and forth across solid filled shapes (similar to an inkjet printer) to burn lettering, dark borders, and recessed patterns.
- **SVG (Scalable Vector Graphics)**: A resolution-independent vector file format in real-world millimetres that imports directly into Trotec Ruby without tracing.
- **Vector cutting and scoring**: Driving the laser head directly along lines and curves. Full power cuts right through the sheet; reduced power and higher speed scores a crisp groove into the surface.

## Why the first prototypes lost fidelity

Comparing the Nano Banana mock-ups against the first laser-cut bus and public building shows five specific causes for the drop in visual detail:

- **Hairline blue scores instead of bold engraved grooves**: Almost every window, door, and lattice line in the first cut sheets was drawn as a 0.1 mm blue vector score. On raw MDF with a focused 2-inch lens, a single light pass reads as a faint scratch rather than the dark 0.6 to 1.0 mm architectural lines visible in the mock-ups.
- **Missing physical depth layers**: The public building mock-up has four distinct depth planes (recessed inner wall, cut-through lattice screen, projecting entrance portico with fluted columns, and a stepped cornice cap) plus a full-width three-tier stepped plinth. The first prototype flattened this into two flat layers with stubby steps and no portico. The bus mock-up relies on recessed wheel arches with layered wheels, a flush castellated roof, and a protruding front bumper; the first cut glued flat wheel discs onto solid walls and used a thick slab roof.
- **No kerf compensation and coarse finger joints**: Without kerf compensation, finger joints cut about 0.3 mm loose, leaving visible corner gaps filled with glue. Using only five wide fingers made the corners look boxy instead of crisp.
- **Single-pass perspective translation**: Asking a general chat model to draw an SVG straight from a three-quarter perspective image strips out secondary details such as upper hopper window panes, front windshield taper, angled headlight housings, lower service hatches, and curved palm fronds.
- **No pre-cut visual check**: Moving directly from code to MDF meant missing features were only spotted after cutting and gluing.

## Upgraded high-fidelity workflow

Use this repeatable sequence for the bus, the public building, and every future model in the Cyber City library:

- **Generate concept mock-up**: Keep using Nano Banana with your Gemini Notebook to settle the look and Darwin character of each model.
- **Decompose into physical depth layers**: List every plane from back to front (structural wall, cut-through screen, projecting trim/portico, plinth/bumpers, roof) and map which features are cut through (struts at least 2.0 mm) versus raster-engraved behind an opening.
- **Generate parametric SVG plus MDF preview**: Run `Laser files/Generator/cyber_city_svg_gen.py` to output both the Trotec cut sheet (with kerf compensation and TrueType vector-outlined text) and a wood-toned layered assembly preview.
- **Visual pre-flight check**: Compare the generated assembly preview side by side against the Nano Banana mock-up before cutting any wood. Fix any missing details in code first.
- **Calibrate once per MDF batch**: Measure sheet thickness `T` with calipers and run the 90-second `calibration-strip.svg` on a scrap corner. Plug the measured `T` and winning `KERF` slot value into the top of `cyber_city_svg_gen.py` and re-run.
- **Import to Trotec Ruby using the 5-colour layer order**: Map colours in the exact top-to-bottom order below so engraving finishes first, inner lattice cuts finish while the panel is still held steady, and outer perimeters cut last.

## Trotec Ruby 5-layer colour mapping

Import the SVG at 100% scale (units are already in millimetres). In Ruby Material Details, drag the effects into this exact top-to-bottom processing order:

| Order | SVG Colour | Hex Code | Ruby Process | Purpose in these files | Ruby Notes |
|---|---|---|---|---|---|
| First | Black (filled shapes) | `#000000` | Engrave (Raster) | Lettering ("Darwinbus", "111"), bold window frames, headlight pods, grilles, recessed X-lattice | Pure filled polygons (no stroke) so Ruby always treats them as solid raster engrave. Set Direction = Bottom-to-Top to reduce smoke staining. |
| Second | Blue (hairline) | `#0000ff` | Cut (Score) | Secondary panel seams, inner glass highlights, palm trunk rings, assembly alignment marks | Low power, fast speed. Add **Z-offset +1.0 mm** (Trotec Handbook, p. 21) so vector lines burn darker and wider without slowing the job. |
| Third | Magenta (hairline) | `#ff00ff` | Cut (Through) | Inner cut-outs: lattice windows, 5 mm LED holes, Pi 4 M2.5 holes, cable ports, roof/plinth slots | Same power/speed as Outer Cut. Running Magenta before Red keeps lattice bars anchored while cutting. |
| Fourth | Red (hairline) | `#ff0000` | Cut (Through) | Outer part perimeters and kerf-compensated finger joints | Cuts last so completed parts only release after all internal work is finished. |
| Skip | Green (filled text) | `#00aa00` | Skip / Off | Part labels and glue placement notes | Disable this colour layer in Ruby before sending to the queue. |

## Starting Speedy 360 parameters for 3 mm raw MDF

Because the CDU Speedy 360 laser power (80 W versus 120 W) is not yet confirmed on the data plate, start with the built-in Trotec Ruby **3 mm MDF** database preset for your machine's wattage, then apply these targeted adjustments on `calibration-strip.svg` before cutting a full model:

- **Black (Raster Engrave)**: Start from Ruby's standard 3 mm MDF Engrave preset at **500 DPI**, Air Assist **On**, Direction **Bottom to Top**. If lines look pale, either increase Power by 10% or add a **+1.0 mm Z-offset** for darker contrast.
- **Blue (Dark Vector Score)**: Use the Cut process at roughly **15 to 25% Power**, **5 to 8% Speed** (or Ruby's MDF Mark/Score preset), **1000 Hz**, Air Assist **On**, and **Z-offset +1.0 mm**. Check the "BLUE" line on the calibration strip to confirm it reads cleanly without cutting more than ~0.3 mm deep.
- **Magenta (Inner Cut) and Red (Outer Cut)**: Use Ruby's standard 3 mm MDF Cut preset (typically **1000 Hz**, Air Assist **On**, Z-offset **0.0 mm**, Path Planning set to **Accuracy** so tiny lattice corners stay sharp). Confirm clean drop-out on the calibration strip with minimal edge charring.

## Using the 90-second calibration strip

Your measured kerf of **0.20 mm** (from yesterday's 3 mm raw MDF cuts) is now built into `cyber_city_svg_gen.py` and both high-fidelity cut sheets. You can still run `calibration-strip.svg` (128 x 56 mm) on a scrap corner whenever you open a new sheet batch or change Ruby engraving settings:

- **Kerf slot gauge**: Confirms your `0.20 mm` slot fit on new MDF batches (slide the loose `TEST TAB` into `0.00` through `0.30`). If a new batch varies, update `KERF` at the top of `cyber_city_svg_gen.py` and re-run.
- **Strut test**: Gently flex the 2.5, 2.0, 1.8, and 1.5 mm bars. Both new cut sheets now draw internal lattice bars at **2.20 mm** so they leave a full **2.00 mm** physical MDF strut after the 0.20 mm kerf.
- **Line and score swatch**: Compare the 0.4, 0.6, 0.8, and 1.0 mm black raster bars against the blue score line so you know how your Ruby preset renders before committing a full sheet.
- **LED and M2.5 fit**: Push a real 5 mm LED into the `4.8 / 5.0 / 5.2` holes and an M2.5 screw into the `2.5 / 2.6 / 2.7` holes. Both cut sheets are currently drawn at `4.90 mm` (`~5.10 mm` physical) for 5 mm LEDs and `2.55 mm` (`~2.75 mm` physical) for M2.5 screws.

## Assembly notes

### Darwinbus 111 (`bus-high-fidelity.svg`)
- Dry-fit the four walls first to verify corner joints, then glue the four walls and the **recessed floor** (glued flush inside the bottom edges of the walls so the bus stands naturally on its wheels).
- Glue the four **wheel-well backing plates** onto the *inside* of the side walls directly behind the semicircular wheel arches.
- Stack each **wheel spacer disc** behind each **outer wheel disc** and glue centered inside each wheel arch recess.
- Glue the two-layer **front bumper** along the blue alignment line on the front face (55 mm base first, 53 mm step strip centered on top) and the single-layer **rear bumper** on the rear face.
- Glue the two-layer **roof HVAC pod** onto the blue guide rectangle on the **lift-off castellated roof**. Do **not** glue the roof to the walls; it drops flush into the top finger joints and lifts straight off for LED or Pi Zero access.

### Public Building (`public-building-high-fidelity.svg`)
- Assemble the four main walls and drop their bottom tabs into **Plinth Tier 1 (Base Plate)**, gluing the walls and base joints.
- Glue **Layer 2 (Cut-Through Lattice Facade Screen)** onto the front wall inside the blue alignment rectangle.
- Glue **Layer 3 (U-shaped Entrance Portico)** centered over the entrance opening on Layer 2, then add **Layer 4a (Stepped Portico Cornice Cap)** across the top of the portico and **Layer 4b (Fluted Column Overlays)** onto the two portico piers.
- Glue **Plinth Tier 2 (Middle Step)** flush against the front wall on top of the Base Plate (the palm slots line up automatically with the Base Plate slots), then glue **Plinth Tier 3 (Upper Terrace Landing)** on top of Tier 2.
- Drop the two curved **Darwin Palms** into the aligned slots in Step Tier 2 (one spare palm is included on the sheet).
- Place the **Slotted Overhanging Roof** onto the wall top tabs without glue; it registers square and lifts straight off for Raspberry Pi 4 access.

## Sources used

- Trotec Ruby 2.11 Software Manual (`Reference/Trotec/Ruby_V2.11_SM_en-us.pdf`, July 2025)
- Trotec Setting Up and Managing Material Parameters (`Reference/Trotec/Setting Up and Managing Material Parameters.pdf`, date unavailable)
- Trotec Handbook for Engravers (`Reference/Trotec/trotec-ebook-handbook-for-engravers.pdf`, date unavailable; page 21 for MDF Z-offset contrast)
- Trotec Speedy 360 Technical Datasheet 8085 (`Reference/Trotec/datasheet-speedy360C-8085-en.pdf`, date unavailable)
- Project standing brief (`CLAUDE.md`, 21 November 2026) and model handoff (`Design/Gemini handoff - Cyber City model aesthetic.md`, 19 November 2026)
