import { getEnvironment } from "./environment.js";

const tagName = "yukimiru-environment-ribbon";
const environments = {
  production: { label: "本番環境", color: "#b42318" },
  development: { label: "開発環境", color: "#175cd3" },
};

export function createRibbon(document, environment) {
  const { label, color } = environments[environment];
  const host = document.createElement(tagName);
  host.dataset.environment = environment;
  const shadow = host.attachShadow({ mode: "open" });

  const style = document.createElement("style");
  style.textContent = `
    :host {
      all: initial;
      position: fixed;
      inset: 0 0 auto auto;
      display: block;
      width: 220px;
      height: 220px;
      overflow: hidden;
      z-index: 2147483647;
      pointer-events: none;
      user-select: none;
    }
    span {
      position: absolute;
      top: 48px;
      right: -72px;
      width: 300px;
      padding: 9px 0;
      box-sizing: border-box;
      background: ${color};
      color: #fff;
      font: 700 18px/1.4 system-ui, sans-serif;
      text-align: center;
      letter-spacing: 0.12em;
      box-shadow: 0 2px 8px rgb(0 0 0 / 35%);
      white-space: nowrap;
      transform: rotate(45deg);
    }
  `;

  const ribbon = document.createElement("span");
  ribbon.textContent = label;
  ribbon.setAttribute("role", "status");
  shadow.append(style, ribbon);
  return host;
}

export function installRibbon(document, url) {
  const environment = getEnvironment(url, document);
  if (!environment || document.querySelector(tagName)) {
    return;
  }

  document.body.append(createRibbon(document, environment));
}
