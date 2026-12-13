# Cyber City Darwin Asset Folder Manifest

This directory (`cyber-city/assets/`) stores the Trotec Speedy 360 laser-cut vector files and 3 mm MDF model renders wired into `/cyber-city/`.

## 1. `Laser files/` (13 Active Trotec Speedy 360 SVGs & Parametric Generator)

Layer rules across every sheet: red hairlines (`#ff0000`, `0.1 mm`) cut right through 3 mm MDF, blue hairlines (`#0000ff`, `0.1 mm`) score fold or glazing lines, black fills (`#000000`) raster-engrave outlined lettering and graphics, and green fills (`#00aa00`) label parts for the operator (switch green off in Trotec Ruby).

- `Laser files/bus-cutsheet.svg`: Darwinbus Route 111 (`150 x 55 x 60 mm`, 5 mm headlight LED holes, lift-off roof, 12 mm floor cable port).
- `Laser files/public-building-cutsheet.svg`: NT Parliament House / civic building (`180 x 100 x 80 mm`, M2.5 Raspberry Pi 4 mounts `58 x 49 mm`, colonnade overlay, lift-off overhanging roof, slot-in palms).
- `Laser files/hwy-signs-cutsheet.svg`: Two Stuart Highway Route 1 distance signs (`Howard Springs 3` and `Darwin 3`), chevron directional sign, two `ONE WAY` signs, and three slotted oval bases (`286 x 243 mm` sheet).
- `Laser files/cdu-entrance-sign-cutsheet.svg`: Arched Charles Darwin University monument sign with engraved crest and wordmark, optional 6 mm backing layer, rear gussets, grass tufts, and oval base (`238 x 196 mm` sheet).
- `Laser files/police-vehicle-cutsheet.svg`: Two NT Police Hilux dual-cab utility standee profiles with engraved Sillitoe chequerboard stripe, four optional 3D wheel overlays, and two oval bases (`320 x 155 mm` sheet).
- `Laser files/home2-stilt-house-cutsheet.svg`: Residence 2 elevated Darwin stilt house (`136 x 86 mm` upper body on `32 mm` stilts, under-house cable-hiding laundry core, Pi Zero 2 WH M2.5 mounts `58 x 23 mm`, corrugated lift-off roof with `18 x 12 mm` Starlink Dishy pad, palms, foliage, and oval base; `546 x 477.2 mm` sheet).
- `Laser files/home1-verandah-house-cutsheet.svg`: Residences 1 & 3 wide Darwin louvred verandah house (`176 x 82 mm` on `22 mm` stilts, continuous louvre banks, optional 16 mm `HC-SR501` PIR score knock-out, Pi Zero 2 WH M2.5 mounts, corrugated lift-off roof, palms, shrubs, and plinth base; `422 x 437.6 mm` sheet).
- `Laser files/data-centre-cutsheet.svg`: Darwin Data Centre (`124 x 82 x 110 mm` hall + `34 x 62 x 122 mm` left service tower, 5 vertical facade fins, cantilevered awning, slotted rooftop condenser screen, rear 40 mm BMS fan vent + M3 holes + `DS18B20` port, and Pi 4 oval base; `462 x 478 mm` sheet).
- `Laser files/hospital-cutsheet.svg`: Royal Darwin Hospital (`142 x 82 x 108 mm` ward block + `34 x 48 x 122 mm` lift shaft, `Emergency` canopy and vertical blade sign, St John Ambulance standee, palms, and Pi 4 oval base; fits within `800 x 500 mm` sheet).
- `Laser files/watertower-cutsheet.svg`: Bagot Road Iconic Water Tower (`96 mm` diameter living-hinge wraparound drum with engraved Red-Tailed Black Cockatoo mural, 4 cross-braced X-truss leg frames, circular platform and core discs, rooftop handrail, safety ladder, and oval base; `414 x 430 mm` sheet).
- `Laser files/shopping-centre-cutsheet.svg`: Casuarina Square & Supermarket (`156 x 84 mm` arched facade with `CASUARINA SQUARE` lettering, 2-piece crescent-and-leaf emblem, living-hinge barrel-vault roof, V-strut columns, 4WD standee, palms, and Pi 4 oval base; `592 x 393 mm` sheet).
- `starlink-leo-trotec-batch.svg`: Six-up two-piece slot-fit Starlink LEO ceiling satellites (`170 x 40 mm` solar sail + `112 x 42 mm` flat deck), three `18 x 12 mm` rooftop Dishy kits, and a 4-slot 3 mm MDF kerf test strip.
- `Laser files/Generator/`: Parametric Python generator (`gen.py`, `glyphs.py`, `models_signs_vehicles.py`, `models_buildings.py`).
- `Laser files/Superseded 1-100 versions/`: Earlier retired 1:100 test sheets (`parliament-house-cutsheet.svg`, `bus-cutsheet.svg`, `bus-cutsheet 1.svg`).
- `Laser files/waterfront-carousel-cutsheet.svg`: Bespoke Darwin Waterfront Saltwater Crocodile Carousel (`760 x 480 mm` sheet: `164 mm` Pi 4 plinth base, 8 octagonal finger-jointed plinth walls, eccentric `28BYJ-48` motor deck, `140 mm` keyed `5 x 3 mm` turntable, 4 engraved saddled saltwater crocodiles, 8 alternating palm-bay & cameo scalloped valances, 8 rafters, pennant flag finial, and kerf gauge).

## 2. `trotec city models/` (11 Nano Banana 3 mm MDF Renders & Catalogue)

| File in `trotec city models/` | Machine-Ready SVG Cut Sheet | Wired Cyber City Station & Subnet |
| :--- | :--- | :--- |
| `bus.jpeg` | `Laser files/bus-cutsheet.svg` | Bus Network (`10.10.5.0/24`, VLAN 105) |
| `Royal-Darwin-Hospital.jpeg` | `Laser files/hospital-cutsheet.svg` | Royal Darwin Hospital (`10.10.4.0/24`, VLAN 104) |
| `iconic-watertower-bagot-rd.jpeg` | `Laser files/watertower-cutsheet.svg` | Power and Water / Bagot Rd Tower (`10.10.3.0/24`, VLAN 103) |
| `data-centre.jpeg` | `Laser files/data-centre-cutsheet.svg` | Data Centre & CLS (`10.40.1.0/24` & `10.10.6.0/24`) |
| `parliament-house.jpeg` | `Laser files/public-building-cutsheet.svg` | NT Parliament House (`10.20.3.0/24`, VLAN 203) |
| `police-vehicle.jpeg` | `Laser files/police-vehicle-cutsheet.svg` | NT Police (`10.20.2.0/24`, VLAN 202) |
| `Uni-front-entrance.png` | `Laser files/cdu-entrance-sign-cutsheet.svg` | Charles Darwin University (`10.30.1.0/24` & `10.30.10.0/24`) |
| `shopping-centre.jpeg` | `Laser files/shopping-centre-cutsheet.svg` | Casuarina Square & Refrigeration (`10.30.2.0/24` & `10.30.3.0/24`) |
| `Hwy-signs.png` | `Laser files/hwy-signs-cutsheet.svg` | Stuart Highway Spine & Network Core (`10.99.0.0/24`) |
| `home1.jpeg` | `Laser files/home1-verandah-house-cutsheet.svg` | Residences 1 & 3 (`203.0.113.11` & `.13`, `192.168.1.0/24`) |
| `home2.jpeg` | `Laser files/home2-stilt-house-cutsheet.svg` + `starlink-leo-trotec-batch.svg` | Residence 2 + Starlink Dishy (`203.0.113.12`, `192.168.1.0/24`) |
| `mock ups catalogue.pdf` | Reference compilation PDF | All Zones |

## 3. High-fidelity sheets and previews (added 28 November 2026)

The Cyber City pages now link the `*-high-fidelity.svg` sheets (24 November 2026 set, plus `connected-ev-ute-high-fidelity.svg` of 27 November) in place of the `*-cutsheet.svg` sheets listed above, which remain in the folder as the earlier versions. `starlink-leo-trotec-batch.svg` has no high-fidelity version.

- Five-colour standard: black fill engrave, blue score, magenta inner cuts, red outer cuts, green labels (off in Ruby). Joints carry a 0.20 mm kerf allowance. `trotec-ruby-profile-guide.md` has the layer order and starting settings.
- `calibration-strip.svg`: cut first on each new batch of MDF to set thickness and kerf.
- `preview-*.svg`: wood-toned engraved previews. Each station page shows the matching preview under its cut sheet, because hairline sheets read faintly on screen. Single-model previews exist for the bus, public building, carousel, Connected EV ute, Port of Darwin, and Defence Base gate; the rest are in batch previews (signs and vehicles; homes and water tower; civic and commercial; backdrop panels; Starlink satellites).

## Full 17-element catalogue sync and Blender assemblies (added 13 December 2026)

Synced the remaining Trotec Speedy 360 cut sheets, wood-toned previews, 3 mm MDF mock-up thumbnails, and Blender `.blend` assemblies into `cyber-city/assets/` to power the 17-row four-column Laser-Cut and Model Assembly Catalogue (`#model-catalogue`) on `/cyber-city/index.html`:

- `Laser files/` additions: `port-of-darwin-high-fidelity.svg`, `preview-port-of-darwin.svg`, `defence-base-gate-high-fidelity.svg`, `preview-defence-base-gate.svg`, `public-building-428mm-sheet-1-of-2.svg`, `public-building-428mm-sheet-2-of-2.svg`, `backdrop-1-wetland-sunset-high-fidelity.svg`, `backdrop-2-tin-shed-harbour-high-fidelity.svg`, `backdrop-3-remote-road-sign-high-fidelity.svg`, `preview-backdrop-panels.svg`, `preview-starlink-satellites.svg`, `waterfront-carousel-high-fidelity.svg`, and `preview-waterfront-carousel.svg`.
- `trotec city models/` additions: `port-of-darwin-mockup.png`, `defence-base-gate-mockup.png`, `connected-ev-ute-mockup.png`, `coastal-backdrops-mockup.png` (plus individual harbour, shed, and road-sign tiles), `waterfront-carousel-mockup.png`, and `waterfront-carousel-3d-render.png`.
- `Blender/` assembly files: `darwin-bus-microcontroller-sim-v4-evaluated.blend`, `darwin-bus-v2-cut-parts.blend`, `waterfront-carousel-pi-swamp-scene-v2.blend`, and `build_carousel_assembly_check.py`.
