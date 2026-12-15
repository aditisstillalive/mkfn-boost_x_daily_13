// Checks the drafts in POST_TEXT.md before they are posted, and prints each one's click-to-quote link.
// usage: node tools/drafts.mjs [POST_TEXT.md]
//
// A draft is a "**D<n>.**" heading line naming the make.fun post it quotes (an x.com/makefunai/status/<id> link)
// followed by its text as "> " lines (one post, lines joined with newlines). Each draft is checked for:
//   - X-weighted length with the quote link X appends (a link weighs 23, plus the joining space): at most 280,
//     and the 185-215 band the brief aims for;
//   - @makefunai as a whole word, and one of this bounty's play codes, each code used once across the set;
//   - exactly one question mark, at the very end; "lo", never "lu"; at most one "wkwk" across the set;
//   - a pool post at or above the floor id, each quoted once across the set;
//   - word overlap under 25% against every post the earlier entries (_08 to _12) wrote and against the other drafts,
//     words read as the house compares them: links, make.fun, @mentions and play codes set aside, case and
//     punctuation ignored; overlap = shared distinct words over the union of both posts' distinct words.
// The "[Quote it](...)" link under each draft must be the one this tool builds, so a fixed draft can't leave a stale link.
import { readFileSync } from 'node:fs';

const FILE = process.argv[2] ?? new URL('../POST_TEXT.md', import.meta.url).pathname;
const FLOOR = 2130763312912814529n;
const CODES = [
  'makefun-fishbowl-orange-paper',
  'makefun-badger-pitcher-ladder',
  'makefun-pinwheel-cougar-bucket',
  'makefun-signpost-sundial-gazebo',
];
const EARLIER = ['08', '09', '10', '11', '12'].map((n) => `${process.env.HOME}/workspace/mkfn-boost_x_daily_${n}/POST_TEXT.md`);
const BAND = [185, 215];
const MAX_OVERLAP = 0.25;

const LINK = /https?:\/\/\S+/g;
function weighted(s) {
  let n = 0;
  const bare = s.replace(LINK, () => { n += 23; return ''; });
  for (const ch of bare) {
    const c = ch.codePointAt(0);
    const light = c <= 0x10ff || (c >= 0x2000 && c <= 0x200d) || (c >= 0x2010 && c <= 0x201f) || (c >= 0x2032 && c <= 0x2037);
    n += light ? 1 : 2;
  }
  return n;
}

function words(text) {
  const bare = text
    .replace(LINK, ' ')
    .replace(/makefun-[a-z]+-[a-z]+-[a-z]+/gi, ' ')
    .replace(/@\w+/g, ' ')
    .replace(/\bmake\.fun\b/gi, ' ')
    .toLowerCase();
  return new Set(bare.match(/[\p{L}\p{N}$][\p{L}\p{N}$.,']*[\p{L}\p{N}]|[\p{L}\p{N}]/gu) ?? []);
}

function overlap(a, b) {
  const shared = [...a].filter((w) => b.has(w));
  return { share: shared.length / new Set([...a, ...b]).size, shared };
}

// Every run of consecutive "> " lines in a markdown file is one post.
function quoteBlocks(text) {
  const blocks = [];
  let cur = null;
  for (const line of text.split('\n')) {
    if (line.startsWith('> ')) (cur ??= []).push(line.slice(2));
    else if (cur) { blocks.push(cur.join('\n')); cur = null; }
  }
  if (cur) blocks.push(cur.join('\n'));
  return blocks;
}

function parseDrafts(text) {
  const drafts = [];
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const head = /^\*\*(D\d+)\.\*\*/.exec(lines[i]);
    if (!head) continue;
    let j = i, headText = '';
    while (j < lines.length && lines[j].trim() !== '') headText += lines[j++] + ' ';
    const quoted = /https:\/\/x\.com\/makefunai\/status\/(\d+)/.exec(headText);
    while (j < lines.length && !lines[j].startsWith('> ')) j++;
    const body = [];
    while (j < lines.length && lines[j].startsWith('> ')) body.push(lines[j++].slice(2));
    const link = /\[Quote it\]\((\S+)\)/.exec(lines.slice(j, j + 3).join('\n'));
    drafts.push({ name: head[1], quoted: quoted?.[1], url: quoted?.[0], text: body.join('\n'), link: link?.[1] });
  }
  return drafts;
}

const drafts = parseDrafts(readFileSync(FILE, 'utf8'));
const earlier = EARLIER.flatMap((f) => {
  try { return quoteBlocks(readFileSync(f, 'utf8')).map((t) => ({ from: f.split('/').at(-2), text: t })); }
  catch { return []; }
}).filter((p) => !/\[[^\]]+\]/.test(p.text)); // templates with [placeholders] were never posted

let bad = 0;
const seenCodes = new Map(), seenQuoted = new Map();
let wkwk = 0;
for (const d of drafts) {
  const problems = [];
  if (!d.quoted) problems.push('no make.fun post named in its heading');
  else {
    if (BigInt(d.quoted) < FLOOR) problems.push(`quotes ${d.quoted}, below the pool floor`);
    if (seenQuoted.has(d.quoted)) problems.push(`quotes the same post as ${seenQuoted.get(d.quoted)}`);
    seenQuoted.set(d.quoted, d.name);
  }
  const len = weighted(d.text) + 24;
  if (len > 280) problems.push(`too long: ${len}/280`);
  else if (len < BAND[0] || len > BAND[1]) problems.push(`outside the ${BAND[0]}-${BAND[1]} band: ${len}`);
  if (!/(^|[^A-Za-z0-9_])@makefunai(?![A-Za-z0-9_])/i.test(d.text)) problems.push('no @makefunai tag');
  const codes = d.text.match(/makefun-[a-z]+-[a-z]+-[a-z]+/g) ?? [];
  if (codes.length !== 1 || !CODES.includes(codes[0])) problems.push(`wants one of this bounty's play codes, has ${codes.join(', ') || 'none'}`);
  else if (seenCodes.has(codes[0])) problems.push(`code already used by ${seenCodes.get(codes[0])}`);
  else seenCodes.set(codes[0], d.name);
  const q = (d.text.match(/\?/g) ?? []).length;
  if (q !== 1 || !d.text.trimEnd().endsWith('?')) problems.push(`${q} question mark(s); wants exactly one, at the end`);
  if (/\blu\b/i.test(d.text)) problems.push('"lu" where the voice uses "lo"');
  wkwk += (d.text.match(/wkwk/gi) ?? []).length;

  const mine = words(d.text);
  let worst = { share: 0 };
  for (const p of [...earlier, ...drafts.filter((o) => o !== d).map((o) => ({ from: o.name, text: o.text }))]) {
    const o = overlap(mine, words(p.text));
    if (o.share > worst.share) worst = { ...o, from: p.from };
  }
  if (worst.share >= MAX_OVERLAP) problems.push(`overlap ${Math.round(worst.share * 100)}% with ${worst.from}`);

  const intent = `https://x.com/intent/post?text=${encodeURIComponent(d.text)}&url=${encodeURIComponent(d.url ?? '')}`;
  if (d.link !== intent) problems.push('its [Quote it] link is missing or stale (the right one is printed below)');

  bad += problems.length ? 1 : 0;
  console.log(`${d.name} quotes ${d.quoted} | ${len}/280 | overlap ${Math.round(worst.share * 100)}% (${worst.from ?? '-'}: ${worst.shared?.join(' ') ?? ''})`);
  console.log(problems.length ? `  PROBLEMS: ${problems.join('; ')}` : '  ok');
  console.log(`  ${intent}`);
}
if (wkwk > 1) { console.log(`"wkwk" used ${wkwk} times across the set; at most once`); bad++; }
if (drafts.length < 1 || drafts.length > 4) { console.log(`${drafts.length} drafts; 1 to 4 wanted`); bad++; }
console.log(bad ? `${bad} problem(s)` : `${drafts.length} drafts ok`);
process.exit(bad ? 1 : 0);
