"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt } from "react-icons/fa";
import { reference1, reference2 } from "@/constants/index";
import { useMessages } from "@/lib/MessagesContext";
import { SectionHeading } from "@/components/dark/DarkKit";
import { EASE } from "./homeData";

const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";

// Pregled referenci: veliki prikaz sajta u "prozoru pregledača" + lista svih sajtova.
// Biranje sa liste, strelice na tastaturi i dugmad levo/desno menjaju prikaz.
export default function HomeReferences() {
  const intl = useMessages();
  const m = (k: string) => intl.formatMessage({ id: `home.references.${k}` });
  const all = useMemo(() => [...reference2, ...reference1], []);
  const n = all.length;
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);
  const item = all[idx];

  const go = (next: number) => {
    const to = (next + n) % n;
    setDir(next > idx ? 1 : -1);
    setIdx(to);
  };

  // Aktivna stavka ostaje vidljiva u listi (skroluje samo listu, ne stranicu)
  useEffect(() => {
    const box = listRef.current;
    const el = box?.querySelector<HTMLElement>(`[data-i="${idx}"]`);
    if (!box || !el) return;
    const horizontal = box.scrollWidth > box.clientWidth + 4 && box.scrollHeight <= box.clientHeight + 4;
    if (horizontal) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    else box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2, behavior: "smooth" });
  }, [idx]);

  // Skok na #reference (link "Reference" u meniju)
  useEffect(() => {
    if (window.location.hash === "#reference") {
      setTimeout(() => document.getElementById("reference")?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(idx + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(idx - 1);
    }
  };

  const navBtn = `flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition duration-150 ease-out active:scale-[0.94] ${HOVER}:hover:border-orange-400/70 ${HOVER}:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400`;

  return (
    <div id="reference" className="scroll-mt-24" onKeyDown={onKey}>
      <SectionHeading title={m("title")} subtitle={m("subtitle")} />

      <div className="grid gap-5 lg:grid-cols-[300px_1fr] lg:gap-8">
        {/* Preview */}
        <div className="lg:order-2">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#12141a] shadow-2xl shadow-black/40">
            {/* Traka pregledača */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-red-400/70" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
                <span className="h-3 w-3 rounded-full bg-green-400/70" />
              </span>
              <span className="min-w-0 flex-1 truncate rounded-md bg-black/30 px-3 py-1 text-center text-xs font-medium text-gray-300 md:text-sm">
                {item.title}
              </span>
            </div>

            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.title} - ${m("visit")}`}
              className="group relative block aspect-[16/10] overflow-hidden"
            >
              <AnimatePresence initial={false} mode="popLayout" custom={dir}>
                <motion.div
                  key={item.link}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 36, scale: 0.985 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: dir * -36 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={item.image}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 800px"
                    alt={`${item.title} - Manikam Web Solutions`}
                    className={`object-cover object-top transition-[object-position] duration-[4500ms] ease-linear ${HOVER}:group-hover:object-bottom`}
                  />
                </motion.div>
              </AnimatePresence>
              <span className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/50 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100">
                <span className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white">
                  {m("visit")}
                  <FaExternalLinkAlt className="h-3 w-3" aria-hidden="true" />
                </span>
              </span>
            </a>
          </div>

          {/* Kontrole ispod prikaza */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <button type="button" onClick={() => go(idx - 1)} aria-label={m("prev")} className={navBtn}>
              <FaChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="min-w-0 text-center">
              <p className="truncate text-base font-bold text-white md:text-lg">{item.title}</p>
              <p className="text-sm font-medium text-gray-400" aria-live="polite">
                {idx + 1} / {n}
              </p>
            </div>
            <button type="button" onClick={() => go(idx + 1)} aria-label={m("next")} className={navBtn}>
              <FaChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Lista: vertikalna na računaru, horizontalna na telefonu */}
        <div className="relative lg:order-1">
          <div
            ref={listRef}
            role="listbox"
            aria-label={m("title")}
            className="flex gap-2 overflow-x-auto pb-2 lg:absolute lg:inset-0 lg:block lg:space-y-2 lg:overflow-y-auto lg:overflow-x-hidden lg:pb-0 lg:pr-2 [scrollbar-color:rgba(255,255,255,0.2)_transparent] [scrollbar-width:thin]"
          >
            {all.map((r, i) => {
              const on = i === idx;
              return (
                <button
                  key={r.link}
                  type="button"
                  role="option"
                  aria-selected={on}
                  data-i={i}
                  onClick={() => go(i)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl border p-2 text-left transition duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 max-lg:w-[190px] lg:w-full ${
                    on
                      ? "border-orange-500/60 bg-orange-500/10"
                      : `border-white/10 bg-white/[0.04] ${HOVER}:hover:border-white/25 ${HOVER}:hover:bg-white/[0.07]`
                  }`}
                >
                  <Image
                    src={r.image}
                    width={96}
                    height={64}
                    quality={50}
                    alt=""
                    sizes="64px"
                    className="h-11 w-16 shrink-0 rounded-md border border-white/10 object-cover object-top"
                  />
                  <span className={`min-w-0 flex-1 truncate text-sm font-semibold ${on ? "text-white" : "text-gray-300"}`}>{r.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Linkovi za pretraživače i čitače ekrana */}
      <ul className="sr-only">
        {all.map((r) => (
          <li key={r.link}>
            <a href={r.link} target="_blank" rel="noopener noreferrer">
              {r.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
