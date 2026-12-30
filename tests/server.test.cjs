const assert = require("node:assert/strict");
const { test, before } = require("node:test");

let createServer;
before(async () => { ({ createServer } = await import("../server.mjs")); });

async function withServer(options, callback) {
  const server = createServer(options);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  try {
    return await callback("http://127.0.0.1:" + address.port);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test("Gemini endpoint requires a server-side API key", async () => {
  let called = false;
  await withServer({ apiKey: "", fetchImpl: async () => { called = true; } }, async (baseUrl) => {
    const response = await fetch(baseUrl + "/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: "Tóm tắt bài học" }) });
    assert.equal(response.status, 503);
    assert.equal((await response.json()).code, "missing_api_key");
    assert.equal(called, false);
  });
});

test("Gemini endpoint rejects empty prompts before contacting Google", async () => {
  let called = false;
  await withServer({ apiKey: "test-key", fetchImpl: async () => { called = true; } }, async (baseUrl) => {
    const response = await fetch(baseUrl + "/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: "   " }) });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).code, "invalid_prompt");
    assert.equal(called, false);
  });
});

test("Gemini endpoint calls generateContent server-side and returns only answer text", async () => {
  const calls = [];
  const fetchImpl = async (url, options) => {
    calls.push({ url: String(url), options });
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: "Hãy kiểm tra ngày tháng trước khi gửi." }] } }] }), { status: 200, headers: { "content-type": "application/json" } });
  };
  await withServer({ apiKey: "server-secret", model: "gemini-3.5-flash-lite", fetchImpl }, async (baseUrl) => {
    const response = await fetch(baseUrl + "/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: "Viết email xin nghỉ phép" }) });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { text: "Hãy kiểm tra ngày tháng trước khi gửi." });
    assert.equal(calls.length, 1);
    assert.match(calls[0].url, /models\/gemini-3\.5-flash-lite:generateContent$/);
    assert.equal(calls[0].options.headers["x-goog-api-key"], "server-secret");
    assert.equal(JSON.parse(calls[0].options.body).contents[0].parts[0].text, "Viết email xin nghỉ phép");
  });
});

test("Gemini endpoint hides upstream failure details", async () => {
  await withServer({ apiKey: "test-key", fetchImpl: async () => new Response("private upstream detail", { status: 429 }) }, async (baseUrl) => {
    const response = await fetch(baseUrl + "/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: "Giải thích AI" }) });
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { error: "Gemini đang bận hoặc chưa khả dụng. Hãy thử lại sau.", code: "upstream_error" });
  });
});

test("local root serves the renamed Vietnamese AI learning page", async () => {
  await withServer({ apiKey: "", fetchImpl: async () => { throw new Error("should not be called"); } }, async (baseUrl) => {
    const response = await fetch(baseUrl + "/");
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /text\/html/);
    assert.match(await response.text(), /9 chương từ làm quen đến thực hành/);
  });
});
