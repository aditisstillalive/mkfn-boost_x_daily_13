// Entry for make.fun's boost-x-daily-20261215-2000 ("Boost make.fun's newest posts on X"), Node 22, standard library
// only. The entry is up to 4 quotes by one X account of different posts in make.fun's pool; the house reads POSTS.json
// from the repository and the posts' counts from X. This program checks POSTS.json the way the gate reads it
// (1 to 4 x.com/twitter.com status addresses, distinct post ids, one account, not @makefunai), warns when a post id
// falls outside the bounty's window, and copies the file to the output folder. Its output is the same bytes every run.
//
// Outside the grader: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const OPENS = Date.parse('2026-12-15T20:00:00Z');
const CLOSES = Date.parse('2026-12-16T20:00:00Z');
const TWITTER_EPOCH = 1288834974657n;

// https://x.com/<handle>/status/<id>, twitter.com too, www. or mobile. before either, or /i/web/status/<id>;
// a query or fragment after the id is read past.
const STATUS_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:i\/web|([A-Za-z0-9_]{1,15}))\/status\/(\d+)(?:[?#].*)?$/;

function fail(msg: string): never {
  console.error(`POSTS.json: ${msg}`);
  process.exit(1);
}

let raw = '';
try {
  raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
} catch (err) {
  fail(`could not be read from ${BOT_DIR} (${(err as Error).message})`);
}
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  fail(`not JSON (${(err as Error).message})`);
}
const posts = (parsed as { posts?: unknown })?.posts;
if (!Array.isArray(posts)) fail('needs the list form {"posts": [...]}');
if (posts.length < 1 || posts.length > 4) fail(`names ${posts.length} posts; 1 to 4 are allowed`);

const ids = new Set<string>();
let account: string | undefined; // the gate refuses a post not by the same X account as the first one
for (const [i, url] of posts.entries()) {
  if (typeof url !== 'string') fail(`item ${i + 1} is not a string`);
  if (url.includes('<')) fail(`item ${i + 1} is still the starter's placeholder: put a real post address in`);
  const m = STATUS_URL.exec(url.trim());
  if (!m) fail(`item ${i + 1} is not an X status address: ${url}`);
  const [, handle, id] = m;
  if (handle?.toLowerCase() === 'makefunai') fail(`item ${i + 1} is make.fun's own post`);
  if (handle) {
    account ??= handle.toLowerCase();
    if (handle.toLowerCase() !== account) fail(`item ${i + 1} is by @${handle}, not @${account} like the posts before it`);
  }
  if (ids.has(id)) fail(`item ${i + 1} repeats post ${id}`);
  ids.add(id);
  const ms = Number((BigInt(id) >> 22n) + TWITTER_EPOCH);
  if (ms < OPENS || ms >= CLOSES) console.warn(`warning: post ${id} was made ${new Date(ms).toISOString()}, outside the window`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
console.log(`POSTS.json: ${ids.size} post(s) checked`);
