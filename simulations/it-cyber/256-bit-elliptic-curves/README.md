# Are 256-bit Elliptic Curves Still Safe?

Page: `/simulations/it-cyber/256-bit-elliptic-curves/index.html`
Built 10 December 2026. Last changed 10 December 2026.

## What it teaches and for whom

A dated briefing on the December 2026 concern about 256-bit elliptic curve cryptography (P-256, Curve25519, X25519, Ed25519) and the part AI plays in finding cryptographic weaknesses. Written for adults who follow cyber security but are not cryptographers. It records the position at 10 December 2026 and will need updating as the story moves.

## What it covers

- **Summary** and a dated record of **what has been said, and by whom**, each entry labelled Official, Lab statement, Expert analysis, Press reporting, Industry action or Counterview.
- **Why the lack of published detail is not reassurance.** SD's direction, 10 December 2026: the page must not read as a debunking. Withheld detail is presented as deliberate, and the actions of those who have seen the findings are set out.
- **Terms used on this page.**
- **What an elliptic curve is, and the one rule it provides.** A 2D graph with three views: add two points (drag P and Q), double a point, and the same curve with the numbers wrapped at 17.
- **How elliptic curve cryptography works: an interactive model.** An isometric board (anatomy kit) with six steps: Key, Make a key, Try every count, Square-root search, Shortcuts, Why it matters.
- Why 256-bit curves were trusted; where AI speed and reasoning come in; larger curves and RSA-3072 as a stopgap; key exchange first, then signatures; what organisations are being asked to do (ASD first); key and message sizes; what is not known; standards and official statements; sources used.

Controls: step buttons, Back, Replay and Next under the board (44 px high), arrow keys on the board; tabs, drag, and arrow keys on the curve graph (Space flips a point to the other half of the curve); a light and dark view button top and bottom. Dark is the default. Animation loops inside a scene, stops when scrolled out of view, and shows the end state under reduced motion.

## What is real and what is invented

- The curve is real mathematics at toy size: y² = x³ + 2x + 2 with arithmetic wrapping at 17, base point G = (5, 1), 18 points plus the point at infinity. Every peg, hop, jump and step count is computed by `model.mjs`, which throws if anything is inconsistent.
- The figures for P-256, Curve25519 and P-384 are computed from their published group sizes (NIST SP 800-186, RFC 7748).
- The clinic in Katherine, the server, the browser and the secrets 13 and 7 are invented, and the page says so.
- The model draws no number for the December 2026 findings, because nothing about their method or cost is public.

## Sources

All sources, with dates and links, are listed in "Sources used" at the foot of the page. The New York Times article of 7 December 2026 is cited without a link (URL not found when the page was built).

Not verified when the page was built: the reference links were not click-tested; the NSA advisory PDF could not be opened and its content comes from quotations in secondary analyses; the RFC 9935 date; the ML-DSA sizes and the historical attacks named in the Shortcuts step were not re-checked against sources.

## How to edit the content

The page is generated. Do not hand-edit `index.html`; change the build files and rebuild. They are beside the repo in `ntworldink-LIVE/256-bit-elliptic-curves-build/`:

- `content.mjs`: all the text outside the two interactive figures, and every link (the `U` table at the top).
- `explainer.mjs`: the 2D curve graph and its words.
- `build.mjs`: the isometric board, its scenes and captions, the site chrome, the social tags, and the last-updated date (`UPDATED`).
- `model.mjs`: the curve arithmetic and every number the board shows.

To rebuild (Node 20.10 or later):

```
git clone https://github.com/wheresryan22/anatomy anatomy-repo
git -C anatomy-repo checkout 1482e8469b0a9e0d8cc18ea2740a01423d29ae80
node build.mjs anatomy-repo --site
```

This writes `site/index.html`; copy it over the page. The build writes the social tag block itself, so `tools/add-meta.js` does not need running afterwards.

Figure drawn with the open-source anatomy kit (github.com/wheresryan22/anatomy, MIT licence), commit 1482e8469b0a9e0d8cc18ea2740a01423d29ae80.
