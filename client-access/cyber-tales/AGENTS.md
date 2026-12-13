# AGENTS.md — The Book of Cyber Security Tales for Territory Adults

> **Series Title:** *The Book of Cyber Security Tales for Territory Adults*
> **Series Byline:** *sh\*t you should know but don’t*
> **Audience:** Northern Territory adults with a sense of humour.

This file keeps every AI session and contributor aligned when building or editing chapters 1–10 (and future additions) so the artwork, humour, character voices, and custom hand-drawn diagram engine stay 100% consistent across sessions.

---

## 1. Hosting & Licensing Rules

- **Target Hosting:** Deployed under **NTellWorldInk Client Access System**
  - Live deployed path in repo: `/Users/sallydavis/Desktop/Websites/ntworldink-LIVE/NTelligencya.github.io/client-access/cyber-tales/` (`https://ntworldink.com/client-access/cyber-tales/`).
  - Listed in `SKIP_DIRS` in `tools/build-index.js` and `tools/add-meta.js` (and every page carries `<meta name="robots" content="noindex,nofollow">`) so it stays unlisted from `sitemap.xml` and public site search while preserving bespoke per-chapter Open Graph cards.
  - Keep **all asset and module paths strictly relative** (`../styles/storybook.css`, `../engine/ink-wash.js`, `../assets/characters/...`) with **zero build step** so the folder drops cleanly into any subdomain or Client Access path.
- **100% Commercial-Safe & License-Free:**
  - Never import, copy, or bundle Tinycharts code (whose free tier prohibits commercial/courseware use).
  - Always use our custom from-scratch procedural engine in `engine/ink-wash.js` (spring-damped variable-pressure dip-pen `<path>` strokes, off-register watercolour washes, pen hatching, and verifiable state machines).

---

## 2. Character Voices & Language Rules (Non-Negotiable)

- **Language & Tone:**
  - Use blunt, coarse, biting adult comedy (`sh*t`, `bullsh*t`, `horse sh*t`, dry sarcasm).
  - **STRICTLY AVOID cliché Aussie slang** (`g'day`, `mate`, `bloke`, `righto`, `strewth`, `texta`, etc.). Sally adds her own local Northern Territory expressions later.
- **The Four Signature Characters:**
  1. **Plux (Masked Lapwing — Chief Misinformation Officer):**
     - Complete technical idiot. Wears a blank 2GB USB drive on a conference lanyard around his neck.
     - Always delivers the chapter's headline *Confidently Wrong Definition* plus 3–4 progressively dumber follow-up takes when the reader clicks *"Ask Plux to elaborate (bad idea) ↻"*.
  2. **Charles (Curlew — Insufferable Tech-Bro Realist):**
     - Full-of-himself egotist dressed like a tech bro: quilted puffer vest, smart sunglasses with red LED, hardware YubiKeys clipped visibly to his jeans belt loop.
     - Thinks he is smarter than everyone alive; finds explaining basic security physically exhausting (*"Painful."*, *"Kill me."*).
  3. **Cooper (Scrubfowl — Self-Absorbed Cabling Tradie):**
     - Dirty hi-vis vest, cable tester clipped to his hip, muddy steel-cap boots.
     - Knows **nothing** about software, cloud computing, encryption, or what happens inside a data centre—except that *he* pulled the Cat6A/fibre cable in 95% humidity and blames everything else on software people.
  4. **Todd (Cane Toad — Epically Annoying ChatGPT Evangelist):**
     - Round glasses, `#1 ChatGPT user NT` t-shirt, holding his smartphone in everyone's face.
     - Increasingly relies on ChatGPT for every decision in his life, cheerfully committing horrifying OPSEC mistakes in the process.

---

## 3. Standard Chapter Page Anatomy

Every chapter (`episodes/<slug>.html` + `episodes/<slug>-diagram.js` + `episodes/<slug>.check.mjs`) follows this three-act structure:

1. **Storybook Header:**
   - Breadcrumb (`← All 10 Tales`, `Chapter X of 10 · <Category>`, `Share this page` button).
   - Woodcut concept title (e.g. `BITCOIN`, `PASSWORD MANAGER`) + subtitle *The Book of Cyber Security Tales for Territory Adults* + gum-leaf SVG divider.
2. **Act I — Character Banter (`<section class="comic-stage">`):**
   - **Left:** Plux watercolour vignette (`plux-talking.png` or `plux.png`) + speech bubble with his bad definition + *"Ask Plux to elaborate (bad idea) ↻"* button.
   - **Right:** Foil character watercolour vignette (`charles-phone.png`, `charles.png`, `cooper.png`, or `todd.png`) + floating `.thought-cloud` + Reality Check speech bubble + cycling flex/rant button.
3. **Act II — Interactive Hand-Drawn SVG Diagram (`viewBox="0 0 960 560"`):**
   - **5 Torn Index-Card Tabs:**
     - **Tab 0 (`plux_myth`):** Always illustrates Plux's literal delusion with a tilted red **`100% BULLSH*T`** stamp (`data-goto="<step_1>"`).
     - **Tabs 1–4:** Walk step-by-step through how the concept actually works, including at least one interactive attack/mistake/cheat state!
   - **CRITICAL SVG CHARACTER RULE:**
     - **NEVER draw characters inside the SVG as circle smiley faces.**
     - Always call `DOODLES.characterPin(sk, cx, cy, who, quip)` which renders a **hand-drawn scalloped comic thought cloud** with the character's name inside and two trailing thought dots.
     - On Tab 0 (`plux_myth`), place Plux's thought cloud at bottom-left with the prompt:
       `← Click Plux’s dumb idea bubble (or anything else) to see him dig the hole further.`
   - **Statechart Rules Modal (`⚙ Why you can’t fake it (Rules)`):**
     - Populated automatically by `mountInteractiveDiagram` with a clickable hand-drawn state-machine SVG, 3 plain-English security rules, and collapsible Mermaid `stateDiagram-v2` source.
4. **Act III — Peanut Gallery, Survival Box & Footer:**
   - **Peanut Gallery (`.peanut-gallery`):** Cameo cards from the two characters not featured in Act I.
   - **Survival Box (`.takeaway-box`):** 3 blunt, practical takeaways (*"Sh\*t You Actually Need to Know"*).
   - **Chapter Pager & Botanical Footer:** `sh*t you should know but don’t` + page folio number.

---

## 4. The 10-Chapter Roadmap

| # | Slug | Concept | Plux's Confidently Wrong Definition | Foil | Status |
|---|------|---------|-------------------------------------|------|--------|
| 1 | `bitcoin` | **Bitcoin** | A very small gold coin for buying computer things on the internet. | Charles | **LIVE** |
| 2 | `password-manager` | **Password Manager** | A serious professional you hire to look after your passwords, like an accountant or solicitor. | Charles | **LIVE** |
| 3 | `browser-extension` | **Browser Extension** | Something you add to your browser so it fits better on a widescreen monitor. | Cooper | **LIVE** |
| 4 | `cloud-storage` | **Cloud Storage** | A weather-based system where your files are kept safely in the sky. | Cooper | **LIVE** |
| 5 | `vpn` | **VPN** | A Very Private Number that lets the internet know you would like to be left alone. | Charles | **LIVE** |
| 6 | `phishing` | **Phishing** | A relaxing online hobby where patient people wait for emails to bite. | Charles | **LIVE** |
| 7 | `two-factor-authentication` | **Two-Factor Authentication** | When two people have to agree that you are really you. | Charles | **LIVE** |
| 8 | `algorithm` | **Algorithm** | A small, invisible office worker inside the internet who decides what everybody sees. | Todd | **LIVE** |
| 9 | `cookies` | **Cookies** | Tiny snacks that websites hand out to keep your computer cheerful and obedient. | Cooper | **LIVE** |
| 10 | `qr-code` | **QR Code** | A mysterious square maze that phones enjoy looking at for reasons of their own. | Todd | **LIVE** |

---

## 5. Mandatory QA Checklist Before Finishing Any Chapter

1. **Update Registry & Pager:** Mark the chapter `'live'` in `data/episodes.js` and link the previous chapter's `"Up Next"` button to the new HTML file.
2. **Statechart Verification:** Write and run `node episodes/<slug>.check.mjs` to assert 100% state reachability, valid targets, and zero dead-end states.
3. **Visual Browser Check (`1280px` & responsive):**
   - Open the live page over `python3 -m http.server 8420` and click through **all 5 diagram tabs** + the **Rules modal**.
   - Verify **zero text overflow** past rounded card borders, **zero overlapping badges/seals**, and zero cliché Aussie slang.
