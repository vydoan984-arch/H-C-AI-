import { createServer as createHttpServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

const PAGE_FILE = "WEB HOC VE AI.html";
const PROJECT_DIR = dirname(fileURLToPath(import.meta.url));
const MAX_BODY_BYTES = 8 * 1024;
const MAX_PROMPT_LENGTH = 2000;
const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const SYSTEM_INSTRUCTION = "Bạn là trợ giảng AI cho gia đình mới học AI. Trả lời bằng tiếng Việt dễ hiểu, ngắn gọn, nêu rõ điểm nào cần kiểm chứng và không tự bịa nguồn. Không yêu cầu người dùng đưa mật khẩu, mã OTP hoặc dữ liệu riêng tư.";

function sendJson(response, status, body) {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      const error = new Error("request_too_large");
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("invalid_json");
    error.status = 400;
    throw error;
  }
}

async function handleChat(request, response, settings) {
  if (request.method !== "POST") {
    response.writeHead(405, { allow: "POST" });
    response.end();
    return;
  }
  if (!settings.apiKey) {
    sendJson(response, 503, {
      error: "Gemini chưa được cấu hình. Hãy thêm GEMINI_API_KEY vào .env.local.",
      code: "missing_api_key",
    });
    return;
  }
  if (!String(request.headers["content-type"] || "").toLowerCase().includes("application/json")) {
    sendJson(response, 415, { error: "Yêu cầu cần có định dạng JSON.", code: "unsupported_media_type" });
    return;
  }

  let body;
  try {
    body = await readJson(request);
  } catch (error) {
    const code = error.message === "request_too_large" ? "request_too_large" : "invalid_json";
    const message = code === "request_too_large" ? "Yêu cầu quá lớn." : "Nội dung yêu cầu không hợp lệ.";
    sendJson(response, error.status || 400, { error: message, code });
    return;
  }

  const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt || Array.from(prompt).length > MAX_PROMPT_LENGTH) {
    sendJson(response, 400, { error: "Hãy nhập câu hỏi từ 1 đến 2.000 ký tự.", code: "invalid_prompt" });
    return;
  }

  const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/" +
    settings.model + ":generateContent";
  try {
    const upstream = await settings.fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": settings.apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 600 },
      }),
      signal: AbortSignal.timeout(30000),
    });
    if (!upstream.ok) {
      sendJson(response, 502, {
        error: "Gemini đang bận hoặc chưa khả dụng. Hãy thử lại sau.",
        code: "upstream_error",
      });
      return;
    }
    const data = await upstream.json();
    const text = (data?.candidates?.[0]?.content?.parts || [])
      .map((part) => part.text || "")
      .join("")
      .trim();
    if (!text) {
      sendJson(response, 502, {
        error: "Gemini chưa trả về câu trả lời. Hãy thử diễn đạt lại.",
        code: "empty_response",
      });
      return;
    }
    sendJson(response, 200, { text });
  } catch {
    sendJson(response, 502, {
      error: "Không kết nối được Gemini lúc này. Hãy thử lại sau.",
      code: "upstream_error",
    });
  }
}

async function serveStatic(request, response, pathname) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { allow: "GET, HEAD" });
    response.end();
    return;
  }
  const files = {
    "/": [PAGE_FILE, "text/html; charset=utf-8"],
    ["/" + PAGE_FILE]: [PAGE_FILE, "text/html; charset=utf-8"],
    "/site-content.js": ["site-content.js", "text/javascript; charset=utf-8"],
  };
  const entry = files[pathname];
  if (!entry) {
    sendJson(response, 404, { error: "Không tìm thấy trang.", code: "not_found" });
    return;
  }
  try {
    const content = await readFile(resolve(PROJECT_DIR, entry[0]));
    response.writeHead(200, {
      "content-type": entry[1],
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    });
    response.end(request.method === "HEAD" ? undefined : content);
  } catch {
    sendJson(response, 500, { error: "Không đọc được tệp trang.", code: "page_read_error" });
  }
}

export function createServer(options = {}) {
  const modelCandidate = options.model || process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const model = /^[a-z0-9][a-z0-9.-]{0,100}$/i.test(modelCandidate)
    ? modelCandidate
    : DEFAULT_MODEL;
  const settings = {
    apiKey: options.apiKey ?? process.env.GEMINI_API_KEY ?? "",
    model,
    fetchImpl: options.fetchImpl ?? fetch,
  };
  return createHttpServer(async (request, response) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
    } catch {
      sendJson(response, 400, { error: "Địa chỉ yêu cầu không hợp lệ.", code: "invalid_url" });
      return;
    }
    if (pathname === "/api/chat") {
      await handleChat(request, response, settings);
      return;
    }
    await serveStatic(request, response, pathname);
  });
}

export async function startServer() {
  const port = Number.parseInt(process.env.PORT || "4173", 10);
  const server = createServer();
  await new Promise((resolveListen, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", resolveListen);
  });
  console.log("Học AI Cùng Gia Đình đang chạy tại http://127.0.0.1:" + port);
  return server;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  startServer().catch(() => {
    console.error("Không thể khởi động máy chủ local.");
    process.exitCode = 1;
  });
}
