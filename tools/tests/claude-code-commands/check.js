#!/usr/bin/env node
/* Checks for /simulations/syntax-crammers/claude-code-commands/index.html
   Usage, from the repo root:
     node tools/tests/claude-code-commands/check.js [page.html] [commands.md]
   With no commands.md the docs comparison is skipped. To compare with the live docs first run:
     curl -sL -o /tmp/commands.md https://code.claude.com/docs/en/commands.md
   The run must end with FAILURES: 0. */
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const page = process.argv[2] || path.join(__dirname, '../../../simulations/syntax-crammers/claude-code-commands/index.html');
const docsFile = process.argv[3];
const html = fs.readFileSync(page, 'utf8');

function block(name) {
  const a = html.indexOf('/* ==== ' + name + ' START ===='), b = html.indexOf('/* ==== ' + name + ' END ==== */');
  if (a < 0 || b < 0) throw new Error('block not found: ' + name);
  return html.slice(a, b);
}
const ctx = {}; vm.createContext(ctx);
vm.runInContext(block('COMMAND DATA') + '\n' + block('QUESTION BANK') + '\n' + block('CORE'), ctx);
const { COMMANDS, GROUPS, JOB, WHICH, PHASES, menuFor, parseInput, run, initState, grade, memoryPool, ROW, LOOKUP } = ctx;

let fail = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { fail++; console.log('FAIL', msg); } };
const eq = (got, want, msg) => ok(got === want, `${msg}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
const top = t => { const m = menuFor(t); return m.highlight >= 0 ? m.items[m.highlight].cmd.n : null; };
const listed = t => menuFor(t).items.map(i => i.cmd.n);

/* ---- 1. The menu rules stated in the docs ---- */
eq(top('/adddir'), '/add-dir', '/adddir highlights /add-dir');
eq(top('/new'), '/clear', '/new highlights /clear through its alias');
eq(menuFor('/new').items[0].via, '/new', '/new match is marked as an alias');
eq(menuFor('/heap').message, 'No commands match "/heap"', '/heap shows the no-match message');
eq(listed('/heap').length, 0, '/heap lists nothing');
eq(menuFor('/heapdu').message, 'No commands match "/heapdu"', '/heapdu shows the no-match message');
for (const q of JOB) if (q.eg) eq(grade(q, q.eg).verdict, 'right', 'the shown answer is marked right: ' + q.eg);
eq(JOB.filter(q => q.arg && !q.eg).length, 0, 'every step with an argument has a shown answer');
eq(listed('/heapdump').join(), '/heapdump', '/heapdump in full lists the hidden command');
eq(top('/heapdump'), '/heapdump', '/heapdump in full is highlighted');
eq(listed('/setup-bed').length, 0, 'part of a hidden name lists nothing');
eq(top('/cmopact'), null, 'a typo highlights nothing');
ok(listed('/cmopact').includes('/compact'), 'a typo still lists the close match /compact');
eq(parseInput('/cmopact').kind, 'unknown', 'a typo sent as typed is an unknown command');
eq(top('/review'), '/code-review', '/review highlights /code-review (alias row)');
eq(top('/dir'), '/add-dir', 'a word inside the name matches: /dir');
eq(top('/shipreview'), '/code-review', 'separators ignored in an alias: /shipreview');
eq(top('/'), null, 'a bare slash highlights nothing');
ok(listed('/').length > 100 && !listed('/').includes('/heapdump'), 'a bare slash lists the visible commands only');
eq(menuFor('/compact keep').open, false, 'the menu closes once arguments start');
eq(menuFor('hello').open, false, 'no menu without a leading slash');
eq(top('/co'), '/code-review', '/co puts name matches first, in name order');
eq(top('/cost'), '/usage', '/cost highlights /usage');

/* ---- 2. Reading a line ---- */
eq(parseInput('please run /compact now').kind, 'midslash', 'a slash later in the line is not a command');
eq(parseInput('hello there').kind, 'message', 'plain text is a message');
eq(parseInput('   ').kind, 'empty', 'blank line');
eq(parseInput('/NEW road report').target.n, '/clear', 'aliases resolve, any letter case');
eq(parseInput('/new road report').args, 'road report', 'arguments are the text after the name');
eq(parseInput('/design consent').row.n, '/design consent', '/design consent is its own row');
eq(parseInput('/design a poster').row.n, '/design', '/design with a brief is the skill');
eq(parseInput('/code-review /simplify src').kind, 'chain', 'two skills chain');
eq(parseInput('/code-review /simplify src').trailing, 'src', 'chain trailing text');
eq(parseInput('/clear /simplify').kind, 'command', 'a built-in does not chain');
eq(parseInput('/ultrareview 12').row.n, '/ultrareview', 'alias row keeps its own row');
eq(parseInput('/ultrareview 12').target.n, '/code-review', 'alias row resolves to its target');

/* ---- 3. Running commands ---- */
let s = initState(), r;
const go = t => { r = run(s, t); s = r.state; return r; };
const said = re => r.lines.some(l => re.test(l.text || (l.items || []).join(' ')));
go('/effort high'); eq(s.effort, 'high', '/effort high sets the level');
go('/effort banana'); eq(s.effort, 'high', 'an unlisted level changes nothing'); ok(said(/docs list these levels/), 'unlisted level is explained');
go('/model opus'); eq(s.model, 'opus', '/model sets the model');
go('/rewind'); eq(s.model, 'sonnet', '/rewind goes back one step'); eq(s.effort, 'high', '/rewind keeps earlier changes');
go('/color red'); eq(s.color, 'red', '/color accepts a listed colour');
go('/color teal'); eq(s.color, 'red', '/color rejects an unlisted colour');
go('/add-dir'); eq(r.ok, false, '/add-dir with no path is refused'); ok(said(/angle brackets/), 'required argument is explained');
go('/subtask check the links'); eq(s.tasks.length, 1, '/subtask adds background work');
go('/tasks'); ok(said(/check the links/), '/tasks lists it');
const cellsBefore = s.cells; go('/btw what is BOM'); eq(s.cells, cellsBefore, '/btw does not move the meter'); eq(r.fx.side, true, '/btw is flagged as a side answer');
go('/init'); go('/diff'); ok(said(/CLAUDE\.md/), '/diff reports the starter guide after /init');
go('/clear road report'); eq(r.fx.clear, true, '/clear clears the transcript'); eq(s.saved[0], 'road report', '/clear keeps the old conversation by name');
go('/resume road report'); ok(said(/Returned to/), '/resume finds it by name');
go('/rewind'); go('/rewind');
go('/vim'); ok(said(/Removed in v2\.1\.92/), '/vim reports that it was removed'); eq(r.ok, true, 'a removed command still counts as tried');
go('/heapdump'); ok(r.lines.some(l => l.t === 'care' && /credentials/.test(l.text)), '/heapdump carries its warning');
go('/theme'); eq(r.fx.theme, 'toggle', '/theme asks the page to switch view');
go('/config theme=light model=opus'); eq(r.fx.theme, 'light', '/config theme=light'); eq(s.model, 'opus', '/config model=opus');
go('/code-review high --fix 1234'); ok(said(/pull request 1234/) && said(/high effort/) && said(/apply the findings/), '/code-review reads level, flag and target');
go('/ultrareview'); ok(said(/in the cloud/), '/ultrareview is a cloud review'); ok(r.ran.includes('/ultrareview') && r.ran.includes('/code-review'), 'alias row marks both rows');
go('/code-review /simplify /verify tidy up'); eq(r.ran.length, 3, 'a chain of three skills runs three');
go('/a /b'); eq(r.ok, false, 'unknown names do not run');
go('/exit'); eq(s.ended, true, '/exit ends the session');
go('/status'); eq(s.ended, false, 'the next line starts a new session'); eq(s.model, 'sonnet', 'a new session starts from the defaults');
go('/exit'); go('/effort low'); go('/rewind'); eq(s.ended, false, 'rewind after a restart stays in the new session'); eq(s.effort, 'auto', 'rewind after a restart undoes the one change');
s = initState(); for (let i = 0; i < 30; i++) go('/sandbox');
ok(s.cells < 40 && s.cells >= 4, 'the meter compacts itself when full');
/* every command runs without an error and says what it does */
for (const c of COMMANDS) {
  const need = /^\S+\s+<[^>]+>/.test(c.s) && c.st !== 'removed';
  const line = c.variant ? c.n : c.n + (need ? ' something' : '');
  s = initState(); let res;
  try { res = run(s, line); } catch (e) { ok(false, 'run threw for ' + c.n + ': ' + e.message); continue; }
  ok(res.ok && res.lines.length > 0, 'runs: ' + line);
  ok(res.ran.includes(c.n), 'marks itself as run: ' + c.n);
  for (const al of c.a || []) ok(parseInput(al).target.n === c.n, 'alias resolves: ' + al);
}

/* ---- 4. Questions ---- */
eq(JOB.length, 28, 'the job has 28 steps');
const wfNames = COMMANDS.filter(c => c.wf && c.st !== 'alias').map(c => c.n).sort();
const jobNames = [...new Set(JOB.flatMap(j => j.want || []))].filter(n => ROW[n].wf).sort();
eq(jobNames.join(), wfNames.join(), 'the job covers every command the docs place in the workflow');
for (const [i, q] of JOB.entries()) {
  ok(PHASES.some(p => p.id === q.ph), 'job phase ' + i);
  if (q.pick) { eq(q.pick.filter(o => o.ok).length, 1, 'job pick has one right answer ' + i); continue; }
  for (const w of q.want) ok(ROW[w] && !ROW[w].variant, 'job answer exists: ' + w);
  for (const m of Object.keys(q.miss || {})) ok(ROW[m], 'job miss exists: ' + m);
  const bare = q.want[0];
  const g0 = grade(q, bare);
  eq(g0.verdict, q.arg ? 'partial' : 'right', 'job step ' + i + ' bare answer ' + bare);
  eq(grade(q, '/stickers').verdict, 'wrong', 'job step ' + i + ' wrong answer');
}
const full = { 4: '/plan add the 4WD status', 5: '/effort high', 6: '/model opus', 9: '/btw when does the wet start', 11: '/batch add the badge',
  14: '/review --fix', 16: '/code-review ultra', 17: '/new road report' };
for (const [i, t] of Object.entries(full)) eq(grade(JOB[i], t).verdict, 'right', 'job step ' + i + ' full answer ' + t);
eq(grade(JOB[16], '/ultrareview').verdict, 'right', '/ultrareview is accepted for the cloud review');
eq(grade(JOB[8], '/clear').msg, JOB[8].miss['/clear'], 'a look-alike gets its own feedback');
eq(grade(JOB[0], 'init').verdict, 'notcmd', 'no slash is not a command');
for (const [i, q] of WHICH.entries()) {
  eq(q.pick.filter(o => o.ok).length, 1, 'which-one ' + i + ' has one right answer');
  ok(q.pick.every(o => o.ok || o.say), 'which-one ' + i + ' explains each wrong answer');
  ok(['lookalike', 'retired', 'menu', 'care'].includes(q.set), 'which-one set ' + i);
}
eq(memoryPool('workflow').length, 26, 'From memory, docs workflow set');
eq(memoryPool('all').length, COMMANDS.length - 5 - 3 - 1, 'From memory, all commands');
for (const g of GROUPS) ok(memoryPool(g.id).length >= 4, 'From memory, group ' + g.id);
const uses = new Map();
for (const c of memoryPool('all')) { ok(!uses.has(c.use), 'cue is unique: ' + c.n); uses.set(c.use, c.n); }

/* ---- 5. Writing rules for every string the page shows ---- */
const texts = [];
const walk = (v, where) => { if (typeof v === 'string') texts.push([where, v]); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, where + '[' + i + ']')); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, where + '.' + k)); };
walk(COMMANDS.map(c => ({ n: c.n, use: c.use, more: c.more, needs: c.needs, care: c.care })), 'COMMANDS');
walk(JOB.map(q => ({ say: q.say, why: q.why, argHint: q.argHint, miss: q.miss, pick: q.pick })), 'JOB'); walk(WHICH, 'WHICH'); walk(GROUPS, 'GROUPS');
for (const [where, t] of texts) {
  ok(!/[–—←→…]/.test(t), 'dash, arrow or ellipsis character in ' + where);
  for (const sen of t.split(/(?<=[.!?])\s+(?=[A-Z/])/)) {
    const w = sen.trim().split(/\s+/).length;
    ok(w <= 30, w + ' words in ' + where + ': ' + sen);
  }
}
ok(!/[–—]/.test(html), 'em or en dash somewhere in the page');
for (const hex of ['e0983c', 'f2ab52', '7bb37b', 'c96a5c']) ok(!html.toLowerCase().includes(hex), 'retired colour ' + hex);

/* ---- 6. The page against the docs table (optional) ---- */
if (docsFile) {
  const md = fs.readFileSync(docsFile, 'utf8');
  const rows = md.split('\n').filter(l => /^\| `\//.test(l)).map(l => {
    const cells = l.split(/(?<!\\)\|/).slice(1, -1).map(c => c.trim());
    const syntax = [...cells[0].matchAll(/`([^`]+)`/g)].map(m => m[1].replace(/\\\|/g, '|')).join(', ');
    const p = cells.slice(1).join('|');
    const kind = /^\*\*\[Skill\]/.test(p) ? 's' : /^\*\*\[Workflow\]/.test(p) ? 'w' : 'b';
    const aliases = [];
    for (const m of p.matchAll(/(?:Alias(?:es)?:|Also available as)\s*((?:`\/[^`]+`(?:,\s*|\s+and\s+)?)+)/g)) for (const a of m[1].matchAll(/`(\/[^`]+)`/g)) aliases.push(a[1]);
    for (const m of p.matchAll(/((?:`\/[^`]+`(?:,\s*|\s+and\s+)?)+)\s+are aliases/g)) for (const a of m[1].matchAll(/`(\/[^`]+)`/g)) aliases.push(a[1]);
    return { syntax, kind, aliases };
  });
  const bySyn = new Map(COMMANDS.map(c => [c.s, c]));
  eq(COMMANDS.length, rows.length, 'row count, page against docs');
  for (const d of rows) {
    const c = bySyn.get(d.syntax);
    if (!c) { ok(false, 'in the docs, not on the page: ' + d.syntax); continue; }
    eq(c.k, d.kind, 'kind of ' + c.n);
    eq((c.a || []).slice().sort().join(' '), d.aliases.slice().sort().join(' '), 'aliases of ' + c.n);
  }
  for (const c of COMMANDS) ok(rows.some(d => d.syntax === c.s), 'on the page, not in the docs: ' + c.s);
  const hiddenDocs = rows.length && [...md.matchAll(/\| `(\/[a-z-]+)`[^\n]*\[Hidden from the command menu\]/g)].map(m => m[1]).sort().join();
  eq(COMMANDS.filter(c => c.st === 'hidden').map(c => c.n).sort().join(), hiddenDocs, 'hidden commands');
  console.log('Docs table rows compared: ' + rows.length);
}
console.log('Checks run: ' + checks);
console.log('FAILURES: ' + fail);
process.exit(fail ? 1 : 0);
