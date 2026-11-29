/**
 * Round-2 survey header: wordmark + theme chrome on dark and light.
 *
 *   PLAYWRIGHT_SKIP_WEBSERVER=1 npx playwright test playwright/survey-round2-header.spec.ts
 */
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { expect, test } from "@playwright/test";

const root = join(process.cwd(), "survey-pages");

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};

test("survey Round-2 header wordmark dark and light", async ({ page }) => {
  const server = createServer((req, res) => {
    const urlPath = (req.url || "/").split("?")[0];
    const rel = urlPath === "/" ? "index.html" : urlPath.replace(/^\//, "");
    const file = join(root, rel);
    if (!file.startsWith(root) || !existsSync(file)) {
      res.writeHead(404);
      res.end("missing");
      return;
    }
    const type = TYPES[extname(file)] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" });
    res.end(readFileSync(file));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as { port: number };

  try {
    await page.setViewportSize({ width: 720, height: 280 });
    await page.goto(`http://127.0.0.1:${port}/`);
    await expect(page.getByTestId("survey-round2")).toBeVisible();
    await expect(page.getByTestId("survey-kicker")).toBeVisible();
    const header = page.locator("header.top");
    await expect(header.locator("img.brand-logo")).toBeVisible();
    await expect(header).toHaveScreenshot("survey-r2-header-dark.png", {
      animations: "disabled",
    });

    await page.getByTestId("survey-theme").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(header).toHaveScreenshot("survey-r2-header-light.png", {
      animations: "disabled",
    });
  } finally {
    await new Promise<void>((resolve, reject) =>
      server.close((err) => (err ? reject(err) : resolve())),
    );
  }
});
