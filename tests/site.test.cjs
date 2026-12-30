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

test("practice scenarios cover office, study, and business", () => {
  assert.ok(content.practiceScenarios, "practice scenarios should exist");
  assert.deepEqual(
    [...new Set(content.practiceScenarios.map((scenario) => scenario.trackId))].sort(),
    ["business", "office", "study"],
  );
  for (const scenario of content.practiceScenarios) {
    assert.ok(scenario.initialPrompt, `${scenario.trackId} needs an initial prompt`);
    assert.ok(scenario.examplePrompt, `${scenario.trackId} needs an improved prompt`);
    assert.ok(scenario.checks?.length, `${scenario.trackId} needs a verification check`);
  }
});

test("prompt filtering helper handles all and one category without mutating input", () => {
  assert.equal(typeof content.filterPrompts, "function");
  const prompts = [
    { category: "office", title: "Email" },
    { category: "study", title: "Practice" },
  ];
  const all = content.filterPrompts("all", prompts);
  const office = content.filterPrompts("office", prompts);
  assert.deepEqual(all, prompts);
  assert.deepEqual(office, [prompts[0]]);
  assert.equal(prompts.length, 2);
});

test("practice UI renders local text areas and native reveal controls", () => {
  assert.match(html, /id="practice-container"/);
  assert.match(html, /function renderPracticeScenarios\(/);
  assert.match(html, /renderPracticeScenarios\(\);/);
  assert.match(html, /<details/);
  assert.match(html, /textarea/);
});

test("AI capability map covers the main task groups and gives a limitation", () => {
  assert.ok(content.aiGroups, "AI capability groups should exist");
  assert.deepEqual(Object.keys(content.aiGroups).sort(), ["audio", "automation", "coding", "image", "search", "text", "video"]);
  for (const group of Object.values(content.aiGroups)) {
    assert.ok(group.tasks?.length, "each group needs realistic tasks");
    assert.ok(group.limitation, "each group needs a limitation or verification note");
  }
});

test("tool evaluation compass covers purpose, data, checking, limits, and alternatives", () => {
  assert.ok(content.toolChecklist, "tool checklist should exist");
  assert.deepEqual(
    content.toolChecklist.map((item) => item.id).sort(),
    ["alternative", "data", "limits", "purpose", "verification"],
  );
});

test("tool examples include source links and review dates", () => {
  assert.ok(content.toolExamples?.length, "verified tool examples should exist");
  for (const tool of content.toolExamples) {
    assert.match(tool.url, /^https:\/\//);
    assert.match(tool.reviewedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(tool.taskTypes.length > 0);
  }
});

test("capability map and tool compass render in the learning site", () => {
  assert.match(html, /id="ai-groups-container"/);
  assert.match(html, /id="tool-compass-container"/);
  assert.match(html, /function renderToolCompass\(/);
  assert.match(html, /renderToolCompass\(\);/);
  assert.match(html, /type = 'checkbox'/);
});

test("deepfake safety advice relies on independent verification, not visual tells", () => {
  const corpus = `${html}\n${guide}`;
  assert.doesNotMatch(corpus, /mắt ít chớp|miệng lệch tiếng|ngón tay[^\n.]*méo/i);
  assert.match(corpus, /gọi lại[^\n.]*số|gọi lại[^\n.]*người thân/i);
});

test("keyboard focus is visible and navigation buttons name their controlled sections", () => {
  assert.match(html, /:focus-visible\s*\{/);
  const navButtons = [...html.matchAll(/<button\b[^>]*data-tab="([^"]+)"[^>]*>/g)];
  assert.ok(navButtons.length > 0);
  for (const match of navButtons) {
    assert.match(match[0], new RegExp(`aria-controls="tab-${match[1]}"`));
  }
});

test("page status and responsive viewport are exposed accessibly", () => {
  assert.match(html, /name="viewport" content="width=device-width, initial-scale=1\.0"/);
  assert.match(html, /id="toast"[^>]*role="status"[^>]*aria-live="polite"/);
  assert.match(html, /practice-input-[^`]+/);
  assert.match(html, /label\.htmlFor = `practice-input-/);
});

test("lesson and prompt examples have readable HTML fallbacks without JavaScript", () => {
  assert.match(html, /id="ai-mechanics-steps"[^>]*>\s*<li/);
  assert.match(html, /id="ai-terms-container"[^>]*>[\s\S]*?Mô hình AI/);
  assert.match(html, /id="ai-groups-container"[^>]*>[\s\S]*?Văn bản/);
  assert.match(html, /id="prompts-container"[^>]*>[\s\S]*?Prompt mẫu/);
  assert.match(html, /id="practice-container"[^>]*>[\s\S]*?Prompt gợi ý/);
  assert.match(html, /id="tool-compass-container"[^>]*>[\s\S]*?type="checkbox"/);
  assert.match(html, /id="tool-examples-container"[^>]*>[\s\S]*?ChatGPT/);
  assert.match(html, /id="quiz-container"[^>]*>[\s\S]*?Kiểm tra lại thông tin/);
  assert.match(html, /steps\.replaceChildren\(\)/);
  assert.match(html, /terms\.replaceChildren\(\)/);
});

test("copy feedback checks command success and explains the manual fallback", () => {
  assert.match(html, /copied = document\.execCommand\('copy'\)/);
  assert.match(html, /Trình duyệt chưa sao chép/);
  assert.match(html, /Ctrl\+C/);
});
