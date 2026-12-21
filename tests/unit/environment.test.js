import { beforeEach, describe, expect, it } from "vitest";
import { getEnvironment } from "../../src/environment.js";

beforeEach(() => {
  document.head.replaceChildren();
  document.title = "ユキミル | 屋根雪モニター";
});

describe("getEnvironment", () => {
  it.each([
    ["https://yukimiru.iy0306.com/", "production"],
    ["https://yukimiru.iy0306.com/history/?page=2#chart", "production"],
    ["http://localhost:3000/", "development"],
    ["https://localhost:3001/", "development"],
    ["http://127.0.0.1:3000/settings/", "development"],
    ["https://127.0.0.1:3000/", "development"],
    ["http://yukimiru.iy0306.com/", null],
    ["https://yukimiru.iy0306.com:444/", null],
    ["https://api.yukimiru.iy0306.com/", null],
    ["https://yukimiru.iy0306.com.example.org/", null],
    ["https://example.org/", null],
    ["ftp://localhost/", null],
  ])("classifies %s", (address, environment) => {
    expect(getEnvironment(new URL(address), document)).toBe(environment);
  });

  it("recognizes the Open Graph site name", () => {
    document.title = "設定";
    document.head.insertAdjacentHTML(
      "beforeend",
      '<meta property="og:site_name" content="ユキミル">',
    );
    expect(getEnvironment(new URL("http://localhost:3000/"), document)).toBe(
      "development",
    );
  });

  it("ignores unrelated local applications", () => {
    document.title = "Another app";
    document.head.insertAdjacentHTML(
      "beforeend",
      '<meta property="og:site_name" content="Other">',
    );
    expect(
      getEnvironment(new URL("http://localhost:3000/"), document),
    ).toBeNull();
  });

  it("recognizes production even when metadata is unavailable", () => {
    document.head.replaceChildren();
    expect(
      getEnvironment(new URL("https://yukimiru.iy0306.com/"), document),
    ).toBe("production");
  });
});
