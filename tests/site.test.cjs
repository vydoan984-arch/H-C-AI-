const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const projectRoot = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(projectRoot, "h_c_ai_c_ng_gia_nh.html"), "utf8");
const contentPath = path.join(projectRoot, "site-content.js");
const content = fs.existsSync(contentPath) ? require(contentPath) : null;

test("homepage explains how to use the learning site", () => {
  assert.match(html, /id="usage-guide"/);
  assert.match(html, /Tôi mới bắt đầu/);
});

test("each goal has a native disclosure with links to existing page sections", () => {
  const trackBlocks = [...html.matchAll(/<details\b[^>]*data-track="(office|study|business)"[^>]*>([\s\S]*?)<\/details>/gi)];
  assert.deepEqual(trackBlocks.map((match) => match[1]).sort(), ["business", "office", "study"]);

  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  for (const [, , block] of trackBlocks) {
    const links = [...block.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
    assert.ok(links.length > 0, "each learning goal should link to an exercise");
    for (const target of links) assert.ok(ids.has(target), `missing section for #${target}`);
  }
});

test("shared content loads before the existing inline page script", () => {
  const sharedScriptIndex = html.indexOf('<script src="site-content.js"></script>');
  const inlineScriptIndex = html.indexOf("<script>", sharedScriptIndex + 1);
  assert.ok(sharedScriptIndex >= 0, "page should load site-content.js");
  assert.ok(inlineScriptIndex > sharedScriptIndex, "shared content must load before inline app code");
});

test("shared content exposes all three learning tracks and a working lookup", () => {
  assert.ok(content, "site-content.js should export an object in Node.js");
  assert.deepEqual(Object.keys(content.learningPaths).sort(), ["business", "office", "study"]);
  for (const trackId of Object.keys(content.learningPaths)) {
    assert.ok(content.getTrackLessons(trackId).length > 0, `${trackId} should have at least one lesson`);
  }
});
