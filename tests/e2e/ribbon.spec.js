import { test, expect, navigate } from "./fixtures.js";

const ribbon = "yukimiru-environment-ribbon";

test("installed extension renders a red production ribbon and allows clicks through it", async ({
  page,
}) => {
  await navigate(page, "https://yukimiru.iy0306.com/");
  const host = page.locator(ribbon);
  const status = host.getByRole("status");
  await expect(host).toHaveAttribute("data-environment", "production");
  await expect(status).toHaveText("本番環境");
  await expect(status).toBeVisible();
  await expect(status).toHaveCSS("background-color", "rgb(180, 35, 24)");
  await expect(host).toHaveCSS("position", "fixed");
  await expect(host).toHaveCSS("width", "220px");
  await expect(host).toHaveCSS("height", "220px");
  await expect(status).toHaveCSS("width", "300px");
  await expect(status).toHaveCSS("font-size", "18px");
  await expect(status).toHaveCSS("padding-top", "9px");
  await expect(status).toHaveCSS("padding-bottom", "9px");
  await expect(host).toHaveCSS("pointer-events", "none");
  await page.getByRole("button", { name: "設定" }).click();
  await expect(page.getByRole("button", { name: "開いた" })).toBeVisible();
});

test("shows the blue development ribbon using site metadata on a local route", async ({
  page,
}) => {
  await navigate(page, "http://127.0.0.1:3000/history/", { title: "履歴" });
  const host = page.locator(ribbon);
  await expect(host).toHaveAttribute("data-environment", "development");
  await expect(host.getByRole("status")).toHaveText("開発環境");
  await expect(host.getByRole("status")).toHaveCSS(
    "background-color",
    "rgb(23, 92, 211)",
  );
});

test("recognizes the development title and survives navigation and reload", async ({
  page,
}) => {
  await navigate(page, "http://localhost:3001/", { siteName: "" });
  await expect(page.locator(ribbon)).toHaveAttribute(
    "data-environment",
    "development",
  );
  await page.evaluate(() => history.pushState({}, "", "/settings/"));
  await expect(page.locator(ribbon)).toHaveCount(1);
  await navigate(page, "http://localhost:3001/settings/", { siteName: "" });
  await expect(page.locator(ribbon)).toHaveCount(1);
  await page.reload();
  await expect(page.locator(ribbon)).toHaveCount(1);
  await expect(page.locator(ribbon).getByRole("status")).toHaveText("開発環境");
});

test("ignores the other app on the same local port and switches environments", async ({
  page,
}) => {
  await navigate(page, "http://localhost:3000/", {
    title: "Other app",
    siteName: "Other",
  });
  await expect(page.locator(ribbon)).toHaveCount(0);
  await navigate(page, "https://yukimiru.iy0306.com/settings/");
  await expect(page.locator(ribbon).getByRole("status")).toHaveText("本番環境");
});

test("does not inject into other remote sites even with Yukimiru metadata", async ({
  page,
}) => {
  await navigate(page, "https://example.com/");
  await expect(page.locator(ribbon)).toHaveCount(0);
});

test("also identifies HTTPS local development", async ({ page }) => {
  await navigate(page, "https://localhost:3001/");
  await expect(page.locator(ribbon).getByRole("status")).toHaveText("開発環境");
});
