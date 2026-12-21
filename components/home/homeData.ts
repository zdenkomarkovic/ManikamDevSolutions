import type { IconType } from "react-icons";
import { FaGlobe, FaShoppingCart, FaLaptopCode, FaSyncAlt, FaSearch, FaBullhorn, FaShareAlt, FaServer } from "react-icons/fa";
import type { Locale } from "@/i18n-config";
import { contactHref } from "@/locales/localeLinks";

export const SERVICE_ICONS: IconType[] = [FaGlobe, FaShoppingCart, FaLaptopCode, FaSyncAlt, FaSearch, FaBullhorn, FaShareAlt, FaServer];

/** Redosled mora da prati `home.services.items` u lang/home/*.json */
export function serviceHrefs(locale: Locale): string[] {
  return locale === "en"
    ? [
        "/en/website-development",
        "/en/webshop-development",
        "/en/software-development",
        "/en/website-redesign",
        "/en/seo-optimization",
        "/en/google-ads",
        "/en/social-media",
        contactHref("en"),
      ]
    : [
        "/izrada-sajta",
        "/izrada-web-shopa",
        "/izrada-softvera",
        "/redizajn-migracija",
        "/seo-optimizacija",
        "/google-oglasavanje",
        "/drustvene-mreze",
        contactHref("sr"),
      ];
}

export const EASE = [0.23, 1, 0.32, 1] as const;
