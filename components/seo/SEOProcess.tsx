"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { FaSearch, FaStar } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";
import { SectionHeading } from "@/components/dark/DarkKit";
import { useStepProgress } from "@/components/dark/useStepProgress";

const STEP_COUNT = 6;
const COMPETITORS = ["primer-konkurent-1.rs", "primer-konkurent-2.rs", "primer-konkurent-3.rs", "primer-konkurent-4.rs", "primer-konkurent-5.rs"];

type Row = { id: string; you: boolean };

export default function SEOProcess() {
  const intl = useMessages();
  const m = (k: string) => intl.formatMessage({ id: `seoOptimization.process.${k}` });
  const listRef = useRef<HTMLOListElement>(null);
  const { active } = useStepProgress(listRef, STEP_COUNT);

  // Korak 0 = 6. mesto, korak 5 = 1. mesto.
  const yourIndex = STEP_COUNT - 1 - active;
  const others = COMPETITORS.slice();
  const rows: Row[] = [];
  for (let i = 0; i < STEP_COUNT; i++) {
    rows.push(i === yourIndex ? { id: "you", you: true } : { id: others.shift() as string, you: false });
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-12">
      <SectionHeading title={m("title")} />

      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        {/* Google rezultati: vaš sajt se penje sa 6. na 1. mesto */}
        <div className="sticky top-16 z-10 lg:top-28 lg:order-2" aria-hidden="true">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0e1117] shadow-2xl shadow-orange-600/10">
            <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 md:gap-3 md:p-4">
              <span className="text-lg font-bold tracking-tight">
                <span className="text-blue-400">G</span>
                <span className="text-red-400">o</span>
                <span className="text-yellow-400">o</span>
                <span className="text-blue-400">g</span>
                <span className="text-green-400">l</span>
                <span className="text-red-400">e</span>
              </span>
              <div className="flex flex-1 items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-gray-300 md:text-sm">
                <FaSearch className="text-gray-500" />
                <span className="truncate">{m("serp.query")}</span>
              </div>
            </div>
            <div className="space-y-1 p-2 md:space-y-2 md:p-4">
              {rows.map((row, i) => (
                <motion.div
                  key={row.id}
                  layout
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className={`flex items-center gap-2.5 rounded-lg border px-2 py-1 md:gap-3 md:rounded-xl md:p-3 ${
                    row.you
                      ? "border-orange-500/60 bg-gradient-to-r from-orange-500/20 to-orange-500/5 shadow-lg shadow-orange-600/20"
                      : "border-white/5 bg-white/[0.03]"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold md:h-8 md:w-8 md:text-sm ${
                      row.you ? "bg-orange-500 text-white" : "bg-white/10 text-gray-400"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    {row.you ? (
                      <div className="flex items-center gap-2 text-sm font-semibold text-white md:text-base">
                        {m("serp.you")}
                        <FaStar className="text-xs text-orange-400" />
                      </div>
                    ) : (
                      <div className="truncate font-mono text-xs text-gray-500 md:text-sm">{row.id}</div>
                    )}
                    <div className="mt-1.5 hidden space-y-1 md:block">
                      <div className={`h-1.5 rounded-full ${row.you ? "w-4/5 bg-orange-300/50" : "w-3/5 bg-white/10"}`} />
                      <div className={`h-1.5 rounded-full ${row.you ? "w-2/3 bg-orange-300/30" : "w-2/5 bg-white/5"}`} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-1.5 text-xs md:py-3 md:text-sm">
              <span className="text-gray-500">{m("serp.position")}</span>
              <motion.span
                key={yourIndex}
                initial={{ scale: 1.5, color: "#fb923c" }}
                animate={{ scale: 1, color: "#ffffff" }}
                transition={{ duration: 0.5 }}
                className="font-mono text-base font-bold md:text-xl"
              >
                #{yourIndex + 1}
              </motion.span>
            </div>
          </div>
        </div>

        <div className="lg:order-1">
          <ol ref={listRef} className="m-0 list-none p-0">
            {Array.from({ length: STEP_COUNT }, (_, i) => i + 1).map((n) => {
              const on = n - 1 <= active;
              return (
                <li key={n} className="flex gap-4 pb-8 last:pb-0 lg:min-h-[22vh]">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-500 ${
                      on
                        ? "bg-gradient-to-br from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-500/30"
                        : "border border-white/15 bg-white/[0.05] text-gray-500"
                    }`}
                  >
                    {n}
                  </div>
                  <div className={`transition-opacity duration-500 ${on ? "opacity-100" : "opacity-50"}`}>
                    <h3 className="text-lg md:text-xl font-bold text-white">{m(`step${n}.title`)}</h3>
                    <p className="mt-2 text-sm md:text-base leading-relaxed text-gray-400">{m(`step${n}.description`)}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-8 rounded-2xl border border-orange-500/30 bg-gradient-to-br from-[#1a1410] to-[#12151c] p-5 md:p-6">
            <div className="text-xs font-semibold uppercase tracking-widest text-orange-400">{m("timeframeTitle")}</div>
            <div className="mt-1 text-3xl font-extrabold text-white">{m("timeframe")}</div>
            <p className="mt-1 text-sm text-gray-400">{m("timeframeNote")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
