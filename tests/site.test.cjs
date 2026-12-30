const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const projectRoot = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(projectRoot, "h_c_ai_c_ng_gia_nh.html"), "utf8");
const guide = fs.readFileSync(path.join(projectRoot, "c_m_nang_ki_n_th_c_h_c_ai_cho_gia_nh.md"), "utf8");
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

test("AI basics distinguish AI, model, app, and capability", () => {
  assert.ok(content, "shared content should exist");
  assert.ok(content.terms, "term definitions should exist");
  assert.deepEqual(Object.keys(content.terms).sort(), ["ai", "application", "capability", "model"]);
  for (const term of Object.values(content.terms)) {
    assert.ok(term.definition.length > 20, "each term needs a plain-language definition");
  }
});

test("AI mechanics lesson explains input, learned patterns, output, and mistakes", () => {
  assert.ok(content, "shared content should exist");
  assert.ok(content.lessons?.aiMechanics, "AI mechanics lesson should exist");
  const lesson = content.lessons.aiMechanics;
  assert.ok(lesson.steps.length >= 3);
  assert.match(lesson.whyWrong, /sai|nhầm|bịa/i);
  assert.match(lesson.notHumanThinking, /không.*(suy nghĩ|hiểu).*(như|giống).*người/i);
});

test("AI mechanics and glossary data are rendered into the lesson page", () => {
  assert.match(html, /id="ai-mechanics-steps"/);
  assert.match(html, /id="ai-terms-container"/);
  assert.match(html, /function renderAiMechanics\(/);
  assert.match(html, /renderAiMechanics\(\);/);
});

test("outdated absolute claims about prompt quality and personal data are removed", () => {
  const corpus = `${html}\n${guide}`;
  assert.doesNotMatch(corpus, /chất lượng câu trả lời[^\n.]*80%/i);
  assert.doesNotMatch(corpus, /AI không biết thông tin cá nhân của bạn/i);
});
