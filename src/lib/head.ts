import type { ColorMode } from "./color-mode";

const SATOSHI =
  "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap";

export function fontUrl(font?: string | false) {
  return font === undefined ? SATOSHI : font;
}

export function prePaint(key: string, fallback: ColorMode) {
  const system =
    "matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'";
  const initial = fallback === "system" ? system : `'${fallback}'`;

  return `(function(){try{var s=localStorage.getItem(${JSON.stringify(key)});if(s!=='dark'&&s!=='light'){s=${initial};}document.documentElement.setAttribute('data-theme',s);document.documentElement.setAttribute('data-platform',/Mac|iPhone|iPad/.test(navigator.platform)?'mac':'other');}catch(e){}})();`;
}
