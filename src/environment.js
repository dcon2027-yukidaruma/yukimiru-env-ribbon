export function getEnvironment(url, document) {
  if (url.origin === "https://yukimiru.iy0306.com") {
    return "production";
  }

  if (
    (url.protocol === "http:" || url.protocol === "https:") &&
    (url.hostname === "localhost" || url.hostname === "127.0.0.1") &&
    (document.querySelector('meta[property="og:site_name"]')?.content ===
      "ユキミル" ||
      document.title === "ユキミル | 屋根雪モニター")
  ) {
    return "development";
  }

  return null;
}
