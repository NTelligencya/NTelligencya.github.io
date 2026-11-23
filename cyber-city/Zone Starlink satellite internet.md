# Starlink satellite internet

### Contents

- Starlink satellite internet
- Technical terms and acronyms used in this file
  - Satellites and radio
  - Networks and addressing
  - Parts, tools and laser cutting
- The scenario
- Why it matters in the real world
- Network topology
- Features on the model
- How it works
- Trotec laser cutting and optional Raspberry Pi configuration
- Hardware needed
- Tools and what each one shows
- Key networking learning outcomes
- See it on the model
- Safety and boundaries
- Sources used

*Cyber City plan. Status at 23 November 2026: this page describes a design that has not yet been built or tested. The full build and all code are in the [Cyber City technical manual](https://gemini.google.com/notebook/581a8bb2-9ea3-456e-9e67-45c4d6e1221d).*

One elevated Darwin home with a flat satellite dish on its tin roof, reaching the internet through five to seven wooden satellites hung from the ceiling, with no seeded weakness and no direct link into the city's internal networks.

## Technical terms and acronyms used in this file

### Satellites and radio

- **LEO (low Earth orbit):** an orbit close to Earth, between roughly 160 and 2,000 km up. [Starlink's main operational shells](https://www.eoportal.org/satellite-missions/starlink) sit around 540 to 570 km, with newer shells approved down to 340 to 480 km.
- **GEO (geostationary orbit):** a circular orbit 35,786 km above the equator where a satellite turns at the same rate as Earth and appears fixed in one spot in the sky, such as Australia's [NBN Sky Muster](https://birrraus.com/starlink-in-australia/) satellites.
- **Constellation:** a fleet of many satellites working together as one network so a new satellite rises into view before the current one sets.
- **Inclination:** the tilt of a satellite's orbit relative to the equator. Starlink's main shells tilt at 43 and 53 degrees ([ESA eoPortal](https://www.eoportal.org/satellite-missions/starlink)), which packs orbits most densely over mid-latitudes and spaces them slightly wider over tropical Darwin at 12.46 degrees south.
- **Field of view (FOV):** the cone of sky a dish can use, 110 degrees wide on the [Starlink Standard Gen 3 dish](https://starlink.com/public-files/specification_sheet_standard.pdf).
- **Phased-array antenna:** a flat panel packed with hundreds of tiny antenna elements that steer a radio beam electronically in microseconds, with no motor or moving dish.
- **Handoff:** passing an active connection smoothly from one moving satellite to the next, every 1.6 to 4 minutes on Starlink ([PCMag Australia](https://au.pcmag.com/networking/115691/look-up-heres-how-many-starlink-satellites-are-flying-over-you-right-now-and-its-just-the-beginning)).
- **Ku-band and Ka-band:** the microwave radio frequency bands that carry user and gateway traffic between the ground and the satellites ([ESA eoPortal](https://www.eoportal.org/satellite-missions/starlink)).
- **ISL (optical inter-satellite laser link):** a near-infrared laser terminal on a satellite that relays data sideways through space to another satellite at up to 200 Gbit/s without touching the ground ([ESA eoPortal](https://www.eoportal.org/satellite-missions/starlink)).
- **Gateway (Earth station):** a fenced compound of ground antennas (radomes) that links passing satellites into terrestrial fibre-optic backhaul ([BIRRR](https://birrraus.com/starlink-in-australia/)).
- **PoP (point of presence):** the data centre facility where satellite traffic joins the public internet backbone, such as NEXTDC in Perth, Brisbane and Sydney or Equinix in Melbourne ([Starlink PoP Locations](https://starlink.com/support/article/45d1d256-171e-0f67-4895-5d248fa63b66)).

### Networks and addressing

- **Latency (lag):** the round-trip time a packet takes to travel out and back, measured in milliseconds (ms); roughly 25 to 35 ms on LEO ([ESA eoPortal](https://www.eoportal.org/satellite-missions/starlink)) compared with roughly 600 ms on GEO.
- **IP address:** the number that identifies a device on a network, such as `192.168.1.10`.
- **NAT (network address translation):** a home router rewriting private `192.168.1.0/24` addresses to its outside address so a whole house shares one connection.
- **CGNAT (carrier-grade NAT):** a second layer of address translation run by the satellite provider (using the shared `100.64.0.0/10` range) so many subscribers share public IPv4 addresses ([BIRRR](https://birrraus.com/starlink-in-australia/)). Unsolicited inbound connections from the internet are dropped before they reach the home router.
- **Zone:** a group of networks on Cyber City with the same level of trust. Residences, gateways and the public internet sit in the **White** zone outside the city network.
- **Firewall:** the city boundary device that inspects and filters traffic arriving from the public internet (`203.0.113.0/24`) before any of it can reach internal city zones (`10.zone.site.0/24`).

### Parts, tools and laser cutting

- **MDF (medium-density fibreboard):** smooth wood-fibre sheet, 3 mm thick across the Cyber City builds.
- **Kerf:** the narrow width of material removed by the laser beam (about 0.10 to 0.15 mm in 3 mm MDF), which determines how snugly two slotted parts press together without glue.
- **Vector cut and vector engrave:** in Trotec Ruby, thin red closed outlines (`#FF0000`) cut right through the MDF while black lines (`#000000`) engrave surface detail such as solar cell grids.
- **Travel router (OpenWrt):** the small home router already inside Residence 2 in the [Residences design](https://gemini.google.com/notebook/581a8bb2-9ea3-456e-9e67-45c4d6e1221d), handing out `192.168.1.0/24` inside the house.
- **Raspberry Pi Zero 2 WH (optional):** a small computer with soldered header pins; only needed if you later add a slow LED chaser to animate satellite handoffs overhead.
- **GPIO pin and gpiozero:** the 40 header pins on a Raspberry Pi and the Python library ([gpiozero documentation](https://gpiozero.readthedocs.io)) used to fade LEDs through 330 ohm resistors.
- **ping and traceroute:** command-line tools that measure round-trip latency and list the router hops between a home and a destination.

## The scenario

Residence 2, Jordan's elevated Darwin stilt house, sits on the rural fringe down the Stuart Highway past Howard Springs, where suburban fibre pits give way to acreage blocks. Bolted to the corrugated tin roof, clear of the surrounding fan palms, sits a tiny white rectangular satellite dish angled toward the open sky. Directly above the Cyber City table, five to seven laser-cut wooden Starlink satellites hang from the ceiling on clear nylon monofilament along two tilted orbital tracks.

There is no attacker here, no default password to guess, and no seeded vulnerability. When school groups or open-day visitors look at the board, this station answers a practical Territory question: how does internet reach a tin roof in the Top End from space, why are several satellites hanging overhead when the house only uses one at a time, and where does the signal come back down to Earth?

## Why it matters in the real world

- **It is everyday infrastructure across regional Northern Territory.** Five minutes off the Stuart Highway past Howard Springs, and across cattle stations, ranger bases, roadhouses and remote clinics throughout the NT, properties sit well beyond fibre and 5G towers. A self-installed phased-array dish ([BIRRR](https://birrraus.com/starlink-in-australia/)) brings fast broadband anywhere with power and a clear sky cone.
- **Altitude sets both latency and speed across the sky.** Geostationary satellites sit 35,786 km out so they match Earth's rotation and look stationary, which adds roughly 600 ms of round-trip delay. Starlink flies roughly 65 times closer at around 550 km, dropping round-trip latency to roughly 25 to 35 ms ([ESA eoPortal](https://www.eoportal.org/satellite-missions/starlink)). Gravity will not let an object hover at 550 km: each satellite races overhead at 7.8 km/s (about 28,000 km/h) and crosses from horizon to horizon in about 8 to 10 minutes ([PCMag Australia](https://au.pcmag.com/networking/115691/look-up-heres-how-many-starlink-satellites-are-flying-over-you-right-now-and-its-just-the-beginning)).
- **Darwin's tropical latitude shapes how many satellites are in view.** Out of more than 10,000 active Starlink satellites in orbit ([ESA eoPortal](https://www.eoportal.org/satellite-missions/starlink); ~11,182 working units tracked per [Microburbs](https://www.microburbs.com.au/insights/satellite-view)), primary shells inclined at 43 and 53 degrees cluster thickest over mid-latitudes and spread wider near the equator ([GadgetReview](https://www.gadgetreview.com/satellites-now-outnumber-the-stars-you-can-see-above-most-towns)). While roughly 490 satellites of all kinds sit somewhere above a tropical horizon at any instant, constellation simulations show **17 to 36 Starlink satellites** positioned high enough inside a dish's 110-degree usable cone at lower latitudes ([PCMag Australia](https://au.pcmag.com/networking/115691/look-up-heres-how-many-starlink-satellites-are-flying-over-you-right-now-and-its-just-the-beginning)). Hanging five to seven cutouts gives an authentic 1:5 schematic slice of Darwin's usable sky.
- **Satellites act as bent mirrors and laser relays, not cloud storage.** Websites and game servers do not sit inside the satellites. The serving satellite beams packets straight down to a licensed Australian Earth station ([BIRRR](https://birrraus.com/starlink-in-australia/)) connected to fibre PoPs in Perth, Brisbane, Sydney or Melbourne ([Starlink PoP Locations](https://starlink.com/support/article/45d1d256-171e-0f67-4895-5d248fa63b66)), or passes them sideways across space at up to 200 Gbit/s over optical inter-satellite lasers ([ESA eoPortal](https://www.eoportal.org/satellite-missions/starlink)) when distance or heavy Top End monsoon rain blocks a nearer gateway.
- **For network architecture, satellite changes the physical link, not the city's security boundary.** Residence 2 still runs `192.168.1.0/24` inside the house and reaches Cyber City from the untrusted **White** internet side (`203.0.113.0/24`), just like Residences 1 and 3. Better still, real residential Starlink places homes behind CGNAT ([BIRRR](https://birrraus.com/starlink-in-australia/)), which gives older students a crisp contrast with Residence 3 next door: because CGNAT shares public IPv4 addresses upstream, an ordinary port forward on Residence 2's router cannot expose a home camera directly to Shodan.

## Network topology

| Link | What carries it | Address or setting | Protected / seeded weakness? |
| :--- | :--- | :--- | :--- |
| Home devices to Residence 2 router | Home Wi-Fi / Ethernet | `192.168.1.0/24` private LAN | WPA2 Wi-Fi; NAT at the router; **no seeded weakness** |
| Rooftop Dishy to active LEO satellite | Ku-band phased-array radio (110° FOV) | Electronic beam steering to 1 overhead satellite at ~550 km | Encrypted satellite link over the air; **demonstrative only** |
| Satellite to neighbour satellite (when needed) | Optical inter-satellite laser link (ISL) | Near-infrared laser mesh in vacuum, up to 200 Gbit/s | Point-to-point optical beam in space; bypasses local rain or distance |
| Satellite to Australian gateway & PoP | Ka-band radio downlink to fibre | CGNAT (`100.64.0.0/10` in real life) emerging onto lab internet `203.0.113.12` | No inbound port forwarding through CGNAT; **no seeded weakness** |
| Lab internet to Cyber City | Wired Ethernet on the table | `203.0.113.0/24` into the city firewall | Filtered by the city firewall; **zero direct link to internal `10.x.x.0/24` VLANs** |

Residence 2 is already part of the three-home cluster outside the city network (`203.0.113.11`, `.12` and `.13` in `Zone Residences`). Residence 1 carries the front-door PIR motion sensor and Residence 3 carries the exposed camera, leaving Residence 2's corrugated roof completely free for the miniature dish. Nothing in the city's switch configuration changes.

## Features on the model

- Residence 2 built as an elevated Darwin tropical stilt house in 3 mm laser-cut MDF (`home2.jpeg`), flanked by laser-engraved palms placed clear of the roof's sky cone.
- A miniature rectangular Starlink dish (`18 x 12 mm`, compressed to 3x hero scale so visitors can spot it immediately) on an angled 3 mm MDF kickstand glued to the corrugated roof ridge.
- Five to seven two-piece 3 mm MDF Starlink LEO satellites (`170 mm` solar array sail slotted into a `112 mm` flat spacecraft chassis with zero glue) suspended from the ceiling along two diagonal orbital tracks tilted across the 3 m by 1.5 m board.
- Two `2.0 mm` laser-cut eyelets along the top edge of each solar sail, hung on twin drops of `0.25 mm` clear nylon monofilament so air-conditioning drafts cannot twist the satellites out of alignment.
- One taut clear or pale teal thread running from Residence 2's rooftop dish up to a single overhead cutout (`SAT-B`) to show that only one satellite serves the dish at any moment while its neighbours queue along the track.
- A small engraved gateway marker on the **White** internet edge of the board showing where the space hop rejoins terrestrial fibre (`203.0.113.0/24`).

## How it works

The demonstration follows four physical steps that school kids can trace with a finger from roof to ceiling and back to the board.

1. **Roof to sky without a motor.** A traditional outback satellite dish is a curved metal bowl bolted toward one fixed point above the equator. A [Starlink Standard Gen 3 dish](https://starlink.com/public-files/specification_sheet_standard.pdf) (`594 x 383 mm` in real life) sits flat on a fixed kickstand. Inside its flat white face, hundreds of tiny phased-array antenna elements shift their timing by fractions of a nanosecond to steer a focused radio beam across a 110-degree cone of sky with zero moving parts.
2. **Passing the baton every few minutes.** Because LEO satellites orbit at roughly 550 km instead of 35,786 km, each satellite stays above the dish's minimum look angle for only **1.6 to 4 minutes** depending on shell height ([PCMag Australia](https://au.pcmag.com/networking/115691/look-up-heres-how-many-starlink-satellites-are-flying-over-you-right-now-and-its-just-the-beginning)). Roughly 17 to 36 Starlink satellites sit inside a Darwin dish's cone at any moment, yet the dish talks to **one** serving satellite at a time (`SAT-B`) and switches electronically to the next (`SAT-C`) in milliseconds as `SAT-B` drops toward the Arafura or Barkly horizon.
3. **Space lasers or straight down to Australian fibre.** Once a packet reaches `SAT-B`, the satellite acts as a relay. If a licensed Australian Earth station ([BIRRR](https://birrraus.com/starlink-in-australia/)) is within direct view below, `SAT-B` sends the packet straight down on Ka-band radio into terrestrial fibre. If distance across northern Australia or a tropical downpour sits in the way, `SAT-B` shoots the packet sideways through vacuum via a 200 Gbit/s optical laser link ([ESA eoPortal](https://www.eoportal.org/satellite-missions/starlink)) to `SAT-E` further south, which drops it into a clear gateway wired to an Australian PoP ([Starlink PoP Locations](https://starlink.com/support/article/45d1d256-171e-0f67-4895-5d248fa63b66)).
4. **Entering Cyber City like any other member of the public.** Once on terrestrial fibre, Residence 2's traffic emerges on the model's untrusted internet range (`203.0.113.12`) behind NAT and CGNAT. If Jordan opens the university's public website from home, the request crosses the city firewall the exact same way a fibre or 5G home does.

## Trotec laser cutting and optional Raspberry Pi configuration

There is no PLC and no required microcontroller on this station. The physical build is a fast multi-cut Trotec Speedy 360 job (`cyber-city/assets/starlink-leo-trotec-batch.svg`), with an optional standalone LED chaser if you ever want moving light overhead.

### Trotec Speedy 360 batch layout (3 mm MDF)

| Part on `starlink-leo-trotec-batch.svg` | Real-world size | Model size (3 mm MDF) | Laser and assembly notes |
| :--- | :--- | :--- | :--- |
| Piece A: Solar array sail (x6) | ~12.8 m to 29 m wing ([McDowell](https://planet4589.org/astro/starsim/index.html); [KeepTrack](https://keeptrack.space/satellite-of-the-day/sotd-2026-11-22)) | `170 x 40 mm` (near 1:100 scale) | `#FF0000` outer cut and two `2.0 mm` top holes; `#000000` vector engrave for photovoltaic cell grid |
| Piece B: Flat spacecraft deck (x6) | `4.1 x 2.7 m` V2 Mini bus ([McDowell](https://planet4589.org/astro/starsim/index.html)) | `112 x 42 mm` | `3.0 x 21 mm` cross-slot presses onto Piece A at 90 degrees with zero PVA glue; circular phased-array rings engraved underneath |
| Rooftop Dishy + kickstand (x3) | `594 x 383 x 39.7 mm` ([Starlink Specs](https://starlink.com/public-files/specification_sheet_standard.pdf)) | `18 x 12 mm` (3x hero scale) | True 1:100 (`5.9 x 3.8 mm`) is too small to read; paint matte off-white with a dark grey rim |
| Kerf test strip (x1) | Workshop gauge | `90 x 26 mm` | Four test slots (`2.85`, `2.95`, `3.00`, `3.05 mm`); cut this strip first to verify press-fit tightness on CDU's 3 mm MDF stock |

### Optional Raspberry Pi configuration (if animating ceiling handoffs later)

| Device | Job | Set-up |
| :--- | :--- | :--- |
| Residence 2 travel router (already in `Zone Residences`) | Home Wi-Fi, `192.168.1.0/24` LAN, NAT to `203.0.113.12` | OpenWrt-based; no port forwards; unchanged from the Residences build |
| Pi Zero 2 WH (optional ceiling LED chaser, standalone) | Fades a single white/teal 3 mm LED smoothly from `SAT-B` to `SAT-C` to `SAT-D` every 20 seconds to show one-at-a-time handoff | Offline, no network needed; Python with [gpiozero](https://gpiozero.readthedocs.io) `PWMLED` on GPIO 17, 27 and 22, each through a 330 ohm resistor |

Commands students can run from inside Residence 2 (`192.168.1.0/24`) to inspect normal NAT routing without any attack tools, each with a plain-language comment:

```bash
# From a laptop connected to Residence 2's Wi-Fi:
# Measure round-trip time to Cyber City's public university web server across the internet hop.
# On real Starlink in Darwin, round-trip time to an Australian PoP is roughly 25 to 45 ms.
ping -c 4 203.0.113.1

# List every router hop from inside the 192.168.1.0/24 home LAN out to the internet side,
# showing the home router first and the upstream gateway next.
traceroute 203.0.113.1
```

## Hardware needed

| Item | Qty | For |
| :--- | :--- | :--- |
| 3 mm raw MDF sheet (top third of an `800 x 500 mm` sheet) | Part of 1 sheet | Six two-piece LEO satellites, three miniature rooftop Dishy kits (two spares), and kerf gauge |
| Matte acrylic paint (deep navy-slate, off-white, charcoal grey) | Small pots | Solar cell panels, spacecraft bus, and rooftop Dishy bezel |
| Clear `0.25 mm` nylon monofilament fishing line + ceiling hooks | 1 roll | Twin-drop non-spinning suspension for the 5 to 7 LEO satellites |
| Residence 2 travel router (already counted in `Zone Residences`) | Shared | Existing `192.168.1.0/24` to `203.0.113.12` home network |
| *Optional:* Pi Zero 2 WH, three 3 mm LEDs, three 330 ohm resistors, thin enamelled wire | Optional | Only if adding a slow ceiling LED handoff sequence later |

## Tools and what each one shows

| Tool | Use it to | What you see |
| :--- | :--- | :--- |
| Cyber City Starlink page (`/cyber-city/starlink-satellite/`) | Step handoffs, toggle 200 Gbit/s wet-season laser hops, and compare 550 km LEO against 35,786 km GEO | Why Dishy needs no motor, why only one satellite is active at once, and why low altitude cuts lag |
| [Satellitemap.space](https://satellitemap.space/constellation/starlink) or [Star Walk 2](https://starwalk.space/en/news/spacex-starlink-satellites-night-sky-visibility-guide) (in a browser, looking only) | Enter Darwin, NT and switch on live Home POV | Roughly 17 to 36 real Starlink satellites moving across Darwin's sky cone right now |
| Trotec Ruby + `starlink-leo-trotec-batch.svg` | Run the kerf gauge first, then batch-cut six satellites and rooftop dishes | How red hairline paths (`#FF0000`) and black engrave grids (`#000000`) turn flat 3 mm MDF into slot-fit space hardware |
| `ping` and `traceroute` (or Packet Tracer) | Compare a ~30 ms LEO hop with a simulated ~600 ms GEO link | Why orbit height shows up directly in round-trip milliseconds |
| Residence 2 vs Residence 3 router settings | Compare Residence 2 (behind CGNAT, no port forward) against Residence 3's exposed camera | Why CGNAT blocks unsolicited inbound connections from the internet by default |

## Key networking learning outcomes

After working through this station a student or school visitor can:

- Explain in plain language how a flat phased-array dish steers a radio beam across the sky without a motor.
- Explain why low Earth orbit (~550 km) gives much lower latency (~25 to 35 ms) than geostationary orbit (35,786 km, ~600 ms), and why low satellites must keep moving and handing off every few minutes.
- Explain why five to seven suspended cutouts represent the ~17 to 36 satellites inside a Darwin dish's sky cone while the house talks to only one satellite at a time.
- Trace a satellite packet back down to an Australian ground gateway and terrestrial fibre (or sideways across a 200 Gbit/s space laser when local gateways are out of reach).
- Explain why swapping a home's physical backhaul from fibre to satellite leaves its `192.168.1.0/24` LAN and Cyber City's **White** untrusted boundary unchanged.

## See it on the model

- Spot the tiny white rectangular dish on Residence 2's corrugated roof, set clear of the Darwin fan palms.
- Follow the single line up to `SAT-B` among the five to seven wooden satellites hanging from the ceiling, and point out which satellite catches the connection two minutes later.
- Follow the downlink back to the Australian gateway label on the **White** internet edge of the board (`203.0.113.0/24`), showing that satellites bounce traffic back into fibre rather than storing the internet in space.
- Open the companion web visualiser (`/cyber-city/starlink-satellite/`) and toggle **Compare Geostationary (35,786 km)** and **Wet-Season Laser Hop** while school visitors watch the diagram update.

## Safety and boundaries

This station has no offensive security exercise and never touches a live satellite terminal. Keep suspended 3 mm MDF cutouts light (~12 to 18 g each), hang each from two nylon drops well clear of walkways and projector beams, and if optional ceiling LEDs are wired to a Raspberry Pi later, shut down and unplug the Pi before wiring and fit a 330 ohm resistor in series with every LED.

## Sources used

- SpaceX / Starlink, [Standard Kit (Gen 3 / V4) Specifications PDF](https://starlink.com/public-files/specification_sheet_standard.pdf), panel dimensions (`594 x 383 x 39.7 mm`), electronic phased array, and 110-degree field of view.
- European Space Agency (ESA) eoPortal, [Starlink Satellite Constellation](https://www.eoportal.org/satellite-missions/starlink) (updated 6 May 2026), orbital shells (~540 to 570 km, 43 to 97.6 degree inclinations), 10,000+ active satellites milestone, 25 to 35 ms latency, and 200 Gbit/s Optical Inter-Satellite Laser Links (ISLs).
- PCMag Australia, [Look Up: Here's How Many Starlink Satellites Are Flying Over You Right Now](https://au.pcmag.com/networking/115691/look-up-heres-how-many-starlink-satellites-are-flying-over-you-right-now-and-its-just-the-beginning) (4 February 2026), Carlos Placido NCAT constellation counts (17 to 36 visible satellites inside a dish's sky cone at lower latitudes; 1.6 to 4 minute service window per satellite; 8 to 10 minute horizon-to-horizon pass).
- Better Internet for Rural, Regional & Remote Australia (BIRRR), [Starlink in Australia](https://birrraus.com/starlink-in-australia/) (updated July 2025) and [Starlink Point of Presence Locations](https://starlink.com/support/article/45d1d256-171e-0f67-4895-5d248fa63b66), Australian CGNAT addressing, licensed SpaceX Earth stations across Australia, and fibre handoff via NEXTDC (Perth, Brisbane, Sydney) and Equinix (Melbourne).
- Jonathan McDowell (Harvard-Smithsonian Center for Astrophysics), [Starlink Spacecraft Dimensions](https://planet4589.org/astro/starsim/index.html) and [KeepTrack V2 Mini Catalog](https://keeptrack.space/satellite-of-the-day/sotd-2026-11-22) (22 November 2026), V2 Mini flat bus (`4.1 x 2.7 m`) and deployed solar array span (`12.8 m` to `29 m`).
- Microburbs, [Every Satellite Above Australia](https://www.microburbs.com.au/insights/satellite-view) (13 November 2026) and [GadgetReview Orbital Density Analysis](https://www.gadgetreview.com/satellites-now-outnumber-the-stars-you-can-see-above-most-towns) (19 November 2026), ~11,182 working Starlinks globally and ~490 total satellites above equatorial/tropical horizons vs ~996 above Sydney.
- `Design/Cyber City technical manual.md` and `Zone Residences.pdf` in [Trotec Engraver and Cyber CI City Plan](https://gemini.google.com/notebook/581a8bb2-9ea3-456e-9e67-45c4d6e1221d) (22 November 2026), Residence 1 to 3 addressing (`192.168.1.0/24` behind NAT to `203.0.113.11-13`) and Trotec Speedy 360 3 mm MDF cut sheet rules (`simulations/Claude outputs/Gemini handoff - Cyber City model aesthetic.md`, 19 November 2026).
