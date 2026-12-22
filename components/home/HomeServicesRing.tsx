"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import { SERVICE_ICONS, serviceHrefs } from "./homeData";

const R = 38; // poluprečnik prstena u % širine
const CY = 47; // vertikalni centar prstena u % (malo iznad sredine, da ispod stane natpis donjeg čvora)
const EASE = [0.23, 1, 0.32, 1] as const;

// Verzija "sazvežđa" za telefon i tablet: usluge su ikonice na prstenu,
// dodir na ikonicu otvara stranicu usluge, a sredina vodi na stranicu usluge koja je trenutno prikazana.
export default function HomeServicesRing() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const reduce = useReducedMotion();
  const m = (k: string) => intl.formatMessage({ id: `home.${k}` });
  const hrefs = serviceHrefs(locale);
  const n = hrefs.length;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!inView || touched || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 3000);
    return () => clearInterval(id);
  }, [inView, touched, reduce, n]);

  const pts = hrefs.map((_, i) => {
    const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
    return { x: 50 + R * Math.cos(a), y: CY + R * Math.sin(a) };
  });
  const ActiveIcon = SERVICE_ICONS[active];

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[440px] px-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[47%] h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[70px]"
      />

      <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="ringLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ea580c" />
            <stop offset="1" stopColor="#fb923c" />
          </linearGradient>
        </defs>
        <circle cx="50" cy={CY} r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.4" strokeDasharray="1 2" />
        {pts.map((p, i) => (
          <motion.path
            key={i}
            d={`M50 ${CY} L${p.x} ${p.y}`}
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : undefined}
            transition={{ duration: 0.7, delay: reduce ? 0 : 0.15 + i * 0.07, ease: EASE }}
            style={{
              stroke: i === active ? "url(#ringLine)" : "rgba(255,255,255,0.14)",
              strokeWidth: i === active ? 0.9 : 0.5,
              transition: "stroke-width 200ms, stroke 200ms",
            }}
          />
        ))}
      </svg>

      {/* Središnja kartica: vodi na stranicu aktivne usluge */}
      <Link
        href={hrefs[active]}
        className="absolute left-1/2 top-[47%] z-10 flex h-[42%] w-[44%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#12141a]/90 p-2.5 text-center shadow-2xl shadow-black/40 backdrop-blur active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
      >
        <motion.span
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="flex flex-col items-center"
        >
          <span className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-600 to-orange-400 text-sm text-white">
            <ActiveIcon aria-hidden="true" />
          </span>
          <span className="text-[13px] font-bold leading-tight text-white">{m(`services.items.${active}.title`)}</span>
          <span className="mt-1 line-clamp-2 text-[10.5px] leading-snug text-gray-400">{m(`services.items.${active}.short`)}</span>
          <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-orange-400">
            {m("services.more")}
            <FaArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
          </span>
        </motion.span>
      </Link>

      {/* Ikonice na prstenu */}
      {hrefs.map((href, i) => {
        const Icon = SERVICE_ICONS[i];
        const on = i === active;
        return (
          <motion.div
            key={href}
            className="absolute z-20 h-[13%] min-h-[40px] w-[13%] min-w-[40px]"
            style={{ x: "-50%", y: "-50%" }}
            initial={{ left: "50%", top: `${CY}%`, opacity: 0, scale: 0.4 }}
            animate={inView ? { left: `${pts[i].x}%`, top: `${pts[i].y}%`, opacity: 1, scale: on ? 1.15 : 1 } : undefined}
            transition={{ type: "spring", duration: reduce ? 0.01 : 0.7, bounce: 0.25, delay: reduce ? 0 : 0.2 + i * 0.07 }}
          >
            <Link
              href={href}
              aria-label={m(`services.items.${i}.title`)}
              onMouseEnter={() => {
                setTouched(true);
                setActive(i);
              }}
              onFocus={() => {
                setTouched(true);
                setActive(i);
              }}
              className={`relative flex h-full w-full items-center justify-center rounded-full border text-lg backdrop-blur transition-colors duration-200 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                on
                  ? "border-orange-400 bg-gradient-to-br from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-600/40"
                  : "border-white/15 bg-[#12141a]/90 text-orange-300"
              }`}
            >
              <Icon aria-hidden="true" />
              <span
                className={`pointer-events-none absolute left-1/2 w-[76px] -translate-x-1/2 text-center text-[10px] font-semibold leading-tight ${
                  i === 1 || i === n - 1 ? "bottom-full mb-1.5" : "top-full mt-1.5"
                } ${on ? "text-white" : "text-gray-400"}`}
              >
                {m(`services.items.${i}.title`)}
              </span>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
