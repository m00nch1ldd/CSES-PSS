import { createServer } from "node:http";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn } from "node:child_process";

const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || "0.0.0.0";
const MAX_CODE_BYTES = 200_000;
const MAX_INPUT_BYTES = 50_000;
const COMPILE_TIMEOUT_MS = 8000;
const RUN_TIMEOUT_MS = 3000;

const server = createServer(async (req, res) => {
  setCors(res);

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== "POST" || req.url !== "/run") {
    sendJson(res, 404, { error: "Not found" });
    return;
  }

  try {
    const body = await readJson(req);
    const code = String(body.code || "");
    const input = String(body.input || "");

    if (!code.trim()) {
      sendJson(res, 400, { error: "Missing code" });
      return;
    }
    if (Buffer.byteLength(code) > MAX_CODE_BYTES || Buffer.byteLength(input) > MAX_INPUT_BYTES) {
      sendJson(res, 413, { error: "Code or input is too large" });
      return;
    }

    const result = await compileAndRun(code, input);
    sendJson(res, 200, result);
  } catch (error) {
    sendJson(res, 500, { error: error.message });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`CSES runner listening on http://${HOST}:${PORT}/run`);
});

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

async function readJson(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (Buffer.byteLength(raw) > MAX_CODE_BYTES + MAX_INPUT_BYTES + 4096) {
      throw new Error("Request body is too large");
    }
  }
  return JSON.parse(raw || "{}");
}

async function compileAndRun(code, input) {
  const dir = await mkdtemp(join(tmpdir(), "cses-run-"));
  const source = join(dir, "main.cpp");
  const binary = join(dir, "main");

  try {
    await writeFile(source, code);

    const compiled = await runProcess("g++", ["-std=c++17", "-O2", "-pipe", source, "-o", binary], "", COMPILE_TIMEOUT_MS);
    if (compiled.code !== 0) {
      return {
        status: "compile_error",
        output: "",
        stderr: compiled.stderr || compiled.stdout,
        exitCode: compiled.code
      };
    }

    const executed = await runProcess(binary, [], input, RUN_TIMEOUT_MS);
    return {
      status: executed.timedOut ? "timeout" : "finished",
      output: executed.stdout,
      stderr: executed.stderr,
      exitCode: executed.code
    };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

function runProcess(command, args, input, timeoutMs) {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      stdio: ["pipe", "pipe", "pipe"],
      windowsHide: true
    });

    let stdout = "";
    let stderr = "";
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);

    child.stdout.on("data", (data) => {
      stdout += data.toString();
      if (stdout.length > 100_000) child.kill("SIGKILL");
    });
    child.stderr.on("data", (data) => {
      stderr += data.toString();
      if (stderr.length > 100_000) child.kill("SIGKILL");
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ code, stdout, stderr, timedOut });
    });
    child.stdin.end(input);
  });
}
