import { beforeEach, expect, it, vi } from "vitest";
import { installRibbon } from "../../src/ribbon.js";

const tag = "yukimiru-environment-ribbon";

beforeEach(() => {
  vi.resetModules();
  document.head.replaceChildren();
  document.body.innerHTML = "<main><button>設定</button></main>";
});

it("content entry renders the production ribbon alongside the app", async () => {
  const button = document.querySelector("button");
  const clicked = vi.fn();
  button.addEventListener("click", clicked);
  await import("../../src/content.js");
  const ribbon = document.querySelector(tag);
  expect(ribbon.dataset.environment).toBe("production");
  expect(ribbon.shadowRoot.querySelector("[role=status]").textContent).toBe(
    "本番環境",
  );
  button.click();
  expect(clicked).toHaveBeenCalledOnce();
});

it("uses local site metadata and preserves the app DOM", () => {
  document.head.innerHTML = '<meta property="og:site_name" content="ユキミル">';
  const application = document.querySelector("main");
  const url = new URL("http://127.0.0.1:3000/history/");
  installRibbon(document, url);
  installRibbon(document, url);
  expect(document.querySelector("main")).toBe(application);
  expect(document.querySelectorAll(tag)).toHaveLength(1);
  expect(
    document.querySelector(tag).shadowRoot.querySelector("span").textContent,
  ).toBe("開発環境");
});

it.each(["http://localhost:3000/", "https://localhost:3001/"])(
  "also identifies the local application by title at %s",
  (address) => {
    document.title = "ユキミル | 屋根雪モニター";
    installRibbon(document, new URL(address));
    expect(document.querySelector(tag).dataset.environment).toBe("development");
  },
);

it.each([
  "http://localhost:3000/",
  "https://example.com/",
  "http://yukimiru.iy0306.com/",
  "ftp://localhost/",
])("does not render on unrelated pages at %s", (address) => {
  document.title = "Other app";
  installRibbon(document, new URL(address));
  expect(document.querySelector(tag)).toBeNull();
  expect(document.body.children).toHaveLength(1);
});
