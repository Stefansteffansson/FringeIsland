#!/usr/bin/env node
/**
 * canon-pack.js — generates the canon pack, a condensed deep bible, from the
 * Universe Bible (`docs/fringeisland-thinking/bible--fringeisland-universe.md`).
 *
 * The canon pack is the one file any Claude loads to know what FringeIsland is
 * when it works on backdrop combinations (the backdrop lab,
 * `docs/planning/backdrop-lab/`). It is never edited by hand: the Bible is the
 * authority, this script cuts the pack from it, and the pack names the Bible
 * commit it was cut from. Change the selection here, not in the pack.
 *
 * What it carries: chapter 1 (the short read) whole; the sections a backdrop
 * builds on, verbatim (SECTIONS below); the open-questions index (chapter 8);
 * the glossary entries (chapter 9) without their platform notes. What it leaves
 * out: the rest of chapters 2-7 (mechanics, growth detail, governance), the
 * retired-names table. Links are flattened to their text, because the pack
 * lives in another folder and is pasted into Claude.ai, where they would break.
 *
 * Usage (from the repo root):
 *   npm run canon:pack            write the pack
 *   npm run canon:pack -- --check exit 1 if the pack is stale against the Bible
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BIBLE = 'docs/fringeisland-thinking/bible--fringeisland-universe.md';
const OUT = 'docs/planning/backdrop-lab/canon-pack--deep-bible-condensed.md';

// The sections a backdrop builds on, in Bible order. Numbers are the Bible's own.
const SECTIONS = [
  '2.1', // the map at a glance
  '2.4', // two worlds: Nalome and Marath
  '2.5', // the three reaches
  '2.6', // time
  '3.6', // NPCs: the movers of a backdrop
  '3.7', // the kinds of being at a glance
  '4.1', // what the universe is for
  '4.2', // the three questions and the three perspectives
  '4.9', // the two ways of engaging
  '5.1', '5.2', '5.3', '5.4', '5.5', '5.6', '5.7', '5.8', '5.9', '5.10', '5.13', // story, whole but for the first hour and lineage; 5.13 the blueprint
  '6.10', // who holds the canon
];

const crypto = require('crypto');
const bibleText = fs.readFileSync(path.join(ROOT, BIBLE), 'utf8').replace(/\r\n/g, '\n');
const bibleHash = crypto.createHash('sha256').update(bibleText).digest('hex').slice(0, 12);

// Split into blocks at every ## or ### heading.
const lines = bibleText.split('\n');
const blocks = [];
let cur = null;
for (const line of lines) {
  const m = line.match(/^(#{2,3}) (.*)$/);
  if (m) {
    cur = { level: m[1].length, title: m[2], body: [] };
    blocks.push(cur);
  } else if (cur) {
    cur.body.push(line);
  }
}
const num = (b) => (b.title.match(/^(\d+(?:\.\d+)?)[. ]/) || [])[1];
const find = (n) => {
  const b = blocks.find((x) => num(x) === n);
  if (!b) throw new Error(`canon-pack: section ${n} not found in the Bible — update SECTIONS`);
  return b;
};

const flatten = (s) =>
  s
    .replace(/<a id="[^"]*"><\/a>/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

const out = [];
const blockText = (b, hashes) => `${hashes} ${b.title}\n\n${flatten(b.body.join('\n'))}`;

// Chapter 1, whole.
out.push(blockText(find('1'), '##'));

// The selected sections, grouped under their chapter headings.
let lastChapter = null;
for (const n of SECTIONS) {
  const ch = n.split('.')[0];
  if (ch !== lastChapter) {
    out.push(`## ${find(ch).title}`);
    lastChapter = ch;
  }
  out.push(blockText(find(n), '###'));
}

// Chapter 8, the open-questions index.
out.push(blockText(find('8'), '##'));

// Chapter 9, glossary entries without platform/origin notes.
const entries = blocks.find((b) => b.level === 3 && b.title === 'Entries');
if (!entries) throw new Error('canon-pack: glossary "Entries" not found');
const glossary = entries.body
  .join('\n')
  .split(/\n\s*\n/)
  .map((p) => p.trim())
  .filter((p) => p.startsWith('**'))
  .map((p) => flatten(p.replace(/\s*\*(Platform|Origin|Substrate|Name):[^*]*\*/g, '')));
out.push(`## Glossary — the vocabulary authority (entries, without platform notes)\n\n${glossary.join('\n\n')}`);

const header = `# The canon pack — the deep bible, condensed

**Generated, never edited by hand.** Cut from the Universe Bible (\`${BIBLE}\`) by \`scripts/canon-pack.js\`; regenerate with \`npm run canon:pack\`. Source fingerprint: \`bible:${bibleHash}\`. If the Bible has changed since, this pack is stale: \`npm run canon:pack -- --check\` says so.

**Tier: deep bible.** It carries the backdrop, which is never surfaced in the experience and never given to authors in the story bible. It is for the canon keepers and the backdrop lab only (\`docs/planning/backdrop-lab/README.md\`).

**What is in it:** chapter 1, the short read, whole; the sections a backdrop builds on, verbatim: the map, the two worlds, the three reaches and time (chapter 2), NPCs and the kinds of being (chapter 3), what the universe is for, the three questions and the two ways of engaging (chapter 4), all of chapter 5 on story except the first hour and the design lineage, and who holds the canon (chapter 6); the open-questions index (chapter 8); the glossary entries (chapter 9). **What is left out:** the rest of chapters 2 to 7, and the retired names. When the pack is not enough, the Bible is the authority; the pack never wins against it. Links are flattened to plain text; section numbers are the Bible's own.`;

const pack = `${header}\n\n---\n\n${out.join('\n\n')}\n`;
const outPath = path.join(ROOT, OUT);

if (process.argv.includes('--check')) {
  const existing = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8').replace(/\r\n/g, '\n') : '';
  if (existing !== pack) {
    console.error(`canon-pack: STALE — ${OUT} does not match the Bible (bible:${bibleHash}). Run npm run canon:pack.`);
    process.exit(1);
  }
  console.log(`canon-pack: current (bible:${bibleHash}).`);
} else {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, pack);
  console.log(`canon-pack: wrote ${OUT} — ${pack.length} chars, ${glossary.length} glossary entries (bible:${bibleHash}).`);
}
