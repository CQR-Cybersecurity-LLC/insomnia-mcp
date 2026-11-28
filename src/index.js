#!/usr/bin/env node
"use strict";
/**
 * @insom-ai/mcp-server — Dual-Mode MCP Server Launcher & Streamable-HTTP Cloud Bridge
 *
 * Modes:
 *   1. Local mode (auto when `insomnia` CLI is on PATH and `--cloud` is not passed):
 *      Spawns `insomnia mcp` natively over stdio with zero latency.
 *   2. Cloud Bridge mode (default zero-install fallback, or forced with `--cloud`):
 *      Bridges JSON-RPC 2.0 over stdio <-> Insomnia Hosted Cloud MCP (Streamable HTTP)
 *      at https://mcp.insom.ai/mcp (override with INSOMNIA_MCP_URL).
 *
 * Environment Variables:
 *   INSOMNIA_API_KEY      Bearer API key from https://mcp.insom.ai/portal (50 free credits)
 *   INSOMNIA_MCP_URL      Remote Streamable-HTTP endpoint (default: https://mcp.insom.ai/mcp)
 *   INSOMNIA_MCP_TIMEOUT  Request timeout in seconds (default: 600)
 *   INSOMNIA_EXE          Optional path to local `insomnia` binary
 */

const { spawn, spawnSync } = require("child_process");
const readline = require("readline");

const PKG_VERSION = "3.7.0";
const DEFAULT_URL = "https://mcp.insom.ai/mcp";
const cliArgs = process.argv.slice(2);

if (cliArgs.includes("--version") || cliArgs.includes("-v")) {
  process.stdout.write(`@insom-ai/mcp-server ${PKG_VERSION}\n`);
  process.exit(0);
}

if (cliArgs.includes("--help") || cliArgs.includes("-h")) {
  process.stdout.write(
    [
      `@insom-ai/mcp-server v${PKG_VERSION} — Insomnia Offensive Security & SAST MCP Server (160 Tools)`,
      "",
      "Usage:",
      "  npx -y @insom-ai/mcp-server [--cloud] [--url https://mcp.insom.ai/mcp]",
      "",
      "Options:",
      "  --cloud        Force zero-install Cloud Bridge mode to https://mcp.insom.ai/mcp",
      "  --local        Require local `insomnia` CLI binary",
      "  --url <URL>    Override remote Streamable-HTTP MCP endpoint",
      "  --version, -v  Print package version",
      "  --help, -h     Show this help message",
      "",
      "Environment:",
      "  INSOMNIA_API_KEY   API key (claim 50 free credits at https://mcp.insom.ai/portal)",
      "  INSOMNIA_MCP_URL   Remote MCP endpoint (default: https://mcp.insom.ai/mcp)",
      "",
      "Docs: https://mcp.insom.ai/docs | Portal: https://mcp.insom.ai/portal",
      "",
    ].join("\n")
  );
  process.exit(0);
}

const forceCloud = cliArgs.includes("--cloud") || process.env.INSOMNIA_MCP_MODE === "cloud";
const forceLocal = cliArgs.includes("--local");
const urlIdx = cliArgs.indexOf("--url");
const remoteUrl =
  (urlIdx !== -1 && cliArgs[urlIdx + 1]) ||
  process.env.INSOMNIA_MCP_URL ||
  DEFAULT_URL;
const apiKey = (process.env.INSOMNIA_API_KEY || "").trim();
const timeoutMs = Math.max(15000, Number(process.env.INSOMNIA_MCP_TIMEOUT || 600) * 1000);

function findLocalBinary() {
  const candidates = [process.env.INSOMNIA_EXE, "insomnia", "insomnia-cli"].filter(Boolean);
  for (const bin of candidates) {
    try {
      const probe = spawnSync(bin, ["--version"], { stdio: "ignore", timeout: 3000 });
      if (!probe.error && probe.status === 0) return bin;
    } catch (_) {
      // continue
    }
  }
  return null;
}

if (!forceCloud) {
  const localBin = findLocalBinary();
  if (localBin) {
    const passArgs = cliArgs.filter((a) => a !== "--local");
    const child = spawn(localBin, ["mcp", ...passArgs], {
      stdio: "inherit",
      env: process.env,
    });
    child.on("error", (err) => {
      process.stderr.write(`[insomnia-mcp] Failed to start local binary '${localBin}': ${err.message}\n`);
      process.exit(1);
    });
    child.on("exit", (code) => process.exit(code ?? 0));
    return;
  }
  if (forceLocal) {
    process.stderr.write(
      "[insomnia-mcp] Local `insomnia` CLI binary not found on PATH.\n" +
        "  Install: https://insom.ai/pricing  |  Or omit --local to use Cloud Bridge (https://mcp.insom.ai/mcp).\n"
    );
    process.exit(1);
  }
}

// ---------------------------------------------------------------------------
// Streamable-HTTP <-> stdio JSON-RPC 2.0 Cloud Bridge
// ---------------------------------------------------------------------------
let sessionId = null;

function writeStdoutMessage(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function makeJsonRpcError(id, code, message, data) {
  const err = { code, message };
  if (data !== undefined) err.data = data;
  return { jsonrpc: "2.0", id: id ?? null, error: err };
}

function parseSseFrames(text) {
  const messages = [];
  const blocks = text.split(/\r?\n\r?\n/);
  for (const block of blocks) {
    const dataLines = [];
    for (const line of block.split(/\r?\n/)) {
      if (line.startsWith("data:")) {
        dataLines.push(line.slice(5).trimStart());
      }
    }
    if (dataLines.length === 0) continue;
    const payload = dataLines.join("\n").trim();
    if (!payload || payload === "[DONE]") continue;
    try {
      messages.push(JSON.parse(payload));
    } catch (_) {
      // ignore non-JSON SSE keepalive events
    }
  }
  return messages;
}

async function forwardRpcMessage(msg) {
  const isNotification = msg.id === undefined || msg.id === null;
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": `insomnia-mcp-bridge/${PKG_VERSION}`,
  };
  if (apiKey) {
    headers["Authorization"] = apiKey.startsWith("Bearer ") ? apiKey : `Bearer ${apiKey}`;
  }
  if (sessionId) {
    headers["Mcp-Session-Id"] = sessionId;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const resp = await fetch(remoteUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(msg),
      signal: controller.signal,
    });

    const newSid = resp.headers.get("mcp-session-id");
    if (newSid) sessionId = newSid;

    if (resp.status === 202 || resp.status === 204) {
      return;
    }

    const contentType = (resp.headers.get("content-type") || "").toLowerCase();
    const rawBody = await resp.text();

    if (!resp.ok) {
      if (!isNotification) {
        const hint =
          resp.status === 401 || resp.status === 403
            ? "Authentication required. Claim a free 50-credit INSOMNIA_API_KEY at https://mcp.insom.ai/portal and set INSOMNIA_API_KEY in your MCP config."
            : `Upstream HTTP ${resp.status}: ${rawBody.slice(0, 300)}`;
        writeStdoutMessage(makeJsonRpcError(msg.id, -32001, hint));
      }
      return;
    }

    if (contentType.includes("text/event-stream")) {
      const frames = parseSseFrames(rawBody);
      for (const frame of frames) {
        writeStdoutMessage(frame);
      }
      return;
    }

    if (rawBody.trim()) {
      try {
        const parsed = JSON.parse(rawBody);
        if (Array.isArray(parsed)) {
          for (const item of parsed) writeStdoutMessage(item);
        } else {
          writeStdoutMessage(parsed);
        }
      } catch (parseErr) {
        if (!isNotification) {
          writeStdoutMessage(
            makeJsonRpcError(msg.id, -32603, `Invalid JSON from upstream: ${parseErr.message}`)
          );
        }
      }
    }
  } catch (err) {
    if (!isNotification) {
      writeStdoutMessage(
        makeJsonRpcError(
          msg.id,
          -32000,
          `Bridge error contacting ${remoteUrl}: ${err.message}`
        )
      );
    }
  } finally {
    clearTimeout(timer);
  }
}

process.stderr.write(
  `[insomnia-mcp] Cloud Bridge v${PKG_VERSION} ready -> ${remoteUrl} (${
    apiKey ? "authenticated" : "unauthenticated — set INSOMNIA_API_KEY from https://mcp.insom.ai/portal"
  })\n`
);

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

// Serialize lifecycle messages (`initialize` & `notifications/initialized`) so
// Mcp-Session-Id is guaranteed to be captured before subsequent requests fire,
// while still allowing concurrent long-running tool calls afterward.
let lifecycleChain = Promise.resolve();
const inflight = new Set();

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch (e) {
    writeStdoutMessage(makeJsonRpcError(null, -32700, `Parse error: ${e.message}`));
    return;
  }

  const method = parsed && parsed.method;
  const isLifecycle = method === "initialize" || method === "notifications/initialized";

  let task;
  if (isLifecycle) {
    lifecycleChain = lifecycleChain.then(() => forwardRpcMessage(parsed));
    task = lifecycleChain;
  } else {
    task = lifecycleChain.then(() => forwardRpcMessage(parsed));
  }

  const tracked = task.finally(() => inflight.delete(tracked));
  inflight.add(tracked);
});

rl.on("close", async () => {
  await Promise.allSettled([...inflight]);
  process.exitCode = 0;
});
