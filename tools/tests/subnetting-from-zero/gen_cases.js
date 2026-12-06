// Runs the page's calculation code in Node and prints test cases as JSON.
// Usage, from the repo root:
//   node tools/tests/subnetting-from-zero/gen_cases.js simulations/networking/subnetting-from-zero/index.html > /tmp/subnet-cases.json
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const m = /\/\* ==== CORE START ====[\s\S]*?\/\* ==== CORE END ==== \*\//.exec(html);
if (!m) { throw new Error('core block not found'); }
const mod = { exports: {} };
new Function('module', m[0])(mod);
const S = mod.exports;

// Small seeded generator so runs repeat exactly.
let seed = 20261207;
function rnd() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }

const out = { calc: [], questions: [], fit: [], steps: [] };
// Every prefix from 8 to 30 against 400 random addresses each, plus edge addresses.
for (let p = 8; p <= 30; p++) {
  const ips = [0, 4294967295, S.toInt('10.0.0.0'), S.toInt('192.168.255.255'), S.toInt('172.16.0.1')];
  for (let i = 0; i < 400; i++) { ips.push(Math.floor(rnd() * 4294967296)); }
  ips.forEach((ip, n) => {
    const k = S.calc(ip, p);
    out.calc.push({ ip: S.toDot(ip), p, mask: k.maskDot, network: S.toDot(k.network), broadcast: S.toDot(k.broadcast),
      first: S.toDot(k.firstHost), last: S.toDot(k.lastHost), total: k.total, usable: k.usable,
      idx: k.idx, maskOct: k.maskOct, block: k.block, blockStart: k.blockStart, blockEnd: k.blockEnd, octetValue: k.octetValue });
    for (const f of ['stepMask', 'stepBlock', 'stepNetwork', 'stepBroadcast', 'stepHosts', 'stepRange']) {
      if (n < 45) { out.steps.push(S[f](k)); }
    }
  });
}
for (let n = 1; n <= 70000; n++) { out.fit.push([n, S.prefixForHosts(n)]); }
// Every scenario, segment and question type, 300 draws each.
for (const sc of S.SCENARIOS) {
  for (const seg of sc.segments) {
    for (const type of Object.keys(S.TYPES)) {
      for (let i = 0; i < 300; i++) {
        const q = S.buildQuestion(sc, seg, type, rnd);
        out.questions.push({ sc: sc.id, site: sc.site, seg: seg.id, min: seg.min, max: seg.max, type, kind: q.kind,
          data: q.data, answer: q.answer, answerText: q.answerText, prompt: q.prompt, steps: q.steps,
          selfCheck: S.checkAnswer(q, q.answerText) });
      }
    }
  }
}
out.scenarios = S.SCENARIOS;
process.stdout.write(JSON.stringify(out));
