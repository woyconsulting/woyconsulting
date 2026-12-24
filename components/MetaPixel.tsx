"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { COOKIE_PREFERENCES_EVENT, readCookiePreferences } from "@/lib/cookie-consent";

type Pixel = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; push?: Pixel; loaded?: boolean; version?: string; queue: unknown[][] };
declare global { interface Window { fbq?: Pixel; _fbq?: Pixel } }

const PIXEL_ID = "1685487699978546";
let initialized = false;

function ensurePixel(nonce?: string) {
  if (!window.fbq) {
  const pixel = ((...args: unknown[]) => { if (pixel.callMethod) pixel.callMethod(...args); else pixel.queue.push(args); }) as Pixel;
    pixel.push = pixel;
    pixel.loaded = true;
    pixel.version = "2.0";
    pixel.queue = [];
    window.fbq = pixel;
    window._fbq = pixel;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    if (nonce) script.nonce = nonce;
    document.head.appendChild(script);
  }
  if (!initialized) {
  window.fbq?.("set", "autoConfig", false, PIXEL_ID);
    window.fbq?.("init", PIXEL_ID);
    initialized = true;
  }
  window.fbq?.("consent", "grant");
}

export function trackMetaLead() {
    if (readCookiePreferences()?.marketing !== true) return;
  const variant = new URLSearchParams(window.location.search).get("utm_content");
  if (variant === "strategy_stall" || variant === "2027_priorities") window.fbq?.("trackSingle", PIXEL_ID, "Lead", { content_name: variant });
else window.fbq?.("trackSingle", PIXEL_ID, "Lead");
}

export function MetaPixel({ nonce }: { nonce?: string }) {
  const pathname = usePathname();
  const lastPage = useRef<string | null>(null);
  useEffect(() => {
    const sync = () => {
    if (readCookiePreferences()?.marketing === true) {
    ensurePixel(nonce);
  if (lastPage.current !== pathname) {
    window.fbq?.("trackSingle", PIXEL_ID, "PageView");
  lastPage.current = pathname;
}
} else if (initialized) {
    window.fbq?.("consent", "revoke");
  window.location.reload();
}
};
sync();
  window.addEventListener(COOKIE_PREFERENCES_EVENT, sync);
  window.addEventListener("storage", sync);
  return () => {
  window.removeEventListener(COOKIE_PREFERENCES_EVENT, sync);
  window.removeEventListener("storage", sync);
};
}, [nonce, pathname]);
return null;
}
