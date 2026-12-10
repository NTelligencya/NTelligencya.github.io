#!/usr/bin/env node
'use strict';

/**
 * add-theme.js
 * ---------------------------------------------------------------------------
 * Adds the light and dark view toggle to every page that carries the site
 * header and links the shared stylesheet.
 *
 * One edit per page, idempotent:
 *   <script src="/theme.js"></script> placed straight after the styles.css
 *   link in <head>. It is not deferred on purpose: the stored choice has to
 *   be applied before the first paint, or a light-view page flashes dark.
 *
 * Pages listed in DARK_ONLY keep the dark view and get no toggle.
 * Pages without <header class="site"> are left alone. That is the decks,
 * simulations, flashcards and client tools, which carry their own colours
 * and are not covered by the light view.
 *
 *   node tools/add-theme.js            apply
 *   node tools/add-theme.js --dry-run  report only
 * ---------------------------------------------------------------------------
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SKIP_DIRS = new Set(['.git', '_to_delete', 'node_modules', 'assets']);
const SCRIPT_TAG = '<script src="/theme.js"></script>';
// Pages that stay dark in both views: their own page styles hard-code dark
// panels, so they get no theme script and no toggle. Paths are relative to
// the repo root; a trailing slash means the whole folder.
const DARK_ONLY = [
  'cyber-city/',
  'simulations/',
  'cdu-teaching-staff/ai-watermarking-and-provenance.html',
  'digitalliteracy/',   // old page whose stylesheet link does not resolve
];
const TAG_LINE = /\n[ \t]*<script src="\/theme\.js"><\/script>/;
const STYLES_LINK = /^([ \t]*)<link\b[^>]*href="[^"]*styles\.css[^"]*"[^>]*>[ \t]*$/m;

function walk(dir, out) {
  out = out || [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(full, out);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

const dryRun = process.argv.includes('--dry-run');
let added = 0, present = 0, noHeader = 0, darkOnly = 0, removed = 0;
const noLink = [];

for (const file of walk(ROOT)) {
  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes('<header class="site"')) { noHeader++; continue; }
  const rel = path.relative(ROOT, file).split(path.sep).join('/');
  if (DARK_ONLY.some((p) => (p.endsWith('/') ? rel.startsWith(p) : rel === p))) {
    darkOnly++;
    if (TAG_LINE.test(html)) { if (!dryRun) fs.writeFileSync(file, html.replace(TAG_LINE, '')); removed++; }
    continue;
  }
  if (html.includes('src="/theme.js"')) { present++; continue; }
  const head = html.slice(0, html.indexOf('</head>'));
  const match = head.match(STYLES_LINK);
  if (!match) { noLink.push(path.relative(ROOT, file)); continue; }
  const at = match.index + match[0].length;
  const next = html.slice(0, at) + '\n' + match[1] + SCRIPT_TAG + html.slice(at);
  if (!dryRun) fs.writeFileSync(file, next);
  added++;
}

console.log((dryRun ? '[dry run] ' : '') + 'theme script added: ' + added +
  ', already present: ' + present + ', kept dark only: ' + darkOnly + (removed ? ' (script removed from ' + removed + ')' : '') +
  ', pages without the site header: ' + noHeader);
if (noLink.length) {
  console.log('Site header but no styles.css link on its own line (' + noLink.length + '), left alone:');
  noLink.forEach((f) => console.log('  ' + f));
}
