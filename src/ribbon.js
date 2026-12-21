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
      width: 106px;
      height: 106px;
      overflow: hidden;
      z-index: 2147483647;
      pointer-events: none;
      user-select: none;
    }
    span {
      position: absolute;
      top: 25px;
      right: -43px;
      width: 166px;
      height: 25px;
      box-sizing: border-box;
      background: ${color};
      color: #fff;
      font: 700 12px/25px system-ui, sans-serif;
      text-align: center;
      letter-spacing: 0.08em;
      box-shadow: 0 1px 3px rgb(0 0 0 / 25%);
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
