// Entry for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600, Node 22, standard library
// only): it copies POST.json from the repository root to /output/POST.json,
// where the gate reads it. That is all the program has to do. The entry is
// the post itself: a 9-second video made in this session about the final
// seconds before a contest closes (entries landing, the board locking, the
// last entry slipping in), ending with make.fun's referral end card
// (https://make.fun/press/manifest.json) carrying our referral code
// n3ef4z4f. The video is posted natively on X from a public account with
// make.fun / @makefunai and our play code
// (makefun-whistle-popcorn-honeybee) in the post's text, POST.json names
// the post, and the house reads the post's views and interactions from X.
// Nothing this program writes about the post is scored.
//
// The POST.json this repository ships holds a placeholder address, so the
// gate refuses it as it stands. Replace it with the post's address before
// submitting.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate reads POST.json and refuses anything that does not name an X
// post, so check the shape before copying: a JSON object with a url string
// pointing at x.com or twitter.com. The placeholder address passes this
// shape check; the gate itself refuses it as a post. Deterministic: no
// network, no clock, and the output bytes are the same on every run.
const raw = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
let post: unknown;
try {
  post = JSON.parse(raw);
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
const url = (post as { url?: unknown } | null)?.url;
if (typeof url !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\//.test(url)) {
  console.error('POST.json must hold {"url": "https://x.com/<handle>/status/<id>"}');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
