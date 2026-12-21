import { beforeEach, expect, it } from "vitest";
import { createRibbon, installRibbon } from "../../src/ribbon.js";

const tag = "yukimiru-environment-ribbon";

beforeEach(() => {
  document.body.replaceChildren();
  document.title = "ユキミル | 屋根雪モニター";
});

it.each([
  ["production", "本番環境", "#b42318"],
  ["development", "開発環境", "#175cd3"],
])("creates an isolated, accessible %s ribbon", (environment, label, color) => {
  const ribbon = createRibbon(document, environment);
  expect(ribbon.localName).toBe(tag);
  expect(ribbon.dataset.environment).toBe(environment);
  expect(ribbon.shadowRoot.querySelector('[role="status"]').textContent).toBe(
    label,
  );
  expect(ribbon.shadowRoot.querySelector("style").textContent).toContain(color);
  expect(ribbon.shadowRoot.querySelector("style").textContent).toContain(
    "pointer-events: none",
  );
});

it("installs once even when invoked repeatedly", () => {
  const url = new URL("https://yukimiru.iy0306.com/");
  installRibbon(document, url);
  installRibbon(document, url);
  expect(document.querySelectorAll(tag)).toHaveLength(1);
});

it("leaves unrelated pages untouched", () => {
  installRibbon(document, new URL("https://example.com/"));
  expect(document.querySelector(tag)).toBeNull();
});
