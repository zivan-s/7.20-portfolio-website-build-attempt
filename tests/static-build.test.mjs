import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const output = new URL("../static-dist/", import.meta.url);

test("builds a self-contained static site", async () => {
  const html = await readFile(new URL("index.html", output), "utf8");
  const assets = await readdir(new URL("assets/", output));

  assert.match(html, /<title>序 \/ XU — 视觉设计作品集<\/title>/);
  assert.match(html, /<div id="root"><\/div>/);
  assert.ok(assets.some((file) => file.endsWith(".js")));
  assert.ok(assets.some((file) => file.endsWith(".css")));
  await access(new URL("og.png", output));
  await access(new URL("favicon.svg", output));
});
