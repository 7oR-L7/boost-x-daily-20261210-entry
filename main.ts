import { readFileSync } from "node:fs";

type PostsFile = {
  play_code: string;
  posts: string[];
};

const data = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
) as PostsFile;

if (!data.play_code.startsWith("makefun-")) {
  throw new Error("missing play code");
}
if (data.posts.length !== 4) {
  throw new Error(`expected 4 posts, got ${data.posts.length}`);
}
for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`bad post url: ${url}`);
  }
}
if (new Set(data.posts).size !== data.posts.length) {
  throw new Error("duplicate post urls");
}

console.log(`ok: ${data.posts.length} posts, play code ${data.play_code}`);
