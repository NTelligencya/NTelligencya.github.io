# CLAUDE.md, NT World Ink: Workshops and Resources build plan

Master plan for two builds on ntworldink.com (repo NTelligencya.github.io), agreed with SD on 25 July 2026: the AI Special Topic Workshops catalogue (eleven 1-hour topics) and the Resources section (five category pages plus hub). Work happens over multiple sessions; update the status checkboxes here as pages are completed.

## House rules (apply to every page)

- Link the shared `styles.css`; never inline page-level style overrides.
- Australian English. No em-dashes anywhere, including ported text; replace with semicolon, comma or full stop.
- No invented citations, statistics or links. Only links from the source pages, links SD has vetted, or links verified in the research notes (see Reference material below). Keep full citations with statistics.
- Every image carries over from source pages; rewrite remote `https://shortcourses.brambling.cdu.edu.au/uploads/<file>` srcs to the local assets folder; match filenames case-insensitively and URL-decode.
- No topic-to-topic cross links. Brand link home, nav and footer are fine.
- Last-updated line at the foot of every page, above the footer.
- Footer credit on migrated course pages: "Course materials © Charles Darwin University".
- No sequential numbering of topics or resources in page markup or headings; SD reorders items freely.
- Workshop and resources pages are INDEXABLE (SD confirmed 25 July 2026): no noindex meta. They carry the small CDU copyright footer line (as on index.html footer-bottom: "Copyright © Charles Darwin University | TAFE ICT, Cyber Security & Digital | RTO Provider No: 0373 ..."), but nothing in the content restricting delivery to internal CDU settings; frame them as NT-centric special interest topics for a general audience. The existing /cdu-ai-staff/ pages keep their noindex as is.
- Old Part 1 / Part 2 splits existed only for the old host's size cap; recombine into single pages.

## Reference material

- Source pages: /Users/sallydavis/Desktop/Websites/CDU Training/ (downloaded from iCloud 25 July 2026; if reads fail with placeholder errors, ask SD to re-download in Finder).
- Research notes (agent-verified 25 July 2026): /Users/sallydavis/Desktop/Websites/CDU Training/migration-notes/
  - research-nt-ai-data.md; sources and verdict for the AI in the NT rebuild
  - research-global-ai-readiness-links.md; verified UNESCO RAM, Oxford Insights and OECD.AI links for the world tour topic
  - research-ai-benchmarks-landscape.md; full benchmark catalogue with statuses, links and papers
  - source-ai-literacy-scale-research.md; SD-commissioned report on the AILS scale (for the AI literacy topic)
  - source-12-levels-video-sources.md; SD's source list for the "12 Levels" video (for the philosophical futures topic)
  - how-australia-uses-claude-cleaned.md; SD's essay on the Anthropic Economic Index Australia report of 31 March 2026 (for the first half of the AI in the NT workshop)

## Front page changes (index.html)

- DONE 29 July 2026: "AI Special Topic Workshops" section built at the top of index.html (id="workshops", directly after the hero banner, above About and the library). Unnumbered app-card grid: one linked card per built workshop deck plus an unlinked "More topics on the way" wide card listing coming hook titles. When a new deck ships, add its card here and trim its topic from the coming-soon card.
- DONE 29 July 2026: Power Query demoted to second-last in the library (before "More to come"); course-num spans renumbered 01-08 in the new order (Excel Fundamentals now 01 and open-by-default).
- DONE 29 July 2026: "Workshops" nav link added (index.html "#workshops"; "/#workshops" on presentations/index.html, references/index.html and all live /resources/ pages) and to the index.html footer library column. The two workshop decks themselves have no site nav (deck chrome only), as designed.
- The existing /cdu-ai-staff/ section (eight migrated pages) stays as is; where a workshop topic overlaps (Agentic AI), the workshop page is the new build and /cdu-ai-staff/ is untouched.
- DONE 2 August 2026: four workshop cards added to the front-page workshops section (AI Bubble, Digital Equity, Cognitive Cost, Caring for Your Data) and their four topics trimmed from the "More topics on the way" card, which now lists: defining AI literacy, AI in the NT, watermarking, philosophical futures, agentic AI.
- DONE 2 August 2026 (second session): Defining AI Literacy card added to the workshops section; coming-soon card now lists only watermarking, philosophical futures and agentic AI (defining AI literacy shipped; AI in the NT dropped at SD's decision).
- DONE 30 July 2026: Course 08 "Power BI for Cyber Security: Build Your First SIEM Dashboard" added to the library accordion, built at /powerbi-siem/index.html as a single-page learner-facing course (SOC-flavoured, Parts A to K, stumbling-block callouts, DAX code blocks, facilitator notes section at the end) with the two synthetic datasets (soc_dataset1.xlsx, synthetic-windows-event-data.xlsx) as downloads in the same folder. "More to come" moved from 08 to 09; footer library column links the course. Source document: course-08-powerbi-siem-dashboard.md in SD's PowerBI Obsidian folder. Power BI Desktop download deliberately mentioned as text, not linked, pending an SD-vetted link.

## The eleven workshop topics

Each gets a page in /workshops/. Hook titles are for marketing (CDU social media, Darwin business hub); SD to approve or amend. Status: [ ] not started, [x] done.

### Global AI World Tour
- [x] Hook title: "Growing Up Digital: An AI World Tour" (built 29 July 2026 as a 20-slide AFTER DARK deck at /workshops/global-ai-world-tour/index.html, second of the eleven. Structure: readiness-vs-sentiment as the spine distinction (SD, 29 July 2026); UNESCO RAM explained with the Observatory hub link (unesco.org/ethics-ai/en/ram) instead of six separate country links (migration-notes research file was iCloud-evicted; hub covers all reports); six-country tour India/Bangladesh/Indonesia/Vietnam/Philippines/Thailand with RAM dates from this file; cultural slides (platforms, privacy-as-cultural-concept, rapid adoption without habits) adapted from the 7a/7b source pages; sentiment slides from Stanford AI Index 2026 ch9 (SD-supplied PDF) and Pew Oct 2025; Australian finale with three Anthropic "How Australia uses Claude" data slides (state-share bars, rebuilt diverging request-mix chart, sophistication stats 11.9yrs/3.38 autonomy/2.7hrs) plus the metadata-awareness lesson, NT kept low-key per SD; TPDi AI Agency Tool slide (techpolicy.au/aiagency, June 2026, 103 capabilities). The Gem-building halves of the source pages were deliberately left out; CDU-internal tooling. Linked from the front-page workshops section since 29 July 2026.)
- Sources: 7a/7b-ai-CDU-Global-Workshop Parts 1-2 AND 7a/7b-ai-Lunch-and-Learn-International-Students Parts 1-2 (two variants of "Understanding Digital Contexts"; merge into one page, best of both).
- Reframe as a world tour of how technology grows up in other cultures, aimed at opening eyes about the digital worlds NT migrant communities come from.
- Add vetted links (see research-global-ai-readiness-links.md): UNESCO AI Readiness Assessment (RAM) reports exist for all six countries (India Feb 2026, Bangladesh Nov 2025 draft-labelled PDF, Indonesia 2024, Vietnam Oct 2025, Philippines Nov 2025, Thailand June 2025). IMPORTANT: label them UNESCO reports, not OECD; the OECD has only reviewed Germany and Egypt. Optionally add Oxford Insights Government AI Readiness Index 2025 and OECD.AI country dashboards (five of six; none for Bangladesh).

### Defining AI Literacy
- [x] Hook title: "Beyond the Buzzword: What Does AI-Literate Actually Mean?" (built 2 August 2026 as a 20-slide AFTER DARK deck at /workshops/defining-ai-literacy/index.html. Structure: buzzword problem; a for-the-sceptics slide early (SD directive: no AI-promotion framing; using is a choice, understanding is the safety net, "you don't have to swim; you still want to read the signs"); digital literacy vs AI literacy distinction slide (SD directive) with the Carolus et al. critique as the scholarly anchor; four working dimensions from the source page; AILS slide (Wang, Rau & Yuan 2023, DOI linked) with four subscales; fine-print slide (no v2, alpha 0.83 not 0.92 with the Arabic-adaptation misattribution, self-report critique 3-of-16 from Lintner 2024, pre-genAI); successor-scales chips slide (MAILS to AILIS); Australian stakes stats (3% Deloitte, 84% TCA, 79% JSA, 200K jobs, 99% AIIA) and the FSO timeline + ASQA April 2025 floor-not-ceiling slide; Jordan's-letter story slide whose AI-disclosure notice pivots into the declaring-use section; then five slides from the NAIC guide "Being clear about AI-generated content" (November 2025, SD-supplied): spectrum, impact-x-involvement framework, three mechanisms, four worked examples, honest limits + 2024 deepfake offences; takeaways; keep exploring; sources. The NAIC section absorbs the ethics/declare-use angle after SD skipped the AI in the NT topic. Links used: SD-supplied ai.gov.au be-clear page, AILS DOI from the research note, FSO/ASQA/TCA roots from the source page; Lintner and Hobeika cited without URLs (no vetted links).)
- Source: 1h-ai-post-defining-ai-literacy-curriculum-beyond-buzzword.html
- Incorporate SD's commissioned research on the AI Literacy Scale (source-ai-literacy-scale-research.md): AILS still the most-cited generic scale, no v2, correct alpha is 0.83 not 0.92, successor scales (MAILS, SNAIL, GLAT etc.), self-report vs performance critique.
- NOTE 2 August 2026: the migration-notes folder on disk was found empty (only .DS_Store, last touched 27 July); SD supplied the research file and source page from her Obsidian research folder as chat uploads. If other research files are needed, ask SD rather than trusting migration-notes.

### AI in the Northern Territory
- SKIPPED (SD, 2 August 2026): SD won't deliver this one ("dry topic") and dropped it from the catalogue; its ethics-of-declaring-use angle was folded into the Defining AI Literacy deck via the NAIC transparency guide instead. Removed from the front-page coming-soon card the same day. The research below stays valid if the topic is ever revived.
- Hook title was: "AI North of the Berrimah Line: What's Really Happening in the Territory"
- Sources: 1f-ai-training-nt-industry.html PLUS SD's essay how-australia-uses-claude-cleaned.md (migration-notes).
- Two-half structure (SD, 25 July 2026): first 30 minutes Australia-wide, built from the Anthropic Economic Index report (31 Mar 2026) via SD's essay (AUI 4.1, seventh per capita globally; NSW+VIC = 68% of national usage; adoption follows knowledge work, not wealth); second 30 minutes NT on its own.
- NT half, data assessment done (research-nt-ai-data.md): verdict is viable. Spine: NT Gov AI Policy and Assurance Framework (Feb/June 2026) plus the fuel-price AI Australian first (June 2026); the Darwin AI infrastructure arc (DJSC cable 2023, NEXTDC D1 2024, Beetaloo Digital $40bn announcement 22 July 2026); Drumbeat AI ear health award winner (Aug 2025) paired with Mapping the Digital Gap 2025. Honest framing: big infrastructure and government moves, low measured adoption (NT AUI 0.12, lowest in Australia; the essay's paradox is the hinge between the two halves). Gaps: no NT mining/tourism AI stories; use national data where needed and say so.

### Digital Watermarking and Content Provenance
- [x] Built as "Can you tell if it's AI? Watermarking explained" at /presentations/ai-watermarking-explained/ (interactive-walkthrough-deck pattern, shipped 21 August 2026; companion course page at /cdu-teaching-staff/ai-watermarking-and-provenance.html). Front-page workshops card since 21 August 2026 (a duplicate card from 20 August was removed 30 August 2026).
- DONE 30 August 2026: Module 06 "Try it yourself: the watermark playground" added at the end of the deck (5 parts, 29 parts total). Three-panel playground modelled on the public LLM Watermarking Playground demo but with no in-browser model: a stand-in template model with two passages (a choice-rich Darwin wet-season description, and the CDU early history restating the Wikipedia facts as the low-entropy case), modes None / Hard / Soft with gamma, delta, context width h and key, token colouring by green and red list, the paper's Equation 3 z-score and one-sided p-value with the z = 4 threshold, a wrong-key demonstration, a "count repeated pairs once" option, and a Paraphrase button that re-chooses a quarter of the choice points unmarked. SD's CDU Wikipedia history paragraph is the pre-loaded human control text. Measured in testing: human text z about -1.5; wet-season Hard z about 7.7 (always detected), Soft delta 2 about 5.1, delta 1 about 3.0; CDU history Hard about 2.1 (weak signal, never detected, by design); wrong key about 0. Deep links: #playground or #m6 open the module directly; digit key 6; module 5 closer links to it. Readability gate for the new module: Grade 4.0, all sentences under 35 words. Cards on index.html, presentations/index.html and the course page updated to 6 modules and mention the playground. Search index not regenerated (no new pages).
- DONE 16 September 2026: course page /cdu-teaching-staff/ai-watermarking-and-provenance.html rebuilt as the presenter's scroll-through page, ending at the playground. Folded in the deck's substantive content (Article 50(2) text with the carve-out highlighted, rollout timeline, Taboo analogy, worked z-score number, code low-entropy example, humaniser cycle, Pangram/Jabarian/Narayanan detection-at-scale list) and reuses the deck's three exhibits by absolute path. New: a plain-language unpacking of "signed metadata" (metadata = label, manifest = record, signed = seal; medicine-bottle tamper band analogy) with an SVG "what happens to the seal" figure, SD's screenshots of contentcredentials.org (full page plus a crop of the penguin credential panel) and claude.com/check-files as exhibits (exhibit-*.jpg/.webp in the folder); a "who is marking what, and who can check" provider table; a marking-office callout (no one at CDU can run a text watermark check; Turnitin-style scores are stylistic detectors); the three EC links (Article 50 service desk, Code of Practice, EU icons) and the Anthropic help article, all target=_blank. Research refresh (16 Sept 2026): Anthropic disclosed on 14 Aug 2026 that Claude uses Google's SynthID-Text method (not an undisclosed scheme); marking is on supported models only (help article names Fable 5.1 and Mythos 5.1, older models being added); global because Anthropic has no durable way to scope by region; text detector API is private preview for eligible orgs incl. educational organisations; free file checker at claude.com/check-files (also /check-content). Final Code of Practice 10 June 2026; ~190 signatories by 31 July incl. Anthropic, Google, Meta, Microsoft, OpenAI, Mistral; Google SynthID partners Apple, ElevenLabs, Kakao, NVIDIA, OpenAI (24 July); EU icons page 10 Aug; Art 99(4) fines EUR 15m / 3 per cent; transition to 2 Dec 2026 for systems already on the market; only Anthropic and Google publicly confirm text marking; OpenAI text mark not confirmed. New academic source: Nemecek, Chaudhary and Ayday, arXiv 2609.09604, 9 Sept 2026 (unverifiability; code detection near chance). The "Two claims left out on purpose" drafting callout was removed from the page and the matching "Deliberately not used" sentence from the deck's Module 05 sources. Deck text edited for accuracy only (five sentences about the "undisclosed" scheme and the worldwide-default claim); interactive elements untouched. Search index not regenerated (no new pages).
- Original hook title: "Real or AI? How Watermarks and Detectors Actually Work"
- Source: 3-ai-post-image-digital-watermarking-content-provenance.html
- Content needs updating: add Google SynthID, Meta provenance initiatives (Stable Signature, C2PA involvement), and extend beyond images to text detection: Pangram.ai and how AI text detection works. Research current state before writing; SD to vet any new links.

### Philosophical Futures
- [ ] Hook title: "Twelve Endings: The Possible Futures of AI"
- Source: 3-ai-post-philosophy-speculative-futures.html
- Embed the video "MIT Explains the 12 Possible Endings for AI" (30 March 2026): https://www.youtube.com/watch?v=FLcrvMfHUJM (SD-vetted). Source list for its claims is in source-12-levels-video-sources.md; use for any cited claims on the page (Tegmark's Life 3.0 twelve scenarios framing).

### The AI Bubble
- [x] Hook title: "Bubble Trouble: Making Sense of the AI Economy" (built 2 August 2026 as a 17-slide AFTER DARK deck at /workshops/ai-bubble/index.html. Structure: wicked-problem frame; scale stats ($400B capex, ~80% of US market gains, Apollo-every-ten-months) and OpenAI's books ($13B projected revenue vs $13.5B H1 2025 loss, 498 unicorns); circular financing with the Goldman Sachs 2025 quote; the four dimensions (economic, geopolitical with TSMC/NVIDIA/ASML choke points and DeepSeek, information with the Three Ps, military with the RAND and Beyond the Horizon material); competing-incentives slide (who benefits from inflating/deflating); feedback loops; insider quotes slide (Altman, Pichai, Dimon, AFR September 2025); dot-com parallel; five NT implications from the 2024 Copilot trial and critical minerals. Source page has no external links, so the Sources slide names sources without URLs; figures labelled as a late-2025 snapshot.)
- Source: 3-ai-post-bubble-panic-wicked-problem.html (the public version; the internal NT Brambling variant stays behind).

### Digital Equity and AI Subscription Costs
- [x] Hook title: "The Price of Thinking: AI Subscriptions and the New Digital Divide" (built 2 August 2026 as a 14-slide AFTER DARK deck at /workshops/digital-equity/index.html. Structure: three-divides framing; access gap stats (27% of US colleges, cost the #1 barrier per Inside Higher Ed 2025); enterprise cost stats ($60 ChatGPT Enterprise, $42.50-$87 Copilot, $255K-$522K for 500 users); pooling strategies (Internet2 NET+, means-tested access); the COVID human-support lesson; learning modes (Study Mode, Guided Learning, Claude for Education) plus their catches; SOLAx story slide and an NT-lessons slide; four equity dimensions; discussion slide on AI as a basic academic resource. All source-page links carried to the Sources slide; prices flagged as 2025-current.)
- Source: 3-ai-post-digital-equity-costs.html

### The Cognitive Cost of AI
- [x] Hook title: "Your Brain on Autocomplete: Why Writing Still Matters" (built 2 August 2026 as a 15-slide AFTER DARK deck at /workshops/cognitive-cost/index.html. Structure: 86-92% adoption and "cognitive debt"; the debate stated fairly (evolution vs erosion cards); writing-as-brain-gym and the 18-25 window; MIT study stats (83.3% recall, 68.9% lazier, 27.7% decisions) with homogenisation; then the history arc: pragmatic origins (grain, Assyrian trade), Hammurabi + ostraca, scribal elite stats (<5%/<7%/years), Maya-books warning story, Sin-eribam complaint as a msgbox story slide; traffic-light system + assessment alternatives; personal strategies. NOTE: the source page's four academic links looked unreliable (one sagepub DOI is a visibly fake placeholder), so the Sources slide names the MIT study and other material WITHOUT URLs; if SD vets real links, add them.)
- Source: 3-ai-post-cognitive-cost-ai-writing.html

### Caring for Your Data in AI Tools
- [x] Hook title: "Where Does Your Chat Go? Taking Care of Your Data in AI Tools" (built 2 August 2026 as a 16-slide AFTER DARK deck at /workshops/caring-for-your-data/index.html. Structure: the knowledge gap; surveillance capitalism (Zuboff's three steps, Chopra quote); Cambridge Analytica story slide + reckoning stats ($5B FTC, $725M settlement, May 2018 bankruptcy/GDPR); the intimacy problem and cross-border flows; context vs memory vs training; what "train our models" means; the four-step settings audit; platform-by-platform across two slides (ChatGPT, Claude, Gemini / Copilot, Perplexity, Grok) with an explicit "as checked late 2025, verify against current interface" caveat on-slide; before-you-type checklist; never-enter list; APPs 1/6/8/11 + NT Information Act slide. The source page's Claude Project (AI Privacy & Terms Evaluator, with full project instructions and example output) was deliberately LEFT OUT of the deck; too long for slides. SD to decide whether it becomes a /resources/ page or downloadable later. CURRENCY FLAG: platform settings are as at late 2025 and Claude's five-year retention line reflects Sept 2025 policy; worth an SD review before first delivery.)
- Source: 3-ai-post-data-privacy-settings-guide.html (large page, 106kb; settings screenshots may need currency check).

### Agentic AI and Context Engineering (intermediate)
- [ ] Hook title: "Handing AI the Keys: Agents, Your Files, and What Really Leaves Your Computer"
- Sources: 1d-ai-training-agentic-ai.html integrated with 3-ai-post-context-engineering.html; draw on 1d-ai-training-vibe-coding.html for the vibe-coding angle.
- One-hour intermediate intro. Focus: bringing the AI to your files rather than the files to the AI; security risks; vibe coding; and demystifying "your data stays on your computer", which is only partially true because whatever the AI reads leaves your computer to be processed.
- Also produce an explainer version under /presentations/ (SD flagged this as a terrific presentations-tab candidate).

### AI Benchmarks (the "Which AI is best?" topic)
- [x] Hook title: "Which AI Is Best? Reading the Scoreboard Like a Pro" (workshop built 28 July 2026 as a browser slide deck at /workshops/which-ai-is-best/index.html, AFTER DARK scaffold shared with the presentations decks; the /resources/ai-benchmarks.html page links it via a "Start here" callout. First workshop page of the eleven; not yet linked from the front page, which waits per build order. Revised same day to 23 slides at SD's request: deck foot now carries the site logo mark; two everyday-user slides up front (illustrative neck-and-neck chart of Claude/ChatGPT/Gemini/Grok/DeepSeek/Kimi/Copilot with the Arena top-ten ~22-point spread cited, and a three-myths slide: ChatGPT-is-best, free-tier-is-flagship, rankings-are-settled); a case-study slide after wrapper apps summarising Christophe's May 2026 fake-ChatGPT sponsored-ads investigation; and a click-to-play finale slide embedding that video, youtube.com/watch?v=uuNCPmd6yU0, SD-vetted. Also added at SD's request: a Turing test slide for non-computer-scientists (imitation game; quietly broken by 2023: 1.5M-player game picked bots only 60% of the time while GPT-4 scored as little as 3% on ConceptARC puzzles humans solve at ~91%) linking the SD-vetted Nature feature of 27 July 2023, nature.com/articles/d41586-023-02361-7, plus a six-term jargon slide (AGI contested, Elo not an acronym, HLE, spatial reasoning, chain of thought, context window); both sit between "the question" and "what a benchmark is".)
- New build, no single source page. Full landscape in research-ai-benchmarks-landscape.md; the ~22-benchmark shortlist (that file's final section) is APPROVED by SD (25 July 2026). Leave out IMO 2026 AI results (unconfirmed at time of research).
- Two outputs: the workshop page in /workshops/ AND the AI Benchmarks resource page in /resources/ (below). Workshop unpacks: why "which AI is best" has no static answer; jagged capability; benchmark saturation (months, not years); vendor-reported vs independent scores; and how to spot wrapper apps that repackage non-premium models under the hood versus frontier proprietary AI; a wrapper never publishes independent benchmark results.
- Verified corrections to fold in: "Exploit bench" is ExploitBench (Carnegie Mellon, May 2026, Chrome V8 exploitation ladder; real but only ~10 weeks old); LMArena rebranded to Arena at arena.ai (28 Jan 2026); Artificial Analysis is on Intelligence Index v4.1.

## Resources section

Structure: /resources/index.html hub with a card per category, plus one page per category. Nav tab "Resources". Plain commented HTML resource cards with a copy-paste template block at the top of each category file; no JSON or JS rendering. Every resource card: title, source or author, date (or "date unavailable"), one-to-two sentence annotation, link. Categories are unnumbered so SD can reorder.

- [x] /resources/index.html (hub) (built 25 July 2026; includes a non-linked "In planning" card for AI Benchmarks)
- [x] Videos and Podcasts; source: 1-ai-resources-videos.html (built 25 July 2026; embeds converted to YouTube watch links in the standard card format)
- [ ] Articles and Papers; source: 1-ai-resources-articles.html (built 25 July 2026). REMOVED 27 July 2026 as outdated, to be rebuilt another day. The page is now a redirect stub to /resources/ and its hub card is gone; the original is preserved in git commit 48a33e6. WildChat Visualiser and the Content Authenticity Initiative were carried into the References library before removal.
- [x] Websites and Tools; source: 1-ai-resources-websites.html (built 25 July 2026). SUPERSEDED 27 July 2026 by the filterable References library at /references/ (see its own section below). Its ~50 curated resources were merged into the tool; /resources/websites-and-tools.html now redirects to /references/, reached from the unchanged "Websites & Tools" card on the hub.
- [x] Legislation and Guidelines; source: 1-ai-resources-legislation.html. MUST link to the Australian AI legislation presentation at /presentations/australias-ai-laws-explained/. (built 25 July 2026; links via a "Start here" callout)
- [x] AI Benchmarks; new build from research-ai-benchmarks-landscape.md (shortlist approved 25 July 2026). Each entry: benchmark link, release paper link, abstract-style description, status flag (watch / nearing saturation / retired-historical). (built 28 July 2026 at /resources/ai-benchmarks.html; hub card now links to it; combined cards used for ARC-AGI 2+3, MMLU+MMLU-Pro, AIME+MATH; NIAH card unlinked, no vetted link)
- [x] CLAUDE.md inside /resources/ documenting the card format and house rules for adding a resource (SD adds roughly one per week and is picky; no unvetted links). (written 25 July 2026)
- [x] "add-resource" skill for SD: takes a URL, drafts the annotation, inserts the card in the right category for approval. Delivered as a .skill file for SD to save. (delivered 25 July 2026)

## References library (/references/)

Added 27 July 2026. A filterable, searchable reference index that replaces the old Websites and Tools resource page. It is reached from the "Websites & Tools" card on the /resources/ hub; there is no separate top-nav item. It is indexable.

This is a DELIBERATE EXCEPTION to the /resources/ house rules above (approved by SD, 27 July 2026): it is JavaScript-rendered and carries its own page CSS, because it needs live search, category filtering, A-to-Z sorting and copy-to-clipboard for grab-and-email use in workshops, which the static card format cannot provide. Do not "fix" it to match the card rules.

Files:
- `/references/index.html`; site chrome (shared `styles.css`, header, breadcrumb, masthead, CDU footer) plus the tool markup.
- `/references/references.css`; page-specific styles, built on the `styles.css` design tokens.
- `/references/references.js`; the data and the render/filter/sort/copy logic.

Single source of truth: the `DATA` array at the top of `/references/references.js`. Each entry is one object:

```js
{t: "Resource title", d: "One-line note.", u: "https://clean-url", c: "Category"}
```

Category `c` must be exactly one of the seven strings in the `CATS` array: "AI info", "AI tools", "AI Security", "Basic Digital Literacy", "Cyber Security", "Datasets & repos", "Other". The entry total, the per-category counts and the filter chips are all derived from `DATA` at page load; nothing else needs editing.

To add a resource: add one object to the `DATA` array. Order does not matter (the page sorts by title), so paste it anywhere. Australian English, no em-dashes, no emoji, as everywhere on the site. NOTE: the "add-resource" skill is for the /resources/ card pages, not this tool; References entries are added by hand in `references.js`.

History: the merged content from the old Websites and Tools page, and the retired Articles and Papers page, are preserved in git commit 48a33e6. The old URLs `/resources/websites-and-tools.html` and `/resources/articles-and-papers.html` now serve redirect stubs.

## Flashcards (/flashcards/)

Added 8 August 2026 from the `design_handoff_flashcards` bundle. Terminology sets that can be drilled as flashcards or read as a searchable glossary. Three page types: the catalogue at `/flashcards/`, a study player at `/flashcards/<slug>/`, and the same set as an A-to-Z glossary at `/flashcards/<slug>/list/`. The list view is the only one a search engine can index, since the player draws one card at a time from JSON.

This is a THIRD deliberate exception to the no-page-CSS-or-JS house rule, alongside `/references/` and `/index/`, and is built the same way: shared `styles.css` for the chrome, one page CSS file, one page JS file. Everything else applies as usual; Australian English, no em-dashes, indexable, last-updated line, CDU copyright footer.

Files: `flashcards/index.html`, `flashcards/flashcards.css`, `flashcards/flashcards.js`, `flashcards/convert.js` (CSV to JSON), `flashcards/gen-pages.js` (writes the player and list pages), `flashcards/sets/` (the manifest, the editable CSVs and the generated JSON). Full maintenance notes are in `flashcards/CLAUDE.md`. SD has a `flashcard-set` skill for adding a set from a CSV dropped in `~/Desktop/Flashcards_data/`.

Three sets are live: Microsoft Security and Copilot Governance (80 cards, from SD's NotebookLM export), ISM Abbreviations (106) and ISM Cyber Security Terms (248), both extracted from the ASD Information Security Manual terminology PDF of June 2026 and republished under CC BY 4.0 with the attribution line on each list view. One more sits in the manifest with `ready: false` and no data yet: `networking`, which needs a content decision from SD about which terms belong. A set with `ready: false` stays out of the catalogue, so nothing links to a page that does not exist. The `tech-words` and `excel-words` sets were dropped on 8 August 2026 at SD's decision, so the two plain-English glossary pages get no cross-link callout.

SD's decisions, 8 August 2026: no round splitting, so each set is one deck however long it is (progress is kept, so a long set can be left and resumed); only the three cyber security sets, with tech-words and excel-words dropped; and, after testing the live pages, the player's answer buttons relabelled "Again later" and "Got it" with forward arrows plus a post-flip hint, because the first wording did not make it obvious how to reach the next card.

Wiring: a "Flashcards" nav item after "Resources" on the eight pages whose nav carries a Resources link, added by the idempotent `tools/add-flashcards-nav.js`; a footer library link on `index.html`; and a new `Flashcards` type in `tools/build-index.js` and `index/site-index.js`, so the seven pages appear in site search, `/index/` and `sitemap.xml`. There are no cross-links from the two plain-English glossary pages, since those sets were dropped.

## Build order (suggested; SD may reshuffle)

- DONE 25 July 2026: Session A, resources scaffolding (hub, four migrated category pages, resources CLAUDE.md, nav "Resources" links, add-resource skill delivered).
- DONE 28 July 2026: Session B, AI Benchmarks resource page (/resources/ai-benchmarks.html) built and linked from the hub, plus the benchmarks workshop as a browser slide deck at /workshops/which-ai-is-best/ (SD's call, 28 July 2026: workshop pages use the presentations deck format, AFTER DARK scaffold, not static content pages). The resource page's "Start here" callout is currently the deck's only inbound link.
- DONE 29 July 2026: Global AI World Tour workshop deck (/workshops/global-ai-world-tour/), built ahead of order at SD's request.
- DONE 2 August 2026: Session D, all four no-new-research workshop decks (AI Bubble at /workshops/ai-bubble/, Digital Equity at /workshops/digital-equity/, Cognitive Cost at /workshops/cognitive-cost/, Caring for Your Data at /workshops/caring-for-your-data/), plus their four front-page cards and the coming-soon trim. Six of eleven workshops now built.
- DONE 2 August 2026 (second session): Defining AI Literacy deck (/workshops/defining-ai-literacy/, 20 slides) with the NAIC declaring-use section folded in; AI in the NT topic dropped at SD's decision. Seven of the ten remaining topics now built.
- DONE 8 August 2026 (other sessions): two presentations added, "Are you a robot? CAPTCHAs explained" at /presentations/captchas-explained/ and "How email works" at /presentations/how-email-works/, both linked from /presentations/index.html; the flashcards section at /flashcards/ (see its own section above and its own CLAUDE.md); and the brand assets under /assets/brand/ (see below).
- DONE 22 August 2026: Cognitive Uploading walkthrough deck at /presentations/cognitive-uploading/ (interactive-walkthrough-deck pattern, 4 modules, 22 parts; note the skill's "beats" are now called "parts" per SD, and the "Myth we'll unpick" opener pattern is retired in favour of a plain focus chip). Covers Gemini Notebook (renamed from NotebookLM 16 July 2026), source grounding, Steven Johnson's cognitive uploading essay (Adjacent Possible, 2 June 2026), the offloading objection (Risko and Gilbert 2016; Gerlich 2025), and Sen/Workiewicz/Puranam, Strategy Science 2026 (LLM high recall low precision vs human high precision low recall). Card added to /presentations/index.html (hero-keyboard-closeup art). Palette is the sanctioned teal set plus a steel-blue secondary (#4b85a9) per SD's request to echo workshops/caring-for-your-data. Built for the CDU teaching-staff course's Cognitive outsourcing section (Track 2, see the workshop folder's CLAUDE.md); that section page will link it when built. Readability gate passed at Grade 7.1; Playwright drive-through clean. Dropped as unverifiable: the "Ferrari in a school zone" line (not Forte's) and Johnson's claimed refusal to publish AI-written books (not in the essay). Search index NOT yet regenerated (run node tools/build-index.js --sync --dates-from-git).
- DONE 21 August 2026: Watermarking, as the /presentations/ai-watermarking-explained/ walkthrough deck (playground module added 30 August 2026; see the topic entry above).
- NEXT: Philosophical Futures (video embed + source list ready), Agentic AI (plus its /presentations/ explainer version).

## Approvals log

All approved by SD on 25 July 2026: the eleven hook titles; the benchmark shortlist (with IMO 2026 AI results left out); workshop pages indexable with the small CDU copyright footer and no internal-CDU framing; UNESCO (not OECD) labelling for the world tour readiness reports.

Awaiting SD (from 2 August 2026): review the Caring for Your Data platform-settings slides for currency (source data is late 2025); optionally supply vetted links for the MIT "Your Brain on ChatGPT" study and related research on the Cognitive Cost sources slide (source page's academic links looked unreliable, so none were carried over); decide whether the AI Privacy & Terms Evaluator Claude Project from the data-privacy source page should become a resource somewhere.


## Brand assets (/assets/brand/)

Added 8 August 2026. The ornate NT cover mark, cut into usable files, with full notes in `assets/brand/README.md`: which file to use where, minimum sizes, clear space, the resolution ceiling, and the colours.

The short version for anyone building a page: this is the **cover mark**, for the top of a printed deck, a social card or a title slide, and it needs at least 120 pixels. It is **not** the site mark. The header and the favicon keep the CSS star in `styles.css` (`.brand-mark`), which stays legible at 16 pixels. Do not swap one for the other.

### Social card and icons

Built 8 August 2026 from these files. `assets/brand/ntwi-social-card.png` is the 1200 by 630 card every page shares: a centred composition, the lockup over the tagline, then the three subjects and the domain, on the site's near-black ground with a symmetrical teal glow. The source is `tools/social-card/social-card.html`, rendered to a PNG rather than retouched, with its own README covering how to render it and what the card must keep. The first cut was left-weighted and read as dead space at thumbnail size; link previews are small, so check any change at about a fifth of full size before committing it.

The icons follow the README's rule that the site mark is the CSS star, not the ornate mark: `favicon.svg` redraws `.brand-mark` with slightly heavier strokes so it survives at 16 pixels, with `favicon-32.png` as a fallback and `apple-touch-icon.png` at 180 pixels on a solid dark ground.

`tools/add-meta.js` writes the Open Graph and Twitter tags, the canonical URL and the icon links into all 166 pages, decks included, in a marked block it rewrites on each run. Titles come from `search-index.json`, so a title shortened in `index-meta.json` is the one that shows when a link is shared.

One card serves every page. Per-section cards would need one image per section and a change to `CARD` in the script.

Platforms cache link previews, so a page shared before the tags went live keeps showing the old blank preview until it is scraped again. Adding a query string such as `?v=2` to the URL is the quick way to check the current state.

Still outstanding: 44 pages have no `<meta name="description">` and fall back to the site default, so they all share the same preview text. Most are simulation tools. `node tools/add-meta.js --dry-run` lists them.


## Findability: search, site index, and the generated index and sitemap

Built 8 August 2026. Site search in the shared header, a site index page at `/index/`, and `sitemap.xml`. All three are driven by one generated file, `search-index.json`, currently 165 entries.

### After adding, moving or renaming any page

Run both of these from the repo root, then commit the regenerated files together with the page changes:

- `node tools/build-index.js --sync` rewrites `search-index.json` and `sitemap.xml`, and adds a stub to `tools/index-meta.json` for anything it has not seen before. Published dates come from git by default; there is a `--no-git-dates` switch, and using it leaves most pages undated
- `node tools/add-search.js` adds the search field and the Index nav link to any new page carrying `<header class="site">`
- `node tools/add-meta.js` writes the social preview tags and icon links into every page's `<head>`. Run it after the index build, since it takes its titles from `search-index.json`

Both are idempotent, so running them when nothing has changed does no harm. The build prints a report: pages indexed, how many are hidden, the breakdown by type, and a list of any page with no published date. A page with no date cannot appear in a recently-published list, and an uncommitted page has no date until it is committed.

`search-index.json` and `sitemap.xml` must be committed. GitHub Pages has no build step, so they are checked-in artefacts; leave them out of a commit and the site search keeps serving the previous list.

### The pieces

`tools/build-index.js` walks the repo, reads each page's `<title>` and `noindex` state, derives section, type and a fallback topic from the path, and merges the hand-maintained values. Zero dependencies. Full notes in `tools/README.md`.

`tools/index-meta.json` holds everything the script cannot work out by reading a page, keyed by URL. Any of `title`, `section`, `type`, `topic`, `published` and `hidden` can be set; anything absent is derived. The script reads this file and never writes over it, so hand-set values survive regeneration.

`search.js` at the repo root injects the field into `header.site` and filters the index in the browser. Styles are in `styles.css` section 24, including the `.idx-pill` classes shared with the index page.

`/index/` is the human-readable site map, and a documented exception to the no-JS house rule alongside `/references/` and `/flashcards/`: shared `styles.css` for the chrome, `site-index.css` for the page, `site-index.js` for the data and filtering.

### Correcting an entry

Fix it in `tools/index-meta.json`, never by special-casing the script. Use a `title` override when a page's own `<title>` is longer than it should read in a search result, and a `type` override for pages that sit oddly in their folder, such as the plain-English glossaries inside course folders, which are Resources rather than Lessons.

Topics are a fixed list of sixteen, in `TOPICS` in `tools/build-index.js`. The per-folder topic defaults in the same file are a starting point, not a judgement; correct them per page in `index-meta.json`.

### Adding a new content type or section

Flashcards, added 8 August 2026, is the worked example. A new type needs four edits, and all four are one-liners:

- a rule in `RULES` in `tools/build-index.js`, giving the path prefix its section, type and fallback topic
- the type name in `TYPES` in the same file, or the build reports it as unknown
- the chip in `CHIPS` in `index/site-index.js`
- the group in `GROUPS` in the same file, or the pages are indexed but never drawn on `/index/`

A new section that reuses an existing type needs only the first of these.

### Client areas

Decided with SD on 8 August 2026: findable in the site's own search and index, marked with a "hidden" pill, and kept reasonably out of search engines by four measures working together. Every page under `/cdu-ai-staff/`, `/alice-springs-arn/` and `/roper-gulf/` carries `noindex,nofollow`; `/roper-gulf/` had none and was given them that day. They are excluded from `sitemap.xml`. `robots.txt` disallows `/search-index.json`, which does not affect the site's own search, because robots.txt governs crawlers and not browsers. Links to hidden pages carry `rel="nofollow"`, and the hidden rows on `/index/` are drawn in the browser rather than written into the HTML.

Say so plainly if it comes up: this is not privacy. Anyone with a URL can still read the page, and a scraper that ignores robots.txt can still read the JSON. Content that must not be readable by a stranger needs a login, which GitHub Pages cannot provide.

The `hidden` flag is set by a `noindex` tag on the page or by a path in `HIDDEN_PREFIXES` in `tools/build-index.js`. A new client area needs its prefix added there, and `noindex` on its pages.

### Traps worth knowing

Published dates come from each file's first commit. Do not add `--follow` back to that git call: these pages share a header and footer, so a brand-new page reads as a rename of an older one and inherits its date. The new `/index/` page came out dated 27 July that way before it was removed.

The slide decks under `/workshops/`, `/presentations/` and `/simulations/` carry no search field. They run their own full-screen chrome with no site nav, so there is nowhere to put one. `tools/add-search.js` skips them by design, which is why its report shows a large "no site header" count.

Directories named `assets` are skipped by both tools, along with `_to_delete/`, `digitalliteracy/`, `*-original.html` and the two redirect stubs under `/resources/`. The lists are at the top of each script.


## Artwork plates (10 August 2026)

The illustrated plates now run across the site as a system, from the
`design_handoff_site_artwork/` bundle SD brought back from the design work. Before
this the artwork was one banner image on the home page and every other page was flat
black, so all pages looked alike.

Full notes are in `assets/artwork/README.md`; the short version for anyone building a
page follows.

**Where the pieces live.** The treatments are `styles.css` section 25, six of them:
`.plate-band` (a banner plate uncropped at its own ratio, with the headline on flat
ground beneath), `.masthead-plate` (a plate behind the page masthead at 0.42 opacity
under a scrim), `.plate-divider` (a section divider carrying a mono label and a serif
heading), `.plate-strip` (the same with no type on it), `.app-card-plate` with
`.app-card-art` (a fixed 2:1 thumbnail slot on a card), `.plate-foot` (the footer
plate, shown whole), and `.plate-inset` (a 96px 1:1 marker for a list row). A seventh,
`.plate-hero`, is a full-bleed cover crop; it is available but no page uses it.

**The rollout is scripted.** `tools/add-artwork.js` puts a plate behind every page
masthead, or an uncropped band above it, and a plate across the top of every footer.
The plate per section comes from the `PLATES` table at the top of the script. It is
idempotent, takes `--dry-run`, and skips `/simulations/` outright, which SD asked to
leave exactly as it was. Run it after adding a page, the same way `add-search.js` and
`add-meta.js` are run.

**Three rules the treatments exist to enforce.** Each plate is a finished composition
whose frame runs to all four edges, so cropping one destroys it; type never lands on
the plate's own lettering, which is what the scrims are for; and long reading sits on
flat `--bg`, with artwork kept to heroes, dividers, thumbnails, footers and list
markers. Two or three plates per page is the ceiling, and one wordmark plate per page.

**Hand-authored exceptions**, which the script does not touch: the home page band and
library divider, the workshop card thumbnails, the Presentations card grid, the Excel
strip and divider, and the resource cards. The flashcards catalogue draws its markers
from a new `plate` field per set in `flashcards/sets/sets.json`.

**Image weight.** Every plate was re-sized to its display slot and written as WebP
with a JPEG fallback in a `<picture>`; the originals stay in
`assets/artwork/_originals/`, which Jekyll leaves unpublished. The 37MB of source
plates serve as about 2MB of WebP.

### Copy and colour changes made at the same time

The handoff asked for marketing register to be taken out site-wide. Removed: the
"No paywall; no email harvesting; no nonsense" footer line (26 pages), "Free, no
sign-ups" and "nothing is listed that hasn't been vetted" on the Resources page,
"Nothing to install and nothing to sign up for" on Flashcards, "nothing to install"
on two course pages, "they stay out of search engines, but not out of your own index"
on `/index/`, and "Real datasets; real exercises; everything downloadable and yours to
keep" from the shared social description in `tools/add-meta.js` (44 pages). Kept, as
factual entry requirements rather than pitches: "no experience needed" and "works
offline" on the Excel meta row.

The retired tagline "connect, create, leave a mark" came off the social card, which
was re-rendered from `tools/social-card/social-card.html`. "Intelligence inked,
legacies written" is still drawn into several artwork plates; that is part of the
illustration and stays.

The three legacy deck inks were replaced across the ten slide decks under
`/workshops/` and `/presentations/`: ochre `#E08A3C` to steel blue `#4B85A9`, red
`#E05B4A` to pale mint `#BEEBD5`, green `#4CC98A` to sage `#8DB091`, with their
washes and their ink-on-fill text colours moved to match. None of the three reads as
a warning, which is a known and accepted limitation; the words carry the meaning.
`/simulations/handwriting-and-voice/` still carries the old three, because
`/simulations/` was left alone.

### Still open

- `/workshops/` has seven subfolders and no `index.html`, so the workshops index
  screen in the mock is a new page rather than a restyle. Not built; flagged for SD.
- The Presentations page moved from an accordion to a card grid, which drops the
  duration, level and "covers" list each deck used to carry. SD's call, 10 August 2026.
- The Excel jump nav was kept. The mock replaced it with the ruled plate strip; the
  strip was added above it instead, so the page keeps its in-page navigation.
- Several plates are below 1600px and will go soft used full-bleed on a large display:
  `banner-wordmark-usb`, `footer-monogram-chip` and `footer-mouse-lightbulb-monogram`
  are the weakest. SD intends to supply higher-resolution re-exports.

## Agentic AI Web Dev course (14 August 2026)

Built from SD's five plan files in `~/Desktop/Web dev course plan/` plus the
`SEO-GEO-Research.md` brief she added the same day. Three new pages.

`/agentic-web-dev/index.html` is the course, "Agentic AI Web Dev 2026: From
Design Security to Discoverable Deployment", added to the library accordion as
course 11 and to the front-page footer library column. Single-page course in the
Visio and Power BI SIEM shape: positioning, prerequisites, two foundation
phases, then the two core streams (access gates; machine-readable sites),
a capstone, the optional marketing adaptation, and a currency section listing
what to re-verify before delivery. Phases are named, not numbered, so they can
be reordered.

Two interactive walkthrough decks under `/presentations/`, both built to the
`interactive-walkthrough-deck` skill with the refresh SD asked for in plan file
04: myth chips only where a module genuinely corrects a false belief, no
obligatory taglines, varied module openers (plain question, claim to test, flat
statement). Both match the publishing-a-website deck's palette and faces
exactly, and both carry a `<noscript>` block that degrades the deck to a
scrolling document.

- `/presentations/why-the-frontend-gate-fails/` (4 modules, 18 beats). Flagship
  is the break-the-gate widget: a simulated frontend passcode gate, an "open
  developer tools" control that reveals the passcode in the downloaded source,
  and an "edit the check" control that bypasses it entirely. Closed simulation
  throughout; no working passcode logic, no signing code, nothing that functions
  against a live site. No prices anywhere in the card by design; the dated
  figures stay in the access-gates resource.
- `/presentations/from-ranking-to-being-cited/` (4 modules, 17 beats). Flagship
  is the place-it-on-the-spectrum widget: five techniques, five bands from
  genuine standard to actively backfires. llms.txt lands in "proposed
  convention, contested" and keyword stuffing in "actively backfires".

CONTENT RULE FOLLOWED: every fact comes from the five plan files and the
research brief. Nothing was invented and no citation was fabricated; where the
reach report hedges, the deck hedges. Research-benchmark figures are framed as
benchmark results, not outcomes.

TITLE NOTE: SD's title says "Agentic AI" and "Design Security"; the plan covers
neither as its own content. Her decision, 14 August 2026, was to keep the title
and the plan as they are. If an agentic-AI phase is ever wanted, the natural
place is a foundation phase on building with AI coding agents, feeding straight
into the broken-gate demonstration.

SIDE EFFECTS of running the four maintenance scripts, all documented behaviour
rather than anything this build asked for. `build-index.js` found 37 pages that
had never been indexed (the whole `shadow-ai-manual`, several presentations,
`design_handoff_site_artwork/site-mock.html`) and added them, taking
`search-index.json` from 165 to 202 entries. `add-search.js` then added the
search script tag to 29 of those pages, and `add-meta.js` added social tags to
them. `tools/social-card/social-card.html` was restored by hand afterwards,
because it has no `<title>` and `add-meta.js` writes its path into the og:title
when that happens; worth fixing in the script if it keeps recurring.

`tools/build-index.js` gained a RULES entry and a title suffix for the new
course; `tools/add-artwork.js` gained a PLATES entry
(`hero-padlock-wordmark` masthead, `footer-data-table-monogram` footer).
Published dates for the three new pages were hand-set in `index-meta.json`,
since an uncommitted page has no git date.

Verified before delivery: both decks driven headlessly through every beat at
three viewport sizes, every widget control clicked, every interactive beat left
and re-entered to confirm the `data-onenter` reset, console clean, and
screenshots checked of the menus, both flagship widgets mid-interaction and the
densest beats. At 1280x720 a few beats scroll rather than fitting; the
publishing-a-website deck does the same at that height, so this matches house
behaviour.

### Course page rewritten, 14 August 2026 (same day)

SD read the first version and called it overly academic: abstract openers,
metaphors, and headings that did not say what a section contained. Rewritten
from scratch in the tech-strategist register. What changed:

- Headings now name their contents. "The honest baseline" became "How to check
  a claim before you act on it"; "The layered model of machine readability"
  became "What machines read, ranked by how settled it is". You can read any
  heading and know what is in the section.
- Every phase opens with a one-line summary of what it is, then a scannable
  `// covers` bullet list, then the point to take away. No "this phase exists
  because" framing.
- Metaphors removed throughout (hinges, spines, wristbands, security theatre as
  a standing frame). Where a comparison earns its place it is stated plainly.
- Facts moved out of prose into three reference tables: the three
  access-control options, the four machine-readability layers, and the GEO
  tactic results.
- Confidence labels added inline as `<span class="conf">(high)</span>` etc, per
  SD's standing preference. On this page they also fit the subject, since the
  course is about separating verified from hyped.
- A "Sources used" section added at the base with a per-source confidence label
  and an explicit "not verified" list.

New page-scoped classes: `.summary`, `.covers-label`, `ul.covers`, `.conf`,
`ul.sources`. Everything else is unchanged from the first build. Verified:
all TOC anchors resolve, no horizontal overflow at 1440px, no page errors.
The two decks were NOT rewritten; their register is the walkthrough-deck
register, which is a different job. Worth checking with SD whether they need
the same treatment.

## NT Regional Travel Planner (23 September 2026)

`/client-access/nt-travel-planner/index.html`, SD's internal planning tool for
taking the AGC22-0112 training to Alice Springs, Katherine, Tennant Creek,
Nhulunbuy, Jabiru and Yulara. Single self-contained file (inline CSS and JS,
Lato and Barlow Semi Condensed from Google Fonts, navy on white, single
theme, no dark mode; SD's revision of 23 September 2026 also dropped the
confidence labels from this tool, bolds required fields, charges room hire
for CDU campus rooms and added a free-text course name and a Reset all
button; the second revision the same day moved to a midnight navy, added
trainer name and training arrangement fields for the report header, a
mobile classroom yes/no/partially selector, a third quote type for
non-accredited fee for service, a "Hide internal costs" toggle on the report
that also strips the internal estimate from copied text and saved HTML, a
student training accounts table with the 26 CDU T-number usernames (no
passwords in the file; any typed stay in the browser's localStorage), and
trimmed the checklists and advice text at SD's direction); a
FIFTH deliberate exception to the no-page-CSS-or-JS rule, like the other client
pages. Client area: `noindex,nofollow`, listed in `SKIP_URLS` in
`tools/build-index.js` (a planning tool, not a learning resource, so it is
skipped rather than marked hidden), reached only from the card on
`/client-access/`. Plans and checklist ticks save to the browser's
localStorage; the "Planning report and map" view prints through the browser's
print dialog (A4 print CSS) and can be saved as a standalone HTML file. Data
block at the top of the script: AGC22-0112 Table 5 rates (March 2026), places,
road corridors, scheduled flights, coaches, seasons, events, checklists and
sources, each with a confidence label and source date. The `AFB` constant
holds the CDU Away from Base Guidelines (First Nations Leadership, January
2025) as eligibility gates, coverage and process; the guidelines carry no
dollar rates, so the planner runs an eligibility check and a coverage split
(travel, meals and accommodation claimable; venue hire and delivery not) when
the delivery type is set to an accredited mixed-mode course. Individual AFB
staff names, phone numbers and the internal account codes were deliberately
left out of the public page; the shared afb@cdu.edu.au address is used. Research notes behind the data live in the Copilot in Enterprise and
Government tenancies Claude project. Never git commit or push here; SD commits.

## ICT, CS and Digital PD Day (6 September 2026)

`/cdu-ict-pd-day/index.html`, a plain procedure page for SD's one-day Claude
Cowork session with the CDU TAFE ICT, Cyber Security and Digital team, requested
by the team leader ("you need to show us the workflow you used"). It is a client
area: `noindex,nofollow`, in `HIDDEN_PREFIXES` and `RULES` in
`tools/build-index.js`, reached only from the card "ICT, CS and Digital PD Day"
on `/client-access/` (that page moved from a three-column to a two-by-two grid
to hold four cards).

HISTORY, worth knowing before touching it: the first version, built the same
morning with the `nateherk-design:scroll-craft` plugin (pinned scenes, an
unfolding card deck over parallax ridges, cue crossfades, counters), was
rejected by SD within the hour as "gimmicky marketing look and feel ... I'm not
selling them the solution, I'm showing them HOW TO DO the solution". The page
was rebuilt as a procedure: numbered phases, what goes in, what you do, the full
skill file, what comes out, what you check. Two pieces of the first version
survived at SD's explicit request and must stay: the "Populate the templates"
slide (serif title left, the colour-coded ICTCBL303 folder tree right, with the
set-up-once / one-input / written-by-the-pipeline legend), now the opener of
phase 4; and the "Where the person steered" section, three stories with Cowork
screenshots, which SD called "exactly what I wanted to explain to them". The
scroll-craft build is archived at
`~/Desktop/Websites/scrollcraft-workspace/builds/cdu-cowork-pd/` and is not
served anywhere.

Files: `index.html`, `doc.css`, `doc.js` (two enhancements only: "Show the
whole file" on each skill block, and the current section marked in the contents
list), `assets/` (three Cowork screenshots from the vault's PD notes folder, the
skill file-list screenshot, and three illustration-phase screenshots SD supplied
on 6 September 2026: a round-one draft in the review viewer and the two pages of
the ICTCBL323 proof sheet). Self-contained, no shared `styles.css`, like the
other decks and client pages. FOURTH deliberate exception to the
no-page-CSS-or-JS rule, alongside `/references/`, `/index/` and `/flashcards/`.
The page is generated: the source of truth for the copy is
`tools/pd-day/build-pd-doc.py`, which reads the five skill texts from
`tools/pd-day/skills/` and writes `index.html`. Edit the generator and rerun it
rather than editing `index.html` by hand, or the next run will overwrite the
hand edit. The generator does not write the social/icon block that
`tools/add-meta.js` adds, so after a regenerate run `node tools/add-meta.js`
if that block is wanted (the page is noindex, so it matters little); check
add-meta's report for unrelated pages it touches before committing.

Structure: title; contents (sticky on desktop); Before you start (chat against
Cowork, what a skill is with the "made by doing it first, then create-skill"
pattern SD described, the workspace tree, the eight inputs Claude needs, the
one numbering rule); an Interlude on why the working format is Markdown, for
readers who know XML (what a .docx is; the Elements band row of the Matrix v7
template shown as one Markdown line beside its 47-line document.xml fragment,
both real, in `tools/pd-day/elements-row.xml`; measured counts for that
template's document.xml: 166 KB, 352 paragraphs of which 260 hold no text, 130
runs, 6 tables, 3 content controls, 13 highlighted runs; then the full template
quirks catalogue, which SD had Claude write after the rough start to
population); a second interlude, Directories and context (folder rules drawn
from SD's setup guide; the 80-page TAE manual of which about 40 pages were
fluff; the "SLR workbook" acronym that bled from the reference set until the
brief said student content lives on Brambling; model choice and timings in SD's
words: Opus 4.8 high effort for nearly everything with its complex-language
habit controlled for, Haiku too light, Fable 5 not warranted, ICTCBL322 about
4.5 hours, the six remaining units about 8 hours all up; and the goal statement
quoted from the workspace CLAUDE.md as the long-horizon optimiser); Phases 1 to 5 (map, build the tools, pre-validate,
populate the templates, illustrate in ChatGPT Codex), each with Produces, What
goes in, What you do (numbered steps with example prompts), the full SKILL.md in
a scrollable code block (verbatim from the vault copies in
`TAFE Mapping/3. TAFE Mapping Claude Skills and files/` and
`4. Example CTCBL322 Mapping/`, plus the Codex skill SD pasted in chat), What
came out, What you check; phase 4 points back to the catalogue in the interlude; phase 5 also carries SD's account of the Codex set-up (a mini folder of
workbook pages and diagram recommendations plus four directives: accuracy,
technical accuracy, clear labelling, wires to and from the right holes) and of
the second pass (the model, Sol 5.6 in SD's words, preferred vector diagrams
to photographs; the PC 4.1 draft is captioned as a completely inappropriate
vector; SD's own yes-or-no check with the commands "verify for clarity" and
"audit for labelling", about half of round-one drafts failed
the model's own verification, label placement and wire routing had to be
checked image by image on the proof sheet, SME review essential) with the
proof-sheet figures; Where the person steered; What the SME and program area still
supply; The next unit with the first prompt. Every figure comes from the vault
(`TAFE Mapping/CLAUDE.md`, the PD notes, the ICTCBL303 folder); the only
prompts on the page are labelled "for example", and the Codex ones are the
skill's own "typical requests".

CONTENT RULES SD set on 6 September 2026, in her words: procedural, not
promotional ("here's the info we have that Claude needs"); no pull-quotes from
the skill files ("feels like a customer testimony"); the whole skill on screen
("putting little quotes from the MD skill isn't actually going to teach them
anything"); phases, starting from "Phase one, I mapped the unit, instructing
Claude by providing the type of guidance from a unit design TAE course. Once
Claude had it right I used skill creator to make unit mapping a skill."

Verified 6 September 2026 on the repo copy: 1440x900, 1280x720 and 390x844
screenshots of every section, no horizontal overflow at any size (the trees and
tables scroll inside their own boxes), console clean, no em dashes outside the
verbatim skill files (which contain none either). Not tested on a real phone or
a projector.

Still open for SD: the mapping skill's vault copy has an empty "Included Files"
heading where an Obsidian screenshot embed sat; the screenshot is shown beside
the "What a skill is" text instead. The ISO 24495-1 plain-language skill idea
and the Hugging Face transcript from the PD notes folder are not on the page.

### Three themes on one page (30 November 2026)

SD's decisions, 29 and 30 November 2026: the PD day has three themes, all on this one page as a continuous scroll, in this order: students' use of AI and the competency conversation; the existing Cowork cabling workflow (unchanged, now under a theme band); what students should be learning. A progress indicator with no timings: a bar along the bottom of the header that fills on scroll, a mark where each theme starts, the current theme, section and "n / 23" in the header, and ticks in the contents list for sections already passed. The "I'm an AI" video (youtu.be/TzT9lNPaVXI) opens the first theme and is watched in full at 1.25 speed.

Files added: `tools/pd-day/emails/` (three email texts read by the generator; the invitation is a template with every identifying detail removed), and four images in `assets/` (one frame from the lock-picking video, three renders of the bus model). The new copy is in the `THEME1`, `THEME2_HEAD`, `THEME3` and `TOC` strings near the top of `build-pd-doc.py`. `doc.js` gained the Copy button for emails and the progress code.

Rules for the first theme: nothing that identifies a student, an organisation or a task, even though the page is noindex. Figures quoted in the first video are not stated as fact on the page. The social block that `add-meta.js` wrote was put back by hand after regenerating, with the new description; a regenerate drops it again.

Not checked: the live site, a real phone, and the two YouTube embeds (blocked in the test browser). Not committed.

## Prompt Critics: Copilot Study and Learn at CDU (17 September 2026)

`/training-games/prompt-critics-study-and-learn/index.html`, a fifteen-round Prompt Critics
game for the CDU AI Workshop's Copilot Study and Learn section, built with the
`prompt-critics-game` skill on the Excel three-screen engine (thought bubble, two monitors,
medal) and replacing the eight-round dark-chat game that lived at
`/cdu-teaching-staff/prompt-critics.html`. That old page is now a redirect stub to the new
game (the original is in git history before this commit) and is listed in `SKIP_URLS` in
both `tools/build-index.js` and `tools/add-meta.js` like the two `/resources/` stubs.
Linked from the course page (`copilot-study-and-learn.html`, both the group-activity
paragraph and the Related rail), the course hub card, and the Copilot practice list on
`/library/` (now "3 games"). Indexable; `index-meta.json` carries its title, description and
published date. The standalone checklist ships beside it as
`prompt-critics-study-and-learn-checklist.md`.

SD's decisions, 16 to 17 September 2026: combine student prompts and staff prompts in one
game rather than two; five student-screen rounds, five lecturer rounds, five student support
rounds (library, referencing, Access and Inclusion); reuse the Excel artwork including the
puzzled emoji, recoloured so nothing reads as Excel. Student rounds use the student's own
thought bubble; the lecturer's guidance sits in the critic questions (each critic overlay
carries a "YOU ARE THE LECTURER" / "YOU ARE THE SUPPORT STAFF MEMBER" line) and the fixed
prompt, which is the prompt worth teaching students.

Engine additions over the Excel edition, all in the one file: per-round `label` (thinker
eyebrow, three variants in `LABELS`), `screen` (whose-screen chip), `agent` ("chat" or
"study"; the left monitor is now a Microsoft 365 Copilot agent picker instead of the Excel
grid) and a `{do:"switch", to:...}` step that moves the picker with a toast, used by the
three wrong-agent rounds (the verbatim question, the coached lecturer, the stress test).
Replies are labelled with the active agent's name. The nudge eyebrow reads "FOR THE ROOM".

Artwork: the four baked-in JPEGs were hue-shifted from Excel green to teal (green hues
70 to 175 degrees moved to 192 degrees; emoji, cloud outline and monitors untouched), the
left-monitor grid was painted out in the monitor and medal scenes, the "ExcelAssistant"
tab label and the Excel icon on the popup were painted over, and a live CSS gold badge
(`#medalBadge`, "PROMPT CRITIC / CDU") sits over the drawn "Excel Skills" medal face. Scene
zones are unchanged from the Excel edition. Stage ground is `--ground` #39636f (medal scene
#0f5263). If SD supplies new artwork, re-measure the zones per the skill's
excel-edition.md.

Round order (privacy finale last, trick round second-last, invented-facts variant at 7):
the verbatim question, the coached lecturer, the flashcards from nowhere, the study guide,
the stress test, the negotiation, the five references, the policy translation, the essay
hand-over, the 9.40pm reply, yes or no, the demo at the desk, the marking shortcut, the
confident citation, the access plan. Tally 16 hours 30 minutes. Fictional names only
(Tobias Wentworth-Adebayo, Desmond Featherstone-Kaminski, Beverley Okonkwo-Thistlewaite,
fictional journal with a non-resolving 10.0000 DOI prefix); unit codes CYB204, HIT137.

Verified 17 September 2026: Playwright drive through all fifteen rounds at 1600x900,
every fix button, both hunt errors, every celebration, finale total and checklist, console
clean; screenshots of title, cloud, monitor with picker and nudge, critic overlay,
celebration and finale checked. Side effect of the maintenance scripts, documented
behaviour: `build-index.js` picked up three pages never indexed before
(`/cdu-ict-pd-day/template-wars/`, the two `/review/topic-index-prototypes/` pages),
`add-search.js` added the search script to three pages and `add-meta.js` added social
blocks to six pages outside this build; `social-card.html` restored from HEAD afterwards.

Same day, at SD's request: the course page's group-activity section now carries a
thumbnail and a button, using shared classes only (`.figure` with a `<picture>` linking to
the game, then a `.cta-row` with `.btn.btn-primary` "Open the game" in a new window and a
`.btn.btn-download` for the checklist MD). The thumbnail is a crop of the round-one monitor
scene after the fix, saved beside the page as `exhibit-prompt-critics-study-and-learn.webp`
and `.jpg` (1280 by 640), following the exhibit-file convention the watermarking course page
uses. No index or meta rerun needed (no new pages).

## Cyber City: how-it-works figures and high-fidelity cut sheets (28 November 2026)

`/cyber-city/` is the Cyber City Darwin showcase: hub, station pages, `assets/Laser files/`. It is `noindex,nofollow` and skipped by `tools/build-index.js` and `tools/add-meta.js`, so the maintenance scripts do not need running after a change there.

SD's rule, 28 November 2026: this section shows how the project works and how it comes together as something teachable. Her project notes (in the Obsidian vault, `Cyber Trotec City Project/Project notes/`) are her professional development journal. Problems, delays, budgets and grant material go in the notes and never on these pages.

Two interactive figures were added, built with the open-source anatomy kit (github.com/wheresryan22/anatomy, MIT) and restyled to the site's teal and black:

- `/cyber-city/waterfront-carousel/how-it-works/index.html`: the crocodile carousel, 28BYJ-48 motor, ULN2003 driver board and Raspberry Pi. Matches the station page: eight-sided plinth, four crocodiles, 1 to 12 rpm.
- `/cyber-city/pi5-ai-hat/index.html`: Raspberry Pi 5, Active Cooler and AI HAT+ 2 taken apart, with Parts, Sense, See and Chat views.

Each is one self-contained file (inline CSS and JS, no site nav, a back link, last-updated line and the CDU footer line), a SIXTH deliberate exception to the no-page-CSS-or-JS rule, like the decks. Each has `exhibit-*.webp` and `.jpg` thumbnails beside it. They are linked from a "How it works" section on the hub (`.svg-card` markup with a `.svg-preview-figure` variant in the hub's page style block) and from a new section on the Waterfront Carousel station page (shared `.figure`, `.cta-row`, `.btn`). The pages are generated: the build scripts and a README are in the vault at `Cyber Trotec City Project/Website figures/`. Rebuild from there; do not hand-edit the figure pages. The last-updated date is in `wrap.py`.

Cut sheets: every `-cutsheet.svg` reference on the Cyber City pages and in `cyber-city.js` was pointed at the matching `-high-fidelity.svg` (149 references, 15 files). Each station page shows the wood-toned `preview-*.svg` under its cut sheet. The hub's laser shelf gained cards for the Connected EV ute and the calibration strip, and its `.svg-preview img` rule now fills the preview box so a portrait sheet (the bus) cannot stretch its card. See `cyber-city/assets/README.md` section 3.

Checked 28 November 2026 from staged copies at 1280 px and 390 px: hub figure cards, the carousel section and the shopping centre cut sheet section render; both figure pages pass the kit's line-end check with a clean console. Not checked on the live site. Not committed.

Known mismatches left for SD: the station pages still describe some models with the older sheet's dimensions (for example the bus as 150 mm long). Resolved 29 November 2026 (SD): the carousel lights are on the fixed base. The station page wording, parts table and simulator now say and draw this (the four light circles sit outside `#turntableGroup`), matching the figure.

Signal, program and circuit panel on the carousel figure (10 December 2026). `/cyber-city/waterfront-carousel/how-it-works/index.html` now has a panel under the figure: a table of the eight-part pattern on GPIO 17, 18, 27 and 22 with the current column marked, a Send one half step button, the station page's Python loop with the working lines marked and an editable `rpm` value that shows the 12 rpm limit, a six-line event log, an inline SVG circuit diagram with live HIGH and LOW states, and a pin connections table. Each signal wire keeps one palette colour (teal, steel blue, sage, pale mint) across the table, code, diagram and pin list; light view uses darker derived shades for contrast. The station page has one new paragraph describing it. This panel is NOT in the vault build: it is applied by `carousel-bench-build/carousel-bench-patch.py`, kept beside the repo, which edits the generated page by exact string match. After any rebuild of the figure from the vault, rerun that script on the fresh page or the panel is lost. Notes: `carousel-bench-build-notes.md` beside the repo. Checked 10 December 2026 in headless Chrome at 1280 px and 390 px from `file://`, dark and light: no overflow, clean console, table, diagram and driver lamps agree at each step. Not checked on the live site. Not committed. Open for SD: Stop shows all wires LOW although the Python leaves the last pattern on the pins; "3.3 volts" and the added call line are not on the station page.

### Added 29 November 2026 (Handoff A)

- Two more figures, same kit and wrapper: `/cyber-city/starlink-satellite/how-it-works/` (dish, three satellites, ground station, fibre; direct and laser-relay routes) and `/cyber-city/data-centre/how-it-works/` (cutaway with Parts, Data, Power, Cooling and Cyber City views). Each has `exhibit-*` thumbnails beside it, a section on its station page and a card on the hub (now four figures). Build scripts are in the vault under `Website figures/starlink/` and `Website figures/datacentre/`.
- SOC page rewritten for plain reading: no top image, a glossary first, a "What the SOC laptop does" table, one name per capture adapter (`enx_ot`, `enx_core`), four Suricata rules (the manual's three plus the freezer rule), commented code. `station-common.css` gained three rules that apply to every station page: no extra top padding on the first section, checklist items laid out as normal text (fixes links being pushed to the right edge), and `.code-card.wide`.
- Starlink page retoned to a teaching explanation of remote NT connectivity (SD's direction): new subtitle, confidence labels removed, orbital speed corrected to about 7.6 km/s. Two placeholders wait for SD's files: `assets/diagrams/placeholder-starlink-mockup.svg` and `placeholder-starlink-cutsheet.svg`, each marked with an HTML comment on the page saying what to change.
- Data centre page gained a fibre cabling skills section and a "Questions Territorians ask" section on data sovereignty and environment, with a Sources used list. Every figure there carries its source and date; the 61 GWh figure is arithmetic and is labelled a rough estimate. Re-check the proposals before reuse; they are moving quickly.
- Known mismatch left for SD: the data centre page's Suricata rule watches the BMS on port 80; the technical manual and the SOC page use port 8080.
- Checked from staged copies at 1280 px and 390 px with a clean console; figures pass the kit's line-end check in light and dark. Not checked on the live site. Not committed.

### Added 13 December 2026: tabs and Teardown models

- `/cyber-city/index.html` now has two tabs on one page: City map (`#city`) and Models and teardowns (`#models`). The model catalogue, laser files, MDF gallery and checklist moved to the second tab with one sentence changed. The four interactive figures stay on the first. The tabs are plain links; `showTab` and `openFromHash` in `cyber-city.js` open the tab that holds the hash target, so older links such as `#model-catalogue` still work. One page, not two, because the MDF gallery cards load the inspector on the map tab. With no script, both tabs show.
- `#teardown-models` sits directly under the MDF gallery and uses the same `.asset-grid` and `.asset-card`. Add a card only when its page exists.
- `/cyber-city/waterfront-carousel/teardown/index.html` is the first Teardown model: a self-contained, GENERATED page (three.js, light studio look, Inter), the same kind of exception as the figures. Source and `rebuild.sh` and `publish.sh` are in `Websites/skill-tests-waterfront-carousel/teardown/`. Later stations build in `ntworldink-LIVE/cyber-city-teardown-build/`, which also holds the publish and picture scripts.
- Checked over a local server at 1280 px and 390 px. Not checked on the live site. Committed in `5d4fbb9`.

### Simplest build rule (13 December 2026)

- SD's rule: the basic build of every station is the simplest one, with the fewest component parts; complexity can be added later. Extra scenarios, such as the hackable EV camera hack, live on the website as labelled blueprints or extensions ("Extension, not in the basic build"). Teardown models show the basic build only and may mention extensions as labelled notes.
- Settled by the rule, station page and wiring page now agree: Port of Darwin (SG90 gate servo, two beacon LEDs under Coil 0, no crane light, no push-buttons); Royal Darwin Hospital (mains sense on GPIO 23, as in the station's published code; no generator fan, ambulance light or test button); Defence Base (10.20.1.30 is a Pi Zero 2 WH with one PIR on GPIO 4). The Pi 5 camera version of the Defence gate is kept at `/cyber-city/defence-base/wiring/stage-b-extension/`.
- Decided by SD on 14 December 2026: Power and Water uses three level LEDs with the level simulated in the program, no float switches and no fourth LED; pump on at 35 per cent, off at 92. Casuarina's longest defrost is 3 minutes on the model's room-temperature scale (26 C stands in for -18 C); 15 minutes appears only as a labelled real-freezer example. The hospital relay rests on backup power: relay on is mains (Normally Open), relay off is backup (Normally Closed), and the Emergency and ward lights are fed from the relay, not from Pi pins.
- OpenPLC pins (SD chose to move them, 14 December 2026). Target: OpenPLC Runtime v4.4.1 with Raspberry Pi package `com.openplc.raspberry-pi` 2.3.1 (published 8 December 2026). Runtime v3 reached end of life in April 2026 and had a fixed pin table; in v4 the user assigns pins in the Editor by physical header number and addresses are given out in order. Pins come from the package's suggested lists. These replace any GPIO numbers given above for these stations:
  - Port: `%QX0.0` GPIO 20 (pin 38) red beacon; `%QX0.1` GPIO 21 (pin 40) gate command, no wire; `%QX0.2` GPIO 10 (pin 19) green beacon. Servo on GPIO 18 (pin 12) from a helper script, because the package's PWM output sets no servo frequency.
  - Power and Water: `%QX0.0` GPIO 20 pump; `%QX0.1` GPIO 21 (pin 40) street lights; `%QX0.2` to `%QX0.4` GPIO 10, 9, 11 (pins 19, 21, 23) level LEDs.
  - Hospital: `%IX0.0` GPIO 23 (pin 16) mains sense; `%QX0.0` GPIO 20 transfer relay. The v4 runtime process is `plc_main`.
  - Avoid for relays: GPIO 2 and 3 (I2C pull-ups), 14 and 15 (serial console), 7 and 8 (high at power-up). SPI must stay off. Port and Power and Water use SPI pins for LEDs, so the wiring does not suit v3, where GPIO 9, 10 and 11 are inputs.
  - Source: `https://api.autonomylogic.com/vpp-catalog/v1/packages/com.openplc.raspberry-pi-2.3.1.vpp` (`manifest.json`, `defaultDin` and `defaultDout`), SHA-256 `e95fd4e3d31dab3900c9de1bbc099f8219274025002879ad58eb1abd371468c0`. The full lists are in the build notes.
- The Port, Hospital, Defence, Power and Water and Casuarina wiring pages are generated from `ntworldink-LIVE/cyber-city-wiring-figures-build/` (`sh build.sh`), not from the vault's `Website figures/`. The vault copies are the older, fuller builds; rebuilding from them would undo these changes.

### Added 22 December 2026: Casuarina supermarket interactive explainer

- `/cyber-city/casuarina-and-supermarket/explainer/index.html`: a touch-screen explainer for Year 10+ visitors, modelled on the Learn Arduino course layout. Nine steps (freezer, thermostat, DS18B20, defrost, Modbus registers, shop network, attack, fixes, quiz), an SVG cutaway with tappable parts, simulated readings, a network monitor log, a fold-up "For teachers" read-aloud introduction and a glossary. Self-contained single file like the figures (inline CSS and JS, Google Fonts link only, noindex), an EIGHTH deliberate exception. Not generated: edit it directly. Look chosen by SD: Calibri Light (Carlito fallback), light grey ground, always light even in dark mode, navy and teal with maroon accents, title banner in the supervisor dashboard colours.
- Linked from a new `#explainer` section on the Casuarina station page (before the cut sheet) and a fifth card in the hub's How it works shelf. Thumbnails `exhibit-casuarina-explainer.jpg` and `.webp` sit beside the page.
- Assumptions on the page for SD to check: case controller at 10.30.2.20 before the VLAN 303 move; sensor on GPIO 4 (the Pi's default 1-Wire pin); nftables handle 7 is a sample.
- Checked in headless Chrome from `file://` at 1280 px. Not checked on the live site. Not committed.

## Raspberry Pi course (5 December 2026)

`/raspberry-pi/` is SD's own how-to for the Raspberry Pi 4, built from her first weekend with the kit (kit notes in `Raspberry Pi/Raspberry Pi kit parts labelled.docx`, which is the source of truth for the part descriptions). Brief: vault `Cyber City Trotec Project/Handoffs/Handoff - Raspberry Pi course on ntworldink.md`.

Decisions SD made on 5 December 2026:

- A course home page plus one page per module, under `/raspberry-pi/`, with card 12 on `/courses/`. INDEXABLE (no noindex). Modules link back to the course home only, so they can be reordered; module headings are unnumbered.
- No CDU copyright line in the footer and no "Course materials © CDU" credit: this is her own material. The rest of the site footer stays.
- Three of the kit photos (IMG_5922 to IMG_5924) are left out at SD's request and their subject is not mentioned.
- IP addresses on the pages are examples only (192.168.1.50 for the Pi, 192.168.1.1 for the hotspot or router). Never put a real address, username, password or network name on a page.
- Every learning page opens with the glossary "Technical terms and acronyms used in this file".
- More modules will follow (third and fourth lights, button, stepper motor, fixed IP and SSH, possibly a Pi 5 and AI HAT+ 2 module). Add each as a page, a card in the home page's Modules grid, and remove it from "Coming next". Only modules SD has done on the real kit go up.

Files:

- Ten pages: `index.html`, `meet-the-kit.html`, `first-boot.html`, `give-the-pi-a-network.html`, `web-server.html`, `run-code-with-php.html`, `pins-breadboard-and-resistor.html`, `serve-your-own-page.html`, `first-led-circuit.html`, `control-the-lights-with-python.html`. They were generated once by a script and are now ordinary hand-maintained HTML; edit them directly.
- `assets/photos/`: 21 kit photos with plain names, JPEG plus WebP, location data already removed in the vault copies.
- `assets/diagrams/`: the three top-down SVGs from the wiring session (extension board on breadboard, first LED circuit, ribbon plug and socket), restyled to teal and black with the red board kept red. Masters are in the vault at `Raspberry Pi/Diagrams/`.
- `pins-breadboard-resistor/index.html`: the anatomy-kit figure, a SEVENTH deliberate self-contained exception like the Cyber City figures, with `exhibit-*` thumbnails. It is GENERATED: rebuild from the vault at `Cyber City Trotec Project/Website figures/pins-breadboard/` (`build.mjs`, then `wrap_course.py`, which is `wrap.py` minus noindex and the CDU line). Changed from the first version to match SD's board: pins in columns d and h, pin 1 in row 1, LED circuit on GPIO5 with her real rows. Second pass the same day from SD's board photo (IMG_5928): odd pins (GPIO5 side) on the a to e side, resistor in column c, LED in column d, ground wire in column a, and each rail pair is negative (blue) then positive (red) reading from the a side. The rebuild drops the social block; run `node tools/add-meta.js` afterwards.
- `styles.css` gained section 27 (`.kit-part` rules for the part cards on meet-the-kit; photos are a fixed 240 px tall, SD 5 December 2026). The course pages load it as `styles.css?v=20261205b-raspberry-pi`.
- `/simulations/syntax-crammers/raspberry-pi.html`: a 35-card crammer (forgiving match) of the course's commands and gpiozero lines, linked from the crammer hub, the Tools page and two course pages. Built with the syntax-crammer skill: deck `decks/raspberry-pi.json` and theme `raspberrypi` in `~/.claude/skills/syntax-crammer/`. The skill's template still has five em dashes in its interface text; they were replaced by hand in this page (as in the Visio crammer), so a rebuild brings them back. The bash, PowerShell, Excel and MCP JSON crammers still show them.
- Tools: a RULES entry and title suffix in `tools/build-index.js`, a PLATES entry in `tools/add-artwork.js` (`hero-motherboard-chip` band, `footer-monogram-chip` footer), published dates hand-set to 2026-12-05 in `tools/index-meta.json`.

TRAPS found while building:

- On this Mac, Node runs under Rosetta and `/usr/bin/git` fails inside it (xcrun architecture error), so `build-index.js` silently drops every git-derived published date and lastmod. Check the "backfilled from git" count; if it is 0, rerun with a wrapper on the PATH that calls `arch -arm64 /usr/bin/git "$@"`.
- `tools/add-search.js` treats the Cyber City pages as missing search because they load `../../search.js` relatively, and adds a second Index link and a second script tag to all 16 of them. Those edits were reverted. Fix the script's detection before relying on it there.

Checked 5 December 2026 on a local server: every page at 1280 px and 390 px with no page-level horizontal overflow, no broken images or internal links, clean console; the figure in light and dark with the kit's line-end check at zero. Not checked on the live site. Not committed.

## Two small changes (6 December 2026)

- Prompt gallery, directions handout: the output at `/resources/prompt-gallery-outputs/directions-handout.html` was replaced with SD's real one-pager for the Excel short course. The HTML page now shows the page as an image (`/resources/prompt-gallery-assets/directions-handout-page.png`) with a "Download the PDF" button for `directions-handout.pdf` beside it. The gallery thumbnail (`directions-handout.png`, 1600 by 1000) is the top crop of that page and now links to the output page. The handout as supplied carries SD's mobile number; SD confirmed on 6 December 2026 that it stays.
- PD day, first theme: "Building the questions" in `THEME1` of `tools/pd-day/build-pd-doc.py` now states the skill's inputs and output, has a "Sample guide" download (`cdu-ict-pd-day/assets/example-competency-conversation-guide-vu23223-bsbins401-at1-at2.docx`) and a "Trial only" box asking the group for feedback. `doc.css` gained `.dlbtn`. Page regenerated; the generator now writes the social block itself.

Not checked in a browser or on the live site. Not committed.

## Subnetting from Zero (7 December 2026)

New networking tool at `/simulations/networking/subnetting-from-zero/index.html`, with a `README.md` beside it. Single file, inline styles on the `ntwi-net.css` tokens (teal, steel, sage and mint only), no external JavaScript, no timers, no storage. Card added to the Networking group of `/simulations/index.html`, after the IP Address Calculator card. It links to the workbench (`04-ip-calculator.html`) as the practice calculator; the workbench itself was not changed.

- Three sections: what subnetting is and why we use it; how the calculation works (prefix explorer, /8 to /30, with the six-step working rewritten live); quiz drills (eight question types, four practice sets, nine fictional NT scenarios, working shown after every answer).
- Every number on the page is calculated by the block between `/* ==== CORE START ====` and `/* ==== CORE END ==== */`. The scenario bank is inside it, between `/* ==== SCENARIO BANK ====` and `/* ==== END SCENARIO BANK ==== */`; scenarios carry a private site block and device ranges, never typed addresses.
- After any edit, run the checks in `tools/tests/subnetting-from-zero/` (commands in the tool's README). They compare the page's own code with Python's `ipaddress` module and must end with `FAILURES: 0`.
- Sources are eight RFCs, cited with dates on the page and listed in the README.
- Tools run: `build-index.js --sync`, `add-search.js`, `add-meta.js`. `add-search.js` again doubled the Index link and `search.js` tag on the 16 Cyber City pages; they were restored from HEAD. `add-meta.js` refreshed stale social tags on 14 other simulation pages; the workbench was restored from HEAD and still has a pending refresh.
- `tools/index-meta.json` has a `title` override for the page ("Subnetting from Zero").
- Build notes: `ntworldink-LIVE/subnetting-from-zero-build-notes.md`.

Checked in Chromium at 1280px and 390px from `file://`. Not checked on the live site. Not committed.

## How AI Reads a Handwritten Number (7 December 2026)

New AI Workshop tool at `/simulations/how-ai-reads-a-number/index.html`, with a `README.md` beside it. Card added to the AI Workshop group of `/simulations/index.html`, second, after How AI Predicts the Next Word.

- One interactive isometric figure (a "reading bench") built with the anatomy kit, like the Cyber City figures, in the site's teal and black with a light view button. Five steps: Ink, Numbers, Edges, Untrained, Trained. Site chrome copied from Turn the Knobs (star mark, wordmark, Simulation Tools link). Text sections: why it matters, the five steps, try it yourself, what the machine gets wrong, what is real in the figure, sources used.
- Self-contained generated page (inline CSS and one inline module script, Google Fonts link only). Do not hand-edit it. The build files are beside the repo in `ntworldink-LIVE/how-ai-reads-a-number-build/`: `build.mjs` (figure, script and all page text; the last-updated date is `UPDATED`), `reader_model.json` (the numbers) and `train_model.py` (retrains the model). Rebuild steps are in the tool's README. A rebuild removes the social tags, so run `node tools/add-meta.js` afterwards.
- Every number is real and comes from one `MODEL` object: the 2 is MNIST test image index 1; edge readings are a Sobel filter over its pixels; scores come from a small model trained on the 60,000 MNIST training images (97.3% on the 10,000 test images). The bench itself is invented and the page says so.
- Tools run: `build-index.js --sync`, `add-search.js`, `add-meta.js`. `add-search.js` again doubled the Index link and `search.js` tag on the 16 Cyber City pages, and `add-meta.js` again touched the networking workbench (`04-ip-calculator.html`); all 17 were restored to HEAD. Restoring left 17 empty temporary files, moved to `ntworldink-LIVE/_to_delete/empty-tmp-2026-12-07/` for SD to delete.
- `tools/index-meta.json` has the page's topic ("How AI works") and published date (2026-12-07).
- Build notes: `ntworldink-LIVE/how-ai-reads-a-number-build-notes.md`. Two items there for SD to verify: the page range in the 1998 LeCun citation, and the unsourced line about a car camera reading a speed sign on the Stuart Highway.

Checked in Chromium at 1280px and 390px from `file://`, dark and light, with the site fonts; no overflow, clean console, kit line-end check at 0. Not checked on the live site. Not committed.

## Are 256-bit Elliptic Curves Still Safe? (10 December 2026)

New IT and Cyber page at `/simulations/it-cyber/256-bit-elliptic-curves/index.html`, with a `README.md` beside it. Card added to the IT & Cyber group of `/simulations/index.html`, second, after The Maths That Guards the Internet. Indexable.

- A dated briefing on the December 2026 concern about 256-bit elliptic curves (P-256, Curve25519, X25519, Ed25519) and the part AI plays in finding cryptographic weaknesses, for adults who follow cyber security but are not cryptographers. It records the position at 10 December 2026 and needs updating as the story moves.
- SD's framing rule, 10 December 2026: the lack of published detail must not read as a debunking or as "nothing to see here". Withheld detail is presented as deliberate, and the page sets out what those who have seen the findings have done. Keep this when updating.
- Two interactive figures: a 2D curve graph (add two points, double a point, wrap the numbers at 17) and an isometric board built with the anatomy kit and the mindbender-abstract-anatomy skill (six steps). Both use the same real toy curve, y² = x³ + 2x + 2 wrapping at 17; the clinic, server and secrets are invented and the page says so. The model draws no number for the December 2026 findings.
- Self-contained generated page (inline CSS and one inline module script, Google Fonts link only), with the sim-head and sim-foot chrome copied from How AI Reads a Handwritten Number. Dark by default with a light view button. Do not hand-edit it. The build files are beside the repo in `ntworldink-LIVE/256-bit-elliptic-curves-build/`: `content.mjs` (text and every link), `explainer.mjs` (curve graph), `build.mjs` (board, chrome, social tags; the last-updated date is `UPDATED`), `model.mjs` (the arithmetic). Rebuild steps are in the page's README. The build writes the social block itself.
- Tools run: `build-index.js --sync` only (255 entries). `add-search.js` and `add-meta.js` were not run: the page has no site header, and the build writes its own social block.
- `tools/index-meta.json` has the page's title, topic ("Cyber security") and published date (2026-12-10).
- Build notes: `ntworldink-LIVE/256-bit-elliptic-curves-build-notes.md`, including what was not verified (reference links not click-tested; NSA advisory PDF not opened; New York Times article cited without a URL).

Checked in Chromium from `file://`: the site build at 1280px, dark and light, without the site fonts, with a clean console and the kit line-end check at 0; the same page without site chrome at 820px and 390px. The site build was not checked at phone width, with the site fonts, or on the live site. Not committed.

## Light view for the shared pages (11 December 2026)

A reader-chosen light view for pages that carry the site header. Dark stays the default.

- Rule set by SD: artwork stays on dark. `header.site`, the hero bands (`.plate-band`, `.plate-strip`, `.hero-banner`, `.hp-page-hero`), artwork mastheads, message samples and `footer.site` keep the dark values in both views. Only the reading area turns light.
- `/theme.js` (new) is loaded in `<head>`, not deferred. It sets `data-theme="light"` on `<html>` from `localStorage` key `ntwi-theme` and adds a text toggle ("Light view" / "Dark view") to `header.site .site-inner`.
- `tools/add-theme.js` (new) adds the script tag after the `styles.css` link. 166 pages have it. Run it after adding a page with the site header.
- Colours: `styles.css` section 26, plus the home page menu values at the foot of `homepage-parallax.css`. Light ground `#f6f5f1`, panels `#eeede8` and `#e5e4de`, text `#121215`, accent the dim teal `#0b5555`. The off-white and greys are new values, not from the palette list.
- Dark only, no toggle (`DARK_ONLY` in `tools/add-theme.js`): all of `/cyber-city/`, `/simulations/` (the Tools catalogue and Network Architect), `/cdu-teaching-staff/ai-watermarking-and-provenance.html`, and `/digitalliteracy/`. Their page-level styles hard-code dark panels.
- Not covered: every page without the site header (decks, simulations, crammers, flashcards, client tools). They stay dark.
- Header change in both views: the search field is 170px wide at desktop widths (was 260px) to make room for the toggle, and between 901px and 1279px the header wraps onto a second row when the nav is long. Before this, the search field ran off the right edge at those widths.
- Page-level text colours that needed a light value are listed under "Page-level colours" in section 26 (activity labels, callout labels in the Shadow AI manual, stumble labels, prompt gallery notes, tier cards, library topic list, five CDU teaching staff label styles).

Checked 11 December 2026 in headless Chrome from a local server, all 166 pages: text contrast in light view at 1280px and 390px with no new failures against the dark view, no added horizontal overflow, no new script errors; toggle visible and clickable at 390, 768, 1024, 1280, 1440 and 1920px; the choice carries between pages. One page from each of 26 sections reviewed by eye. Content hidden at load (closed accordions, inactive tabs) and hover states were not checked. Not checked on the live site. Not committed.

Follow-up fixes, 13 December 2026, from a contrast audit of all 166 pages in light view: `--accent-2` in light view darkened from `#0e7474` to `#0b6a6a` (teal code and links on the `#e5e4de` panels now pass 4.5:1); breadcrumb separators take `--text-3` (the Shadow AI manual set them to the border grey); Excel grid header cells (`.xl-grid` th and `.corner`) take the light panel colours instead of their hard-coded dark fills. Re-audit: no remaining failures except false positives (SVG figure text measured by `color` not `fill`, the deliberate redaction bars, video fallback text) and one amber label on `/roper-gulf/session-2.html` at 4.18:1, which reads the same in dark view.

Open for SD: the faint private-access thumbnail beside the home page menu title is more visible on the light ground; `/digitalliteracy/digital-literacy-s1.html` renders unstyled in both views because its `styles.css` link does not resolve (it was like this before).


## Claude Code Commands: Practice Terminal (12 December 2026)

New tool at `/simulations/syntax-crammers/claude-code-commands/index.html`, with a `README.md` beside it. Card added to the Syntax Crammers group of `/simulations/index.html`, after MCP Config JSON, labelled "Open tool". It is not a crammer deck; the Crammer Hub page and its counts were not changed.

- Teaches the Claude Code slash commands from the docs Commands page, read 12 December 2026: 129 table rows, 128 command names. A headline figure labels the parts of one command, then a simulated terminal with the command menu offers four ways to practise: Free play, The road report job (28 steps in the docs workflow order, set at the invented Ironwood Shire Council near Katherine), Which one? (30 choose-one questions, rounds of ten) and From memory (menu off). Below that: how commands behave, every command in eleven groups with search and filters, and a "What is real on this page" section with the source.
- Single file, hand-editable, not generated. Inline styles on the current palette with a Light view button (`ntwi-theme` key); the terminal stays dark in both views. No external JavaScript. Progress is stored in `localStorage` under `ntwi-cc-commands-v1`.
- All content sits in three marked blocks in the one script: `COMMAND DATA`, `QUESTION BANK` and `CORE`. The README says how to edit each. Syntax strings must match the docs exactly.
- After any edit, run `node tools/tests/claude-code-commands/check.js`; it must end with `FAILURES: 0`. Given a fresh copy of the docs page as a second argument, it also lists commands that were added, removed or changed (commands are in the README). The docs change often, so run that form before a delivery.
- Only two phrases are shown as Claude Code's own output (Unknown command; No commands match). Everything else the terminal prints is the page describing the command. `/color` prints the colour name and does not repaint, to keep the retired hues out.
- Tools run: `build-index.js --sync` only, through an `arch -arm64 /usr/bin/git` wrapper (256 entries, 154 dates from git). `add-search.js` and `add-meta.js` were not run: no site header, and the social block is hand-written inside the standard `add-meta.js` markers.
- `tools/index-meta.json` has the page's title, topic ("Prompting & Copilot") and published date (2026-12-12).
- Build notes: `ntworldink-LIVE/claude-code-commands-build-notes.md`, with the items for SD to verify. The docs page as read is kept in `ntworldink-LIVE/claude-code-commands-build/`.
- The docs Commands page was added to the References library (`references/references.js`, category "AI info") at SD's request, 12 December 2026, and the `/references/` last-updated line was moved to that date.

Checked in headless Chrome from `file://` at 1280px and 390px, dark and light, with the site fonts: every mode driven end to end, no overflow, no script errors. Not checked on the live site, on a phone, or with a screen reader. Not committed.


## The Book of Cyber Security Tales for Territory Adults (13 December 2026)

New ten-part interactive cybersecurity explainer series at `/client-access/cyber-tales/index.html` and `/client-access/cyber-tales/episodes/<slug>.html`, linked from a featured illustrated banner card (`.access-feature--tales`) on `/client-access/index.html`.

- Ten standalone chapters starring SD's signature watercolour characters (Plux, Cooper, Charles and Todd), bylined "sh*t you should know but don't": `bitcoin`, `password-manager`, `browser-extension`, `cloud-storage`, `vpn`, `phishing`, `two-factor-authentication`, `algorithm`, `cookies` and `qr-code`.
- Self-contained deliberate exception to the shared-chrome rule, like the other client-access tools and decks: warm parchment storybook stylesheet (`styles/storybook.css`), custom license-free procedural ink-and-wash SVG diagram engine (`engine/ink-wash.js`, variable-pressure spring-damped strokes, off-register watercolour washes and clickable scalloped thought clouds), episode registry (`data/episodes.js`), watercolour character vignettes (`assets/characters/`), and contributor bible (`AGENTS.md` and `README.md`).
- Five playable state-machine stages per chapter (`0. What Plux Thinks` plus four reality steps) with a clickable hand-drawn statechart rules modal and an automated reachability checker (`episodes/<slug>.check.mjs`).
- Client-access visibility: every HTML page carries `<meta name="robots" content="noindex,nofollow">` and chapter-specific Open Graph preview tags. `'cyber-tales'` is listed in `SKIP_DIRS` in both `tools/build-index.js` and `tools/add-meta.js`, keeping all eleven pages out of `sitemap.xml` and `search-index.json` while preserving their custom social share images.
- Verified 13 December 2026: all ten `.check.mjs` statechart tests pass (`5/5` states each, zero dead-ends); driven in Chromium over a local server at 1280px across `/client-access/`, the series hub and all fifty diagram stages with zero console errors or failed requests. Not checked on the live site. Not committed; left in the working tree for SD to review and push.
