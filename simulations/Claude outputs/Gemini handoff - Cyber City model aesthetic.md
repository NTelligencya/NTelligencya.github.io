---
title: Handoff to Gemini, Cyber City model aesthetic and laser-ready artwork
status: Draft for SD review
drafted: 2026-11-19
---

# Handoff to Gemini: Cyber City model aesthetic and laser-ready artwork

*Draft. Confidence labels (high), (medium), (low) mark the main factual claims and will be removed when the file is finalised.*

## What this document is for

This brief gives Gemini the context it needs to generate images (using Nano Banana) for a model of Darwin called Cyber City. SD will supply seed photos alongside it. Gemini already holds the Trotec laser documentation and the Ruby software manual, so this brief does not repeat them; it explains the project, the look SD wants, and the rules an image must follow to be cut and engraved from MDF.

## The project in brief

- Cyber City is a tabletop model of Darwin, built like a train set, used to teach cyber security and computer networking at CDU TAFE.
- Each building or object in the model stands for a real networked system. A Raspberry Pi acts as an industrial controller, and the zones are wired as a real network.
- SD is building a desk-sized district first: the Port of Darwin, a defence base and a university. The wider city (hospital, shopping centre, parliament, police, buses, roads) is the look and feel being explored here and may be built later by the team.
- Everything is made from laser-cut and laser-engraved MDF, then hand painted by SD.
- The aim is for a Darwin local to recognise the place at a glance: the vegetation, the vehicles, the civic buildings, the colours.

## How Gemini's images will be used

Two kinds of image are wanted for each object. Please keep them separate.

- **Concept image.** A picture of what the finished, painted MDF piece would look like on the model. This is for deciding the aesthetic. It can have colour and soft lighting, but it must look like flat layered wood that has been cut, engraved and painted, not like a plastic toy or a photograph of the real thing.
- **Cut sheet.** Flat black and white line art of the same piece, laid out as the parts to be cut. SD will trace this to vector in Inkscape, save it as SVG or DXF, and import it into Ruby.

Nano Banana produces raster images, not vector files (high). The cut sheet therefore has to be clean enough to trace automatically: solid black on pure white, no greys.

## Machine and material

- Laser: Trotec Speedy 360 family, CO2, 2 inch lens (medium; identified from the serial prefix on the touch panel). The power, 80 W or 120 W, is not confirmed.
- Usable bed: either 813 x 508 mm or 936 x 624 mm depending on the generation (medium). Until confirmed, no single part should exceed 800 x 500 mm.
- Material: MDF sheet, assumed 3 mm thick (low; SD to confirm the thickness in stock).
- Software: Trotec Ruby, which imports SVG, DXF, PDF and AI vector files and PNG, JPG and BMP images (high, from the Ruby 2.11 manual).
- Finish: primed and hand painted with acrylics after cutting.

## Rules for every cut sheet

These rules matter more than visual polish. An attractive image that breaks them cannot be made.

- **Flat elevation only.** Draw each object straight on: side view for vehicles, front view for buildings and trees. No perspective, no three-quarter views, no vanishing points.
- **Pure black on pure white.** No grey, no gradients, no shading, no shadows, no texture fills, no background.
- **Two line meanings.** Thin, even outlines are cut lines. Solid black areas and thicker interior lines are engraving. Keep the two visibly different. Ruby assigns cut and engrave by colour, commonly red for cut and black for engrave (medium); SD will recolour after tracing, so black and white is correct at this stage. Please check the colour convention against the Ruby manual you hold.
- **Closed outlines.** Every cut shape must be a single closed loop with no gaps and no stray marks.
- **Nothing falls out by accident.** A cut-out inside another shape drops away. The centre of a letter O, or a window frame inside a cut window, needs a bridge to hold it, or should be engraved instead of cut.
- **Keep parts sturdy.** For 3 mm MDF, no strut, trunk, post or bridge narrower than about 2 mm, and no cut-out hole smaller than about 1.5 mm (medium; to be confirmed with a test cut). Palm fronds should be chunky silhouettes, not fine needles.
- **Lettering.** Engrave text; do not cut it out. Keep capital letters at least 3 mm tall at final size (medium).
- **Layered relief, not solid blocks.** Build depth from flat layers stacked on a backing piece: for a bus, a body silhouette, then a window band layer, then wheels. Draw each layer as its own part on the sheet, with the assembled view shown small in one corner.
- **A way to stand up.** Free-standing pieces (trees, signs, vehicles, light poles) need a tab at the bottom that slots into a base, or a slotted cross-piece. Slot width equals the material thickness.
- **Simplify.** Aim for the level of detail of a good rubber stamp or a linocut. If a detail would be under 1 mm at final size, leave it out.
- **One object per image**, with clear white space around every part.

## Rules for every concept image

- Show the piece as painted, laser-cut MDF: flat layers with visible edges, a slight burnt-brown edge where the laser has cut, matte hand-painted acrylic colour, engraved lines showing as darker grooves.
- Plain neutral background, front-on or side-on view, soft even light.
- Colours taken from the seed photo for that object and from the palette below.
- No photorealistic rendering of the real building or vehicle, and no people.

## Scale

Proposed working scale is 1:100, chosen because the arithmetic is easy (1 m in the real world is 10 mm on the model). This is a proposal for SD to confirm, not a decision.

| Object | Real size, approximate | Model size at 1:100 |
|---|---|---|
| City bus | 12 m long, 3 m high | 120 mm long, 30 mm high |
| Police utility | 5.3 m long, 1.9 m high | 53 mm long, 19 mm high |
| Tall palm | 10 to 15 m | 100 to 150 mm |
| Street light pole | 10 m | 100 mm |

Large buildings are not built to true scale. Like model railway buildings, they are compressed: keep the features that make the building recognisable and shorten the repeats. A facade between 250 and 400 mm wide is the target.

## Seed images and what to make from each

SD will attach six seed photos. File names are as supplied on 19 November 2026.

### Road with palm-lined median (Screenshot 3.22.13 pm)

The look of a Darwin arterial road: dual carriageway, grass median, a row of tall fan palms with shaggy crowns and slender trunks, a tall grey street light, timber power poles with overhead lines, a chain-link fence, dry-season scrub.

Pieces wanted:

- Palm trees in three heights, as front-on silhouettes with a slot-in base. Fan-shaped crown with a skirt of older fronds below it; slim, slightly tapering trunk with engraved ring texture.
- A lower, bushier palm or pandanus-style clump for variety.
- Street light pole with a single curved arm.
- Power pole with crossarm.
- A road strip: base piece with engraved dashed lane lines and a raised median layer.
- A short length of mesh fence, engraved diamond pattern on a thin panel, not cut through.

### Darwin bus (Screenshot 3.31.06 pm)

A low-floor city bus, white upper body with an orange lower skirt, large dark window band, route number at the front, and a name in dark lettering on the side.

Pieces wanted: body silhouette, window band layer, two wheels, with door lines, panel lines and the side lettering engraved. Paint plan: white body, orange skirt, dark grey windows, black tyres.

### Police utility (Screenshot 3.47.25 pm)

A white dual-cab utility with a canopy on the tray, a roof light bar, and a band of blue and white chequers along the side with an orange and yellow stripe.

Pieces wanted: body silhouette with canopy, window layer, wheels, light bar. Engrave the chequer band as a grid so SD can paint alternate squares.

### Shopping centre entrance (Screenshot 3.34.59 pm)

A wide entrance with a shallow curved barrel roof, a grid of large glass panels, a name in spaced capital letters following the curve, a round emblem in the centre, and an open undercroft car park with round columns below.

Pieces wanted: curved roof profile, glazing grid as an engraved panel, column row for the undercroft, bollard-and-chain front edge as a low strip.

### Hospital (Screenshot 3.34.12 pm)

A tall, pale slab tower with strong vertical ribs and small windows, rooftop plant, covered parking in front, and bold wayfinding signs: a red angular post marked Emergency and a blue name sign.

Pieces wanted: tower facade with engraved vertical ribs and window rows; a separate free-standing red angular sign; a blue ground sign; a canopy strip.

### Parliament House (Screenshot 3.52.49 pm)

A long white building with a thin, flat roof that overhangs on all sides, tall slim columns, and patterned lattice screens across the upper floors, set behind a row of palms on a lawn. SD to confirm the building identification.

Pieces wanted: the flat roof as a separate overhanging layer; a column row; the lattice screens as an engraved repeating pattern (this is the feature that suits laser work best); steps and entrance; a lawn base. The palms from the road set are reused in front.

## Colour palette for painting

Drawn from the seed photos. Gemini may refine these, but please keep to a small set so the model reads as one place.

- Bus orange and off-white
- Police blue with white, plus a thin orange and yellow stripe
- Civic white and warm cream for buildings
- Signal red for the emergency sign
- Sign blue and teal
- Palm green in two tones, with a tan for dry fronds and trunks
- Dry-season grass green and red-brown earth
- Road grey with white line marking
- Sky blue, for any backdrop

## Prompt templates

Fill in the bracketed parts. Use the matching seed photo as the reference image.

**Cut sheet**

> Using the attached photo as reference, draw a laser cutting sheet for a [object] as a flat [side-on or front-on] elevation. Pure black line art on a pure white background, no grey, no shading, no perspective, no background. Thin even closed outlines for the parts to be cut; solid black for areas to be engraved. Separate the design into flat layers drawn side by side as individual parts: [list layers]. Include a slot-in tab at the base. Simplify the detail to the level of a linocut; nothing thinner than a matchstick. Show a small assembled view in one corner. No text other than [lettering, if any], which is engraved.

**Concept image**

> Using the attached photo as reference, show a small model of a [object] made from layered laser-cut 3 mm MDF, hand painted in matte acrylics: [colours]. Flat [side-on or front-on] view, visible layered edges with slightly darkened laser-cut edges, engraved lines as darker grooves. Plain light neutral background, soft even lighting. Looks handmade and sturdy, in the style of a painted wooden model railway accessory. No people.

## Output and file naming

- One PNG per image, at the highest resolution available, cut sheets on a white background.
- Name files by object and type, for example `bus-cutsheet.png`, `bus-concept.png`, `palm-tall-cutsheet.png`.
- For each cut sheet, a short note listing the parts, the intended size in millimetres at 1:100, and anything that will need a bridge or a test cut.

## Logos, crests and names

The seed photos contain a police crest and livery, a shopping centre logo, hospital signage and a bus operator's name. For the first round, please use simplified stand-ins: plain engraved lettering in a generic typeface, a blank shield shape for the crest, a plain disc for the centre emblem. Exact logos and insignia should wait until SD has checked permission with the owners, since the model may be displayed publicly and used in a grant application.

## Open questions for SD

- MDF thickness in stock, and whether 1:100 is the scale.
- Which Speedy 360 generation and power the CDU machine is; this sets the largest part size.
- Whether to seek permission for exact logos and police insignia, or keep the stand-ins.
- Which objects come first. Suggested order: palms and the bus, because they are small, quick to test and set the look.

## Basis for this brief

- SD's six seed photos and her description of the plan, 19 November 2026
- Trotec Ruby 2.11 software manual, July 2025, for supported file types
- SD's photos of the Trotec touch panel, 18 November 2026, for the machine identification
- Trotec Speedy brochures, 2026, for the two possible bed sizes
- The minimum feature sizes and the cut and engrave colour convention are from general laser-cutting practice and have not been checked against CDU's machine; a test cut settles them
