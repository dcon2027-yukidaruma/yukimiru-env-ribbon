import { chromium, test as base } from "@playwright/test";
import { resolve } from "node:path";

export { expect } from "@playwright/test";

const extensionPath = resolve("dist");

export const test = base.extend({
  // Playwright requires destructured fixture parameters.
  // eslint-disable-next-line no-empty-pattern
  context: async ({}, use) => {
    const context = await chromium.launchPersistentContext("", {
      channel: "chromium",
      args: [
        `--disable-extensions-except=${extensionPath}`,
        `--load-extension=${extensionPath}`,
      ],
      viewport: { width: 1280, height: 800 },
    });

    try {
      await context.route("**/*", (route) => route.abort());
      await use(context);
    } finally {
      await context.close();
    }
  },
  page: async ({ context }, use, testInfo) => {
    const page = context.pages()[0];
    await page.coverage.startJSCoverage({ resetOnNavigation: false });
    try {
      await use(page);
    } finally {
      const entries = (await page.coverage.stopJSCoverage()).filter(({ url }) =>
        /^chrome-extension:\/\/[^/]+\/content\.js$/.test(url),
      );
      await testInfo.attach("extension-coverage", {
        body: JSON.stringify(entries),
        contentType: "application/json",
      });
    }
  },
});

export async function navigate(
  page,
  url,
  { title = "ユキミル | 屋根雪モニター", siteName = "ユキミル" } = {},
) {
  await page.route(url, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html lang="ja">
      <head><meta charset="utf-8"><title>${title}</title>
      <meta property="og:site_name" content="${siteName}">
      <style>span { display: none; } button { position: fixed; top: 12px; right: 12px; }</style></head>
      <body><h1>${title}</h1><button onclick="this.textContent='開いた'">設定</button></body>
    </html>`,
    }),
  );
  await page.goto(url);
  await page.waitForLoadState("networkidle");
}
