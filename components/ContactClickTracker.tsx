"use client";

import { useEffect } from "react";

type Gtag = (...args: unknown[]) => void;

function eventFor(href: string): string | null {
  const h = href.toLowerCase();
  if (h.startsWith("tel:")) return "click_phone";
  if (h.startsWith("mailto:")) return "click_email";
  if (h.startsWith("viber:")) return "click_viber";
  if (h.includes("wa.me/") || h.includes("api.whatsapp.com") || h.startsWith("whatsapp:"))
    return "click_whatsapp";
  return null;
}

export default function ContactClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const name = eventFor(href);
      if (!name) return;
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      gtag?.("event", name, {
        link_url: href,
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
