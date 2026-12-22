"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import { ChevronDown } from "lucide-react";
import { FaPhone, FaGlobe, FaShoppingCart, FaLaptopCode, FaSyncAlt, FaSearch, FaBullhorn, FaShareAlt } from "react-icons/fa";
import type { IconType } from "react-icons";
import { getNavList, getLocalizedPath } from "@/locales/navUtils";
import { homeHref } from "@/locales/localeLinks";
import logo from "../public/images/logo-mark.png";

const EASE = [0.23, 1, 0.32, 1] as const;
const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";
const PHONE = "+381641967267";
const PHONE_PRETTY = "+381 64 196 7267";

function iconFor(route: string): IconType {
  if (/web-?shop/.test(route)) return FaShoppingCart;
  if (/softver|software/.test(route)) return FaLaptopCode;
  if (/redizajn|redesign/.test(route)) return FaSyncAlt;
  if (/seo/.test(route)) return FaSearch;
  if (/google|ads/.test(route)) return FaBullhorn;
  if (/drustvene|social/.test(route)) return FaShareAlt;
  return FaGlobe;
}

export default function Header() {
  const pathname = usePathname() ?? "/";
  const locale = pathname.startsWith("/en") ? "en" : "sr";
  const navList = getNavList(locale);
  const switchLocale = locale === "en" ? "sr" : "en";
  const switchHref = getLocalizedPath(pathname, switchLocale);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState<number | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Zatvori menije pri promeni stranice i na Escape
  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
    setMobileDropdownOpen(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (route?: string) => {
    if (!route) return false;
    const path = route.split("#")[0];
    if (route.includes("#")) return false;
    if (path === "/" || path === "/en") return pathname === path;
    return pathname === path || pathname.startsWith(path + "/");
  };

  const openMenu = (i: number) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDropdown(i);
  };
  const closeMenu = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  const linkBase =
    "relative py-2 text-[15px] font-semibold uppercase tracking-wide transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded";

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 animate-slide-down text-white transition-[background-color,border-color,box-shadow] duration-300 ${
        isScrolled || isMenuOpen
          ? "border-b border-white/10 bg-[#0b0d12]/85 shadow-lg shadow-black/20 backdrop-blur-xl"
          : "border-b border-transparent bg-[#0b0d12]/30 backdrop-blur-md"
      }`}
    >
      <nav className="container mx-auto px-4 py-2.5 md:px-16" aria-label={locale === "en" ? "Main navigation" : "Glavna navigacija"}>
        <div className="flex items-center justify-between gap-2 md:gap-4">
          {/* Logo */}
          <Link
            href={homeHref(locale)}
            className="flex shrink-0 items-center gap-3 rounded-full transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            <Image src={logo} alt="Manikam Web Solutions logo" sizes="90px" className="h-10 w-auto md:h-12" priority />
            <span className="hidden flex-col leading-none [font-family:var(--font-geist-sans),Arial,sans-serif] md:flex">
              <span className="text-[22px] font-black uppercase tracking-[0.04em]">Manikam</span>
              <span className="mt-1 bg-gradient-to-r from-orange-500 to-amber-300 bg-clip-text text-[10px] font-bold uppercase tracking-[0.34em] text-transparent">
                Web Solutions
              </span>
            </span>
          </Link>

          {/* Navigacija - desktop */}
          <div className="hidden items-center gap-8 md:flex">
            {navList.map((item, i) => {
              if (item.submenu) {
                const active = item.submenu.some((s) => isActive(s.route));
                return (
                  <div key={i} className="relative" onMouseEnter={() => openMenu(i)} onMouseLeave={closeMenu}>
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={openDropdown === i}
                      onClick={() => setOpenDropdown(openDropdown === i ? null : i)}
                      className={`${linkBase} flex items-center gap-1 ${active || openDropdown === i ? "text-orange-400" : `text-white ${HOVER}:hover:text-orange-400`}`}
                    >
                      {item.title}
                      <ChevronDown className={`h-4 w-4 transition-transform duration-200 ease-out ${openDropdown === i ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence>
                      {openDropdown === i && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -4, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: EASE }}
                          style={{ transformOrigin: "top left" }}
                          className="absolute left-0 top-full z-50 pt-3"
                        >
                          <ul className="grid w-[460px] grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-[#12141a]/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
                            {item.submenu.map((sub, j) => {
                              const Icon = iconFor(sub.route);
                              const subActive = isActive(sub.route);
                              return (
                                <li key={j}>
                                  <Link
                                    href={sub.route}
                                    className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold normal-case transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                                      subActive ? "bg-orange-500/15 text-white" : `text-gray-200 ${HOVER}:hover:bg-white/[0.07] ${HOVER}:hover:text-white`
                                    }`}
                                  >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-600 to-orange-400 text-sm text-white shadow-md shadow-orange-600/25">
                                      <Icon aria-hidden="true" />
                                    </span>
                                    {sub.title}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              if (!item.route) return null;
              const active = isActive(item.route);
              return (
                <Link
                  key={i}
                  href={item.route}
                  aria-current={active ? "page" : undefined}
                  className={`group ${linkBase} ${active ? "text-orange-400" : `text-white ${HOVER}:hover:text-orange-400`}`}
                >
                  {item.title}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-gradient-to-r from-orange-600 to-orange-400 transition-transform duration-200 ease-out ${
                      active ? "scale-x-100" : `scale-x-0 ${HOVER}:group-hover:scale-x-100`
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Telefon + jezik + hamburger */}
          <div className="flex shrink-0 items-center gap-1.5 md:gap-3">
            <a
              href={`tel:${PHONE}`}
              onClick={() => window.gtag_report_conversion?.(`tel:${PHONE}`)}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-orange-600 to-orange-400 px-3 py-2 text-[13px] font-bold text-white shadow-lg shadow-orange-600/25 transition-transform duration-150 ease-out active:scale-[0.97] md:gap-2 md:px-4 md:text-[15px] ${HOVER}:hover:-translate-y-0.5`}
            >
              <FaPhone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="max-[359px]:hidden">{PHONE_PRETTY}</span>
            </a>
            <Link
              href={switchHref}
              hrefLang={switchLocale}
              aria-label={switchLocale === "en" ? "Switch to English" : "Prebaci na srpski"}
              className={`rounded-full border border-white/25 bg-white/[0.06] px-2.5 py-1.5 text-xs font-bold uppercase transition-colors duration-150 active:scale-[0.97] md:text-sm ${HOVER}:hover:border-orange-400/70 ${HOVER}:hover:text-orange-300`}
            >
              {switchLocale}
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label={isMenuOpen ? (locale === "en" ? "Close menu" : "Zatvori meni") : locale === "en" ? "Open menu" : "Otvori meni"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 md:h-10 md:w-10 bg-white/[0.06] transition-transform duration-150 ease-out active:scale-[0.94] md:hidden"
            >
              {isMenuOpen ? <AiOutlineClose className="h-5 w-5" /> : <RxHamburgerMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobilni meni */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-white/10 md:hidden"
          >
            <div className="container mx-auto px-4 pb-6 pt-3">
              <ul className="space-y-1">
                {navList.map((item, i) => {
                  if (item.submenu) {
                    const expanded = mobileDropdownOpen === i;
                    return (
                      <li key={i}>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setMobileDropdownOpen(expanded ? null : i)}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-bold uppercase tracking-wide active:bg-white/[0.06]"
                        >
                          {item.title}
                          <ChevronDown className={`h-5 w-5 text-orange-400 transition-transform duration-200 ease-out ${expanded ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: EASE }}
                              className="overflow-hidden"
                            >
                              {item.submenu.map((sub, j) => {
                                const Icon = iconFor(sub.route);
                                return (
                                  <li key={j}>
                                    <Link
                                      href={sub.route}
                                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold active:bg-white/[0.06] ${isActive(sub.route) ? "text-orange-400" : "text-gray-200"}`}
                                    >
                                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-600 to-orange-400 text-sm text-white">
                                        <Icon aria-hidden="true" />
                                      </span>
                                      {sub.title}
                                    </Link>
                                  </li>
                                );
                              })}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  }
                  if (!item.route) return null;
                  return (
                    <li key={i}>
                      <Link
                        href={item.route}
                        aria-current={isActive(item.route) ? "page" : undefined}
                        className={`block rounded-xl px-3 py-3 text-base font-bold uppercase tracking-wide active:bg-white/[0.06] ${isActive(item.route) ? "text-orange-400" : ""}`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
