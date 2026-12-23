import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join } from "node:path";
import { chromium, type BrowserContextOptions } from "playwright-core";

const TYPES: Record<string, string> = {
  ".css": "text/css",
  ".html": "text/html",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
};

function serve(root: string) {
  return createServer((request, response) => {
    const url = new URL(request.url || "/", "http://localhost");
    let path = join(root, decodeURIComponent(url.pathname));
    if (existsSync(path) && statSync(path).isDirectory()) {
      path = join(path, "index.html");
    }

    const found = existsSync(path);
    const file = found ? path : join(root, "404.html");
    response.writeHead(found ? 200 : 404, {
      "content-type": TYPES[extname(file)] || "application/octet-stream",
    });
    response.end(readFileSync(file));
  });
}

export async function openSite(root: string) {
  const server = serve(root);
  await new Promise<void>((done) => server.listen(0, done));
  const origin = `http://localhost:${(server.address() as AddressInfo).port}`;
  const browser = await chromium.launch({
    channel: process.platform === "win32" ? "msedge" : "chrome",
  });

  return {
    async visit(path: string, options: BrowserContextOptions = {}) {
      const context = await browser.newContext({
        baseURL: origin,
        viewport: { width: 1440, height: 900 },
        ...options,
      });
      await context.route(
        (url) => url.origin !== origin,
        (route) => route.abort(),
      );
      const page = await context.newPage();
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(path, { waitUntil: "networkidle" });

      return { page, errors, close: () => context.close() };
    },
    async close() {
      await browser.close();
      server.close();
    },
  };
}
