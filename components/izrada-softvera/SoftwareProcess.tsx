"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useMessages } from "@/lib/MessagesContext";

const STEP_COUNT = 6;
const COMMANDS = [
  "analyze --requirements",
  "design --wireframes --architecture",
  "build --sprint",
  "test --all --security",
  "deploy --production",
  "support --monitor",
];

export default function SoftwareProcess() {
  const intl = useMessages();
  const reduceMotion = useReducedMotion() ?? false;
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 55%", "end 70%"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(STEP_COUNT - 1, Math.max(0, Math.floor(p * STEP_COUNT)));
    setActive((cur) => (cur === next ? cur : next));
  });

  const titles = Array.from({ length: STEP_COUNT }, (_, i) =>
    intl.formatMessage({ id: `software.process.step${i + 1}.title` })
  );
  const descriptions = Array.from({ length: STEP_COUNT }, (_, i) =>
    intl.formatMessage({ id: `software.process.step${i + 1}.description` })
  );
  const shown = reduceMotion ? STEP_COUNT - 1 : active;
  const percent = Math.round(((shown + 1) / STEP_COUNT) * 100);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-12">
      <h2 className="mb-10 md:mb-14 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "software.process.title" })}
      </h2>

      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        {/* Terminal - zalepljen dok se skroluje */}
        <div className="sticky top-20 z-10 lg:top-28" aria-hidden="true">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07090d] shadow-2xl shadow-orange-600/10">
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <span className="h-3 w-3 rounded-full bg-green-500/70" />
              <span className="ml-3 font-mono text-xs text-gray-500">manikam@project: ~</span>
            </div>
            <div className="space-y-2 p-4 font-mono text-[11px] leading-relaxed sm:text-sm md:p-5">
              {COMMANDS.map((cmd, i) => {
                const done = i < shown || (reduceMotion && i <= shown);
                const current = i === shown && !reduceMotion;
                const visible = i <= shown;
                return (
                  <motion.div
                    key={cmd}
                    initial={false}
                    animate={{ opacity: visible ? 1 : 0.18, x: visible ? 0 : -6 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="flex flex-wrap items-center gap-x-2">
                      <span className="text-orange-400">$</span>
                      <span className={visible ? "text-gray-100" : "text-gray-600"}>{cmd}</span>
                      {current && (
                        <motion.span
                          className="inline-block h-3.5 w-1.5 bg-orange-400"
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        />
                      )}
                    </div>
                    {visible && (
                      <div className={`pl-4 ${done ? "text-green-400" : "text-orange-300"}`}>
                        {done ? "✓" : "›"} {titles[i]}
                        {current ? "..." : ""}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
            <div className="border-t border-white/10 px-4 py-3 md:px-5">
              <div className="mb-1 flex justify-between font-mono text-xs text-gray-500">
                <span>progress</span>
                <span>{percent}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-orange-600 to-orange-400"
                  initial={false}
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Koraci - ceo tekst je uvek u HTML-u */}
        <ol ref={listRef} className="m-0 list-none p-0">
          {titles.map((title, i) => {
            const on = reduceMotion || i <= shown;
            return (
              <li key={i} className="relative flex gap-4 pb-10 last:pb-0 lg:min-h-[22vh]">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold transition-colors duration-500 ${
                    on
                      ? "bg-gradient-to-br from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-500/30"
                      : "border border-white/15 bg-white/[0.05] text-gray-500"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className={`transition-opacity duration-500 ${on ? "opacity-100" : "opacity-50"}`}>
                  <h3 className="text-lg md:text-xl font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm md:text-base leading-relaxed text-gray-400">{descriptions[i]}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <p
        className="mx-auto mt-10 max-w-3xl rounded-2xl border border-orange-500/30 bg-gradient-to-br from-[#1a1410] to-[#12151c] p-5 md:p-6 text-center text-gray-300 [&_strong]:font-semibold [&_strong]:text-white"
        dangerouslySetInnerHTML={{ __html: intl.formatMessage({ id: "software.process.agile.subtitle" }) }}
      />
    </div>
  );
}
