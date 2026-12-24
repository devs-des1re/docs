import type { Announcement, Fonts } from "../types";
import { dismissedKey } from "./announcement";
import type { ColorMode } from "./color-mode";

const SATOSHI =
  "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap";

export function fontUrl(fonts?: Fonts) {
  return fonts?.url === undefined ? SATOSHI : fonts.url;
}

export function fontHost(fonts?: Fonts) {
  return fonts?.url === undefined ? "https://cdn.fontshare.com" : "";
}

function announcementScript(announcement?: Announcement) {
  if (!announcement?.dismissible) return "";
  const key = JSON.stringify(dismissedKey(announcement.text)).replace(
    /</g,
    "\\u003c",
  );

  return `if(localStorage.getItem(${key}))document.documentElement.setAttribute('data-announcement','hidden');`;
}

export function prePaint(
  key: string,
  fallback: ColorMode,
  announcement?: Announcement,
) {
  const system =
    "matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'";
  const initial = fallback === "system" ? system : `'${fallback}'`;

  return `(function(){try{var s=localStorage.getItem(${JSON.stringify(key)});if(s!=='dark'&&s!=='light'){s=${initial};}document.documentElement.setAttribute('data-theme',s);document.documentElement.setAttribute('data-platform',/Mac|iPhone|iPad/.test(navigator.platform)?'mac':'other');${announcementScript(announcement)}}catch(e){}})();`;
}
