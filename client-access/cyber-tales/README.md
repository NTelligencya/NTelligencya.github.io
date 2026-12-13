# The Book of Cyber Security Tales for Territory Adults
*sh\*t you should know but don’t — Northern Territory Digital Literacy Series*

A lightweight, shareable, static HTML/SVG cybersecurity explainer website combining signature watercolour character illustrations (**Plux**, **Charles**, **Cooper**, and **Todd**) with a **100% custom, license-free hand-drawn Ink & Wash SVG diagram engine**.

## Why This Engine Is Commercial-Safe
Unlike Tinycharts (whose free tier restricts commercial/courseware use), every single line of code in `engine/ink-wash.js`, `styles/storybook.css`, and `episodes/` was authored from scratch using open mathematical techniques:
- **Spring-damped variable-pressure ink nibs**: Polylines are traced with second-order spring inertia, multi-harmonic hand tremor, corner overshoot, and variable nib width, rendered as crisp SVG `<path>` fills.
- **Off-register watercolour washes**: Colour fills are drawn slightly offset from the ink linework with organic turbulence displacement so diagrams match your storybook paintings.
- **Verifiable State-Machine Diagrams**: Each explainer is backed by an explicit state machine (`.check.mjs` + Mermaid `stateDiagram-v2` rules modal) with clickable comic quips that bounce and pop speech bubbles.

Safe to host on `ntworldink.com`, GitHub Pages, Netlify, Cloudflare Pages, or drop straight into courseware.

## Project Structure
- `AGENTS.md` — Series voice bible, character rules, SVG conventions, and extension playbook for adding Chapter 11+.
- `index.html` — Illustrated Series Hub featuring the cast lineup, character dossiers, and all 10 live chapters.
- `data/episodes.js` — Master registry of the 4 characters and 10 chapters.
- `engine/ink-wash.js` — Reusable procedural hand-drawn SVG diagram renderer & state-machine player.
- `styles/storybook.css` — Parchment sheet styling, woodcut typography, speech/thought bubbles, and responsive layout.
- `assets/characters/` — Watercolour character portraits & feathered parchment vignettes.
- `episodes/` — All 10 standalone shareable chapters (`bitcoin`, `password-manager`, `browser-extension`, `cloud-storage`, `vpn`, `phishing`, `two-factor-authentication`, `algorithm`, `cookies`, and `qr-code`), each paired with its `-diagram.js` module and `.check.mjs` reachability verifier.

## Local Preview
Because the pages use clean ES Modules (`<script type="module">`), preview them over any local HTTP server:
```bash
python3 -m http.server 8420
```
Then open `http://localhost:8420`.
