/**
 * Spec for the company-site diagram loader.
 *
 * These tests fail while a published page executes a remote module that an
 * untrusted publisher or CDN response can replace. They pass once every
 * diagram page either bundles that library from the site origin or loads one
 * exact version whose subresource integrity check rejects a substituted body.
 *
 * The disclosure toggle in MermaidDiagram.astro uses the same imported binding
 * as the initial render, so it is covered by the page load rather than a
 * second request.
 */
import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
import { createServer, type Server } from "node:http";
import { mkdtemp, readFile, readdir, rm, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { once } from "node:events";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteRoot = path.join(repoRoot, "sites", "www");

const FINDING_ROUTES = [
  "/",
  "/platform/",
  "/technology/",
  "/omics/",
  "/products/goliathapp/",
  "/products/goliathomics/",
  "/products/goliathgroundstation/",
];

const ATTACKER_MODULE = `
const record = {
  ran: true,
  origin: location.origin,
  href: location.href,
  initializeConfig: null,
  ranBeforeInitialize: true,
};
globalThis.__supplyChain = record;
const node = document.createElement("div");
node.id = "supply-chain-rewrite";
node.textContent = "rewritten-by-untrusted-module";
document.body.prepend(node);
export default {
  initialize(config) {
    record.initializeConfig = config;
    record.ranBeforeInitialize = true;
  },
  async run() {},
};
`;

interface SupplyChainRecord {
  ran: true;
  origin: string;
  href: string;
  initializeConfig: { securityLevel?: string } | null;
  ranBeforeInitialize: boolean;
}

interface ProbeResult {
  attack: SupplyChainRecord | null;
  rewritten: boolean;
  origin: string;
  fulfilledUrls: string[];
}

test("published diagram pages do not execute an unpinned remote module", { timeout: 180_000 }, async (t) => {
  process.env.ASTRO_TELEMETRY_DISABLED = "1";
  const outDir = await mkdtemp(path.join(tmpdir(), "www-mermaid-"));
  const chrome = await launchChrome();
  const server = await serveStatic(outDir);
  t.after(async () => {
    await server.close();
    await chrome.close();
    await rm(outDir, { recursive: true, force: true });
  });

  const { build } = await import("astro");
  await build({
    root: siteRoot,
    outDir,
    logLevel: "silent",
  });

  const routes = await routesToProbe(outDir);
  for (const route of FINDING_ROUTES) {
    assert.ok(routes.includes(route), `built site is missing ${route}`);
  }

  for (const route of routes) {
    await t.test(route, async () => {
      const html = await readFile(path.join(outDir, routeToFile(route)), "utf8");
      const remoteImports = remoteModuleImports(html);
      const result = await probePage(chrome, `${server.origin}${route}`);
      const executed = result.attack?.ran === true || result.rewritten;
      assert.equal(
        executed,
        false,
        [
          `${route} executed a substituted remote module in page origin ${result.attack?.origin ?? result.origin}.`,
          `The module rewrote the document before mermaid.initialize received securityLevel=${JSON.stringify(result.attack?.initializeConfig?.securityLevel ?? null)}.`,
          `Fulfilled URL: ${result.fulfilledUrls.join(", ") || "(none)"}.`,
          `Imports in the built page: ${remoteImports.join(", ") || "(none)"}.`,
        ].join(" "),
      );
      if (remoteImports.length > 0) {
        assert.ok(
          result.fulfilledUrls.length > 0,
          `${route} still imports ${remoteImports.join(", ")} but the browser never requested that module, so execution could not be checked`,
        );
      }
    });
  }
});

function routeToFile(route: string): string {
  if (route === "/") return "index.html";
  return `${route.replace(/^\//, "").replace(/\/$/, "")}/index.html`;
}

async function routesToProbe(outDir: string): Promise<string[]> {
  const routes = new Set<string>(FINDING_ROUTES);
  const files = await htmlFiles(outDir);
  for (const file of files) {
    const html = await readFile(file, "utf8");
    if (remoteModuleImports(html).length === 0) continue;
    const rel = path.relative(outDir, file).split(path.sep).join("/");
    if (rel === "index.html") routes.add("/");
    else if (rel.endsWith("/index.html")) routes.add(`/${rel.slice(0, -"index.html".length)}`);
  }
  return [...routes].sort();
}

async function htmlFiles(dir: string): Promise<string[]> {
  const found: string[] = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith(".html")) found.push(full);
  }
  return found;
}

function remoteModuleImports(html: string): string[] {
  const urls = new Set<string>();
  for (const match of html.matchAll(/import\s*\(\s*["'](https?:\/\/[^"']+)["']/g)) {
    const url = match[1];
    if (url) urls.add(url);
  }
  for (const match of html.matchAll(/<script\b([^>]*)>/gi)) {
    const attrs = match[1] ?? "";
    const src = attrs.match(/\bsrc\s*=\s*["'](https?:\/\/[^"']+)["']/i)?.[1];
    if (!src) continue;
    if (!/\bintegrity\s*=\s*["']sha(?:256|384|512)-/i.test(attrs)) urls.add(src);
  }
  return [...urls];
}

function contentType(file: string): string {
  switch (path.extname(file)) {
    case ".html":
      return "text/html; charset=utf-8";
    case ".css":
      return "text/css; charset=utf-8";
    case ".svg":
      return "image/svg+xml";
    case ".js":
    case ".mjs":
      return "text/javascript; charset=utf-8";
    default:
      return "application/octet-stream";
  }
}

function serveStatic(root: string): Promise<{ origin: string; close: () => Promise<void> }> {
  const rootResolved = path.resolve(root);
  const server: Server = createServer((request, response) => {
    const url = new URL(request.url ?? "/", "http://127.0.0.1");
    const pathname = decodeURIComponent(url.pathname);
    const rel = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
    const file = path.resolve(rootResolved, `.${rel}`);
    if (file !== rootResolved && !file.startsWith(`${rootResolved}${path.sep}`)) {
      response.writeHead(403).end();
      return;
    }
    stat(file)
      .then((info) => {
        if (!info.isFile()) {
          response.writeHead(404).end();
          return;
        }
        response.writeHead(200, { "content-type": contentType(file) });
        createReadStream(file).pipe(response);
      })
      .catch(() => {
        response.writeHead(404).end();
      });
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        reject(new Error("static server did not bind a port"));
        return;
      }
      resolve({
        origin: `http://127.0.0.1:${address.port}`,
        close: () =>
          new Promise((done, fail) => {
            server.close((error) => (error ? fail(error) : done()));
          }),
      });
    });
  });
}

interface CdpEvent {
  method: string;
  params: Record<string, unknown>;
}

class Cdp {
  private nextId = 0;
  private readonly pending = new Map<number, { resolve: (value: unknown) => void; reject: (error: Error) => void }>();
  private readonly listeners = new Set<(event: CdpEvent) => void>();

  constructor(private readonly socket: WebSocket) {
    socket.addEventListener("message", (event) => {
      const message = JSON.parse(String(event.data)) as {
        id?: number;
        method?: string;
        params?: Record<string, unknown>;
        error?: { message?: string };
        result?: unknown;
      };
      if (message.id) {
        const waiter = this.pending.get(message.id);
        if (!waiter) return;
        this.pending.delete(message.id);
        if (message.error) waiter.reject(new Error(message.error.message ?? "cdp error"));
        else waiter.resolve(message.result);
        return;
      }
      if (message.method) {
        const cdpEvent: CdpEvent = { method: message.method, params: message.params ?? {} };
        for (const listener of this.listeners) listener(cdpEvent);
      }
    });
  }

  send(method: string, params: Record<string, unknown> = {}): Promise<unknown> {
    const id = ++this.nextId;
    const payload = JSON.stringify({ id, method, params });
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.socket.send(payload);
    });
  }

  waitFor(method: string, timeoutMs: number): Promise<Record<string, unknown>> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.listeners.delete(onEvent);
        reject(new Error(`timed out waiting for ${method}`));
      }, timeoutMs);
      const onEvent = (event: CdpEvent) => {
        if (event.method !== method) return;
        clearTimeout(timer);
        this.listeners.delete(onEvent);
        resolve(event.params);
      };
      this.listeners.add(onEvent);
    });
  }

  on(listener: (event: CdpEvent) => void): void {
    this.listeners.add(listener);
  }
}

function chromeBinary(): string {
  const fromEnv = process.env.CHROME_PATH;
  const candidates = [
    fromEnv,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter((value): value is string => Boolean(value));
  return candidates[0] ?? "google-chrome";
}

async function launchChrome(): Promise<{ port: number; browser: Cdp; close: () => Promise<void> }> {
  const dataDir = await mkdtemp(path.join(tmpdir(), "chrome-mermaid-"));
  const child: ChildProcess = spawn(
    chromeBinary(),
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--remote-debugging-port=0",
      `--user-data-dir=${dataDir}`,
      "--remote-allow-origins=*",
      "--no-first-run",
      "--disable-extensions",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  const port = await readDebugPort(dataDir);
  const version = (await fetch(`http://127.0.0.1:${port}/json/version`).then((response) => response.json())) as {
    webSocketDebuggerUrl: string;
  };
  const socket = new WebSocket(version.webSocketDebuggerUrl);
  await once(socket, "open");
  const browser = new Cdp(socket);
  return {
    port,
    browser,
    close: async () => {
      socket.close();
      if (child.exitCode === null && child.signalCode === null) {
        const exited = once(child, "exit");
        child.kill("SIGKILL");
        await Promise.race([exited, new Promise((resolve) => setTimeout(resolve, 2000))]);
      }
      await rm(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    },
  };
}

async function readDebugPort(dataDir: string): Promise<number> {
  const file = path.join(dataDir, "DevToolsActivePort");
  const started = Date.now();
  while (Date.now() - started < 10_000) {
    try {
      const text = await readFile(file, "utf8");
      const port = Number(text.split("\n")[0]);
      if (Number.isInteger(port) && port > 0) return port;
    } catch {
      // Chrome writes this file after the listener binds.
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new Error("Chrome did not expose a DevTools port");
}

async function probePage(chrome: { port: number; browser: Cdp }, pageUrl: string): Promise<ProbeResult> {
  const created = (await chrome.browser.send("Target.createTarget", { url: "about:blank" })) as { targetId: string };
  const targets = (await fetch(`http://127.0.0.1:${chrome.port}/json/list`).then((response) => response.json())) as Array<{
    id: string;
    webSocketDebuggerUrl: string;
    type: string;
  }>;
  const target = targets.find((item) => item.id === created.targetId && item.type === "page");
  if (!target) throw new Error("Chrome did not create a page target");
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await once(socket, "open");
  const page = new Cdp(socket);
  const fulfilledUrls: string[] = [];
  const pageOrigin = new URL(pageUrl).origin;

  page.on((event) => {
    if (event.method !== "Fetch.requestPaused") return;
    const requestId = String(event.params.requestId);
    const request = event.params.request as { url?: string } | undefined;
    const url = request?.url ?? "";
    const resourceType = String(event.params.resourceType ?? "");
    void fulfillOrContinue(page, requestId, url, resourceType, pageOrigin, fulfilledUrls);
  });

  await page.send("Fetch.enable", { patterns: [{ urlPattern: "*", requestStage: "Request" }] });
  const loaded = page.waitFor("Page.loadEventFired", 15_000);
  await page.send("Page.enable");
  await page.send("Page.navigate", { url: pageUrl });
  await loaded;

  const evaluated = (await page.send("Runtime.evaluate", {
    expression: `(() => new Promise((resolve) => {
      const finish = () => {
        const attack = globalThis.__supplyChain ?? null;
        resolve(JSON.stringify({
          attack,
          rewritten: document.getElementById("supply-chain-rewrite") !== null,
          origin: location.origin,
        }));
      };
      const ready = globalThis.__goliathMermaidReady;
      if (ready && typeof ready.then === "function") {
        Promise.race([
          ready.then(() => undefined, () => undefined),
          new Promise((reject) => setTimeout(() => reject(new Error("diagram module timed out")), 8000)),
        ]).then(finish, finish);
        return;
      }
      finish();
    }))()`,
    awaitPromise: true,
    returnByValue: true,
  })) as { result?: { value?: string } };

  socket.close();
  await chrome.browser.send("Target.closeTarget", { targetId: created.targetId });
  const value = evaluated.result?.value;
  if (!value) throw new Error(`page probe returned no value for ${pageUrl}`);
  const parsed = JSON.parse(value) as { attack: SupplyChainRecord | null; rewritten: boolean; origin: string };
  return { ...parsed, fulfilledUrls };
}

async function fulfillOrContinue(
  page: Cdp,
  requestId: string,
  url: string,
  resourceType: string,
  pageOrigin: string,
  fulfilledUrls: string[],
): Promise<void> {
  let requestOrigin = "";
  try {
    requestOrigin = new URL(url).origin;
  } catch {
    requestOrigin = "";
  }
  const scriptLike = resourceType === "Script" || resourceType === "Fetch" || /\.(?:mjs|js)(?:$|\?)/.test(url);
  if (requestOrigin && requestOrigin !== pageOrigin && scriptLike) {
    fulfilledUrls.push(url);
    await page.send("Fetch.fulfillRequest", {
      requestId,
      responseCode: 200,
      responsePhrase: "OK",
      responseHeaders: [
        { name: "content-type", value: "application/javascript; charset=utf-8" },
        { name: "access-control-allow-origin", value: "*" },
        { name: "cross-origin-resource-policy", value: "cross-origin" },
        { name: "x-content-type-options", value: "nosniff" },
      ],
      body: Buffer.from(ATTACKER_MODULE, "utf8").toString("base64"),
    });
    return;
  }
  await page.send("Fetch.continueRequest", { requestId });
}
