"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import { SERVICE_ICONS, serviceHrefs } from "./homeData";

const VW = 1000;
const VH = 640;
const CX = VW / 2;
const CY = VH / 2;
const RX = 372;
const RY = 250;

// Usluge kao "sazvežđe": 8 čvorova oko središnje kartice. Linije se iscrtavaju iz centra,
// čvorovi izlaze iz njega, a središnja kartica prikazuje opis usluge koju miš dodirne.
// Dok korisnik ništa ne dodirne, središnja kartica sama obilazi usluge.
export default function HomeServicesHub() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const reduce = useReducedMotion();
  const m = (k: string) => intl.formatMessage({ id: `home.${k}` });
  const hrefs = serviceHrefs(locale);
  const n = hrefs.length;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!inView || touched || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 3200);
    return () => clearInterval(id);
  }, [inView, touched, reduce, n]);

  const nodes = hrefs.map((_, i) => {
    const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
    return { x: CX + RX * Math.cos(a), y: CY + RY * Math.sin(a) };
  });
  const ActiveIcon = SERVICE_ICONS[active];

  return (
    <div
      ref={ref}
      className="relative mx-auto w-full max-w-[1100px]"
      style={{ aspectRatio: `${VW} / ${VH}` }}
      onMouseLeave={() => setTouched(false)}
    >
      {/* Sjaj iza centra */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[100px]"
      />

      {/* Linije od centra do čvorova */}
      <svg aria-hidden="true" viewBox={`0 0 ${VW} ${VH}`} className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="hubLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ea580c" />
            <stop offset="1" stopColor="#fb923c" />
          </linearGradient>
        </defs>
        {nodes.map((p, i) => {
          const on = i === active;
          return (
            <motion.path
              key={i}
              d={`M${CX} ${CY} L${p.x} ${p.y}`}
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : undefined}
              transition={{ duration: 0.7, delay: reduce ? 0 : 0.15 + i * 0.07, ease: [0.23, 1, 0.32, 1] }}
              style={{
                stroke: on ? "url(#hubLine)" : "rgba(255,255,255,0.14)",
                strokeWidth: on ? 2.5 : 1.5,
                strokeDasharray: on ? undefined : "2 7",
                transition: "stroke-width 200ms, stroke 200ms",
              }}
            />
          );
        })}
      </svg>

      {/* Središnja kartica */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-[230px] w-[290px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#12141a]/90 p-6 text-center shadow-2xl shadow-black/40 backdrop-blur">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col items-center"
        >
          <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-xl text-white shadow-lg shadow-orange-600/25">
            <ActiveIcon aria-hidden="true" />
          </span>
          <h3 className="mb-1.5 text-lg font-bold text-white">{m(`services.items.${active}.title`)}</h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-gray-400">{m(`services.items.${active}.text`)}</p>
        </motion.div>
      </div>

      {/* Čvorovi */}
      {hrefs.map((href, i) => {
        const Icon = SERVICE_ICONS[i];
        const on = i === active;
        return (
          <motion.div
            key={href}
            className="absolute z-20"
            style={{ x: "-50%", y: "-50%" }}
            initial={{ left: "50%", top: "50%", opacity: 0, scale: 0.5 }}
            animate={inView ? { left: `${(nodes[i].x / VW) * 100}%`, top: `${(nodes[i].y / VH) * 100}%`, opacity: 1, scale: 1 } : undefined}
            transition={{ type: "spring", duration: reduce ? 0.01 : 0.8, bounce: 0.22, delay: reduce ? 0 : 0.2 + i * 0.07 }}
          >
            <Link
              href={href}
              onMouseEnter={() => {
                setTouched(true);
                setActive(i);
              }}
              onFocus={() => {
                setTouched(true);
                setActive(i);
              }}
              className={`group flex w-[225px] items-center gap-3 rounded-2xl border px-3.5 py-3 text-left backdrop-blur transition duration-200 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                on
                  ? "scale-[1.06] border-orange-500/70 bg-[#1a1612]/95 shadow-xl shadow-orange-600/25"
                  : "border-white/10 bg-[#12141a]/85"
              }`}
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg text-white transition-colors duration-200 ${on ? "bg-gradient-to-br from-orange-600 to-orange-400" : "bg-white/10"}`}>
                <Icon aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold leading-tight text-white">{m(`services.items.${i}.title`)}</span>
                <span className="mt-0.5 block text-xs leading-snug text-gray-400">{m(`services.items.${i}.short`)}</span>
              </span>
              <FaArrowRight className={`h-3 w-3 shrink-0 text-orange-400 transition duration-200 ${on ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"}`} aria-hidden="true" />
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
