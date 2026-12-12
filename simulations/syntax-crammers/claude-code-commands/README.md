# Claude Code Commands: Practice Terminal

Page: `/simulations/syntax-crammers/claude-code-commands/index.html`
Built 12 December 2026. Last changed 12 December 2026.

## What it teaches and for whom

Teaches the slash commands that control a Claude Code session: what each one does, when to reach for it, and how to tell the look-alikes apart. Written for a lecturer or student who is new to Claude Code. No coding knowledge is assumed; terms such as terminal, context window, MCP server, subagent and skill are defined where they first appear.

Security is carried through the practice, not added at the end: permission rules before the first edit, the security review before shipping, the consent screen on bug reports, and the `/heapdump` file that must not be shared.

## What it covers

**Headline figure.** One command, `/plan fix the road report`, with its three parts labelled: slash, name, arguments. The caption explains square brackets (optional) and angle brackets (required). The figure types itself once on load; with reduced motion set, it is drawn complete.

**Practice terminal.** A simulated prompt with the command menu under it. Four ways to practise:

- **Free play.** Run any command. The terminal says what it does in Claude Code, then what changed in the practice terminal. About 40 commands change something you can see: `/context` draws the meter, `/compact` shrinks it, `/rename` labels the prompt bar, `/theme` switches the page between dark view and light view, `/clear` empties the transcript and `/rewind` brings it back. A command card beside the terminal shows syntax, detail, aliases, requirements and any safety point.
- **The road report job.** 28 steps in the order of the docs workflow: first session in a repo, during a task, run work in parallel, before you ship, between sessions, when something is wrong. It covers all 26 commands the docs place in that workflow, plus one choose-one step on the `/heapdump` files. Wrong answers get feedback on what the typed command does; several look-alikes have their own feedback. Progress through the job is stored.
- **Which one?** Rounds of ten from a bank of 30 choose-one questions: look-alikes, removed commands, how the menu behaves, and one on consent.
- **From memory.** The menu is off. The page shows what a command does and the student types its name. Rounds of ten from a chosen set. A missed command comes back later in the round.

**How commands behave.** Four rules from the docs (start of message only, chaining skills, queued while Claude is responding, availability differs by user) and a table of how the menu matches what is typed. Each row has a button that puts the example in the terminal.

**Every command.** All 129 rows of the docs table in eleven groups, with search and filters (not run yet, skills, workflows, hidden from the menu, removed, alias rows). Each row opens for detail and a button that sends it to the terminal. A mark and a word show progress for each row: not run yet, run, recalled.

**What is real on this page.** States which parts come from the docs and which are the page's own, then the source.

## Data and where it came from

- Command names, syntax, aliases, kind (built-in, skill, workflow), hidden and removed status, version and plan requirements: the Commands page of the Claude Code docs, read 12 December 2026. Syntax strings are copied exactly. Descriptions are shortened and rewritten in plain language.
- The six workflow phases and the 27 commands placed in them (26 plus the `/review` alias): the same page, section "Commands across a typical workflow".
- The eleven groups in the list are this page's own sorting. The docs list commands alphabetically.
- The menu rules (highlighting, typos, hidden commands, no-match message) follow the docs section "How the command menu matches what you type". The rule for close matches after a typo is the page's own, because the docs do not define one: one letter out for names typed to 5 or 6 letters, two letters out for 7 or more.
- The practice meter (40 cells, two cells for each command run) is invented and the page says so.
- Ironwood Shire Council (Katherine), its road report page and every step of the job are fictional. The council name is also used in Subnetting from Zero.
- A copy of the docs page as read is kept beside the repo at `ntworldink-LIVE/claude-code-commands-build/commands-2026-12-12.md`. It is not published.

## Sources

- Anthropic. Commands. Claude Code Docs. https://code.claude.com/docs/en/commands. Read 12 December 2026. The page shows no publication date.

## How to edit the content

Everything is in `index.html`, in three marked blocks inside the one script.

- **Commands:** the `COMMANDS` array between `/* ==== COMMAND DATA START ====` and `/* ==== COMMAND DATA END ==== */`. The comment at the top of the block explains each field. `s` (syntax) must match the docs exactly. `use` is one plain instruction and doubles as the cue in From memory, so it must not contain the command's own name and must be different for every command. Groups are in `GROUPS` in the same block.
- **Questions:** `PHASES`, `JOB` and `WHICH` between `/* ==== QUESTION BANK START ====` and `/* ==== QUESTION BANK END ==== */`. A job step has `say` (the situation), `want` (accepted commands), an optional `arg` pattern with `argHint` and `eg` (the answer shown on request), optional `miss` feedback for a named wrong command, and `why`.
- **Rules:** the menu matching, the line reader, the practice results for each command and the marking are between `/* ==== CORE START ====` and `/* ==== CORE END ==== */`. The practice result for a command is its `case` in the `run` function.
- **Prose:** plain HTML in the masthead and in the sections `#behave` and `#real`.
- **Last-updated line:** near the foot of the HTML.

## Checking after an edit

From the repo root:

```
node tools/tests/claude-code-commands/check.js
```

To compare the page with the live docs table as well:

```
curl -sL -o /tmp/commands.md https://code.claude.com/docs/en/commands.md
node tools/tests/claude-code-commands/check.js "" /tmp/commands.md
```

The run must end with `FAILURES: 0`. It checks the menu against the docs' own examples, runs every command, marks every job step, checks that every From memory cue is unique, checks sentence length (30 words at most) and the dash and retired-colour rules, and, when given the docs file, compares every row's syntax, kind, aliases and hidden status. When Claude Code adds, removes or renames a command, the second form lists the differences.

## Links in and out

- In: card in the Syntax Crammers group of `/simulations/index.html`.
- Out: the simulation catalogue; the site home page; the Claude Code docs Commands page.

## Technical notes

- Single file, no external JavaScript. Works from `file://`. The only external request is the Google Fonts stylesheet; without it the page falls back to system fonts.
- Storage: `localStorage` key `ntwi-cc-commands-v1` holds which commands have been run and recalled and the job step reached. The view choice uses the site's `ntwi-theme` key. Both are wrapped so the page works when storage is blocked. "Clear my progress" removes the progress.
- Timers: only the headline figure uses timers. They are registered and cleared on the first key press, the first button press, and when the page is hidden.
- Dark by default, with a Light view button that uses the 11 December 2026 light values. The terminal stays dark in both views, like the message samples on the shared pages.
- Status is always written in words (not run yet, run, recalled; Right, Nearly, Not this one). The three parts of the headline command are told apart by underline style as well as colour.
- `/color` prints the colour name on the prompt bar and does not repaint it, so no off-palette colour is drawn.
- At 680px and below the menu sits above the prompt, so an on-screen keyboard is less likely to cover it. Above that width it sits below the prompt.
- The social block in `<head>` was written by hand inside the standard `tools/add-meta.js` markers; that script will replace it in place if it is run.
- Keyboard: Up and Down move through the menu, Tab accepts a suggestion only while the menu is open, Esc closes the menu, Enter runs. With the menu closed, Tab moves on as usual and the Up arrow recalls earlier lines.
