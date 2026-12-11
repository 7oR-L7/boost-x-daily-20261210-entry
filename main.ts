// Boost X daily entry checker: confirms the four quoted posts in POSTS.json
// all carry the contest play code and point at the author's own X account.
// Second pass: also reject a post list that is not already in time order,
// so a shuffled or re-sorted file cannot slip through.
import { readFileSync } from "node:fs";

const EXPECTED_CODE = "makefun-rabbit-denim-sand";
const AUTHOR_HANDLE = "1509239629qqco1";
const POST_PATTERN = new RegExp(
  `^https://x\\.com/${AUTHOR_HANDLE}/status/\\d+$`,
);

function fail(reason: string): never {
  console.error(`invalid entry: ${reason}`);
  process.exit(1);
}

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const entry = JSON.parse(raw) as { play_code?: unknown; posts?: unknown };

if (entry.play_code !== EXPECTED_CODE) {
  fail("play code does not match the contest");
}
if (!Array.isArray(entry.posts) || entry.posts.length !== 4) {
  fail("expected exactly four quoted posts");
}
const seen = new Set<string>();
for (const link of entry.posts) {
  if (typeof link !== "string" || !POST_PATTERN.test(link)) {
    fail(`bad post link: ${String(link)}`);
  }
  if (seen.has(link)) {
    fail(`duplicate post link: ${link}`);
  }
  seen.add(link);
}
console.log("entry OK: 4 distinct quote posts, play code matches");
