"use client";

import { useEffect } from "react";

const TAGS = ["AW-17745015417", "G-E5DEDZ9E2H"];
const SRC = `https://www.googletagmanager.com/gtag/js?id=${TAGS[0]}`;

// gtag funkcija i dataLayer postoje odmah (događaji se redaju u red), a težak gtag.js se
// učitava tek posle prve interakcije ili najkasnije nakon 5 s. Tako ne blokira prikaz.
export default function GoogleTagLoader() {
  useEffect(() => {
    const w = window as unknown as { dataLayer: unknown[]; gtag?: (...a: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    if (!w.gtag) {
      w.gtag = function () {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer.push(arguments);
      };
      w.gtag("js", new Date());
      TAGS.forEach((t) => w.gtag!("config", t));
    }

    let loaded = false;
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    const load = () => {
      if (loaded) return;
      loaded = true;
      events.forEach((e) => window.removeEventListener(e, load));
      clearTimeout(timer);
      const el = document.createElement("script");
      el.async = true;
      el.src = SRC;
      document.head.appendChild(el);
    };
    events.forEach((e) => window.addEventListener(e, load, { passive: true, once: true }));
    const timer = window.setTimeout(load, 5000);
    return () => {
      events.forEach((e) => window.removeEventListener(e, load));
      clearTimeout(timer);
    };
  }, []);

  return null;
}
