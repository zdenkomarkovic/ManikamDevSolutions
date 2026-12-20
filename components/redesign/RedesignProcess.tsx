"use client";

import { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { FaArrowsAltH, FaCheckCircle, FaClock } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";
import { SectionHeading } from "@/components/dark/DarkKit";
import { useStepProgress } from "@/components/dark/useStepProgress";

const STEP_COUNT = 6;

export default function RedesignProcess() {
  const intl = useMessages();
  const m = (k: string) => intl.formatMessage({ id: `redesignMigration.process.${k}` });
  const listRef = useRef<HTMLOListElement>(null);
  const { active, progress, reduceMotion } = useStepProgress(listRef, STEP_COUNT);

  // Linija razdvajanja (0..100%) prati skrol: levo je stari sajt, desno novi
  const split = useTransform(progress, (p) => `${Math.round(Math.min(1, Math.max(0, p)) * 100)}%`);
  const clip = useTransform(progress, (p) => `inset(0 ${100 - Math.round(Math.min(1, Math.max(0, p)) * 100)}% 0 0)`);
  const staticClip = "inset(0 0% 0 0)";

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-12">
      <SectionHeading title={m("title")} />

      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        {/* Pre / posle: novi sajt se otkriva prelaskom linije */}
        <div className="sticky top-20 z-10 lg:top-28" aria-hidden="true">
          <div className="mb-2 flex justify-between px-1 text-[11px] font-semibold uppercase tracking-widest md:text-xs">
            <span className="text-gray-500">{m("before")}</span>
            <span className="text-orange-400">{m("after")}</span>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-orange-600/10">
            {/* STARI SAJT */}
            <div className="absolute inset-0 bg-[#cfcfc6] p-3 text-[#555] md:p-4" style={{ fontFamily: "Georgia, serif" }}>
              <div className="mb-2 flex items-center justify-between border-b border-[#999] pb-1 text-[10px] md:text-xs">
                <span className="font-bold">Moja Firma d.o.o.</span>
                <span className="flex items-center gap-1"><FaClock /> ...</span>
              </div>
              <div className="mb-2 h-3 w-2/3 bg-[#aaa]" />
              <div className="mb-3 space-y-1">
                <div className="h-1.5 w-full bg-[#bbb]" />
                <div className="h-1.5 w-11/12 bg-[#bbb]" />
                <div className="h-1.5 w-4/5 bg-[#bbb]" />
              </div>
              <div className="mb-3 grid grid-cols-3 gap-1.5">
                <div className="aspect-video bg-[#b5b5ac]" />
                <div className="aspect-video bg-[#b5b5ac]" />
                <div className="aspect-video bg-[#b5b5ac]" />
              </div>
              <div className="h-2 w-1/3 border border-[#888]" />
            </div>

            {/* NOVI SAJT */}
            <motion.div
              className="absolute inset-0 bg-[#0b0d12] p-3 md:p-4"
              style={{ clipPath: reduceMotion ? staticClip : clip }}
            >
              <div className="mb-3 flex items-center justify-between text-[10px] md:text-xs">
                <span className="font-bold text-white">Moja Firma</span>
                <span className="flex gap-1.5">
                  <span className="h-1.5 w-6 rounded-full bg-white/20" />
                  <span className="h-1.5 w-6 rounded-full bg-white/20" />
                  <span className="h-1.5 w-6 rounded-full bg-orange-400" />
                </span>
              </div>
              <div className="mb-3 rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 p-3 md:p-4">
                <div className="mb-2 h-3 w-3/5 rounded-full bg-white/90" />
                <div className="mb-2 h-1.5 w-4/5 rounded-full bg-white/60" />
                <div className="h-5 w-16 rounded-md bg-white/90 md:h-6 md:w-20" />
              </div>
              <div className="mb-3 grid grid-cols-3 gap-1.5 md:gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="rounded-lg border border-white/10 bg-white/[0.06] p-1.5 md:p-2">
                    <div className="mb-1.5 aspect-video rounded bg-orange-500/30" />
                    <div className="h-1 w-3/4 rounded-full bg-white/30" />
                  </div>
                ))}
              </div>
              <div className="flex gap-1.5">
                {["SEO", "Speed", "Safe"].map((t) => (
                  <span key={t} className="flex items-center gap-1 rounded-full bg-green-500/15 px-2 py-0.5 text-[9px] font-semibold text-green-400 md:text-[11px]">
                    <FaCheckCircle /> {t}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Linija razdvajanja */}
            {!reduceMotion && (
              <motion.div className="absolute inset-y-0 w-0.5 bg-orange-400 shadow-[0_0_16px_rgba(249,115,22,0.9)]" style={{ left: split }}>
                <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-orange-500 text-sm text-white shadow-lg">
                  <FaArrowsAltH />
                </span>
              </motion.div>
            )}
          </div>
        </div>

        <ol ref={listRef} className="m-0 list-none p-0">
          {Array.from({ length: STEP_COUNT }, (_, i) => i + 1).map((n) => {
            const on = n - 1 <= active;
            return (
              <li key={n} className="flex gap-4 pb-8 last:pb-0 lg:min-h-[22vh]">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors duration-500 ${
                    on
                      ? "bg-gradient-to-br from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-500/30"
                      : "border border-white/15 bg-white/[0.05] text-gray-500"
                  }`}
                >
                  {n}
                </div>
                <div className={`transition-opacity duration-500 ${on ? "opacity-100" : "opacity-50"}`}>
                  <h3 className="text-lg md:text-xl font-bold text-white">{m(`steps.${n - 1}.title`)}</h3>
                  <p className="mt-2 text-sm md:text-base leading-relaxed text-gray-400">{m(`steps.${n - 1}.description`)}</p>
                </div>
              </li>
            );
          })}
          <li className="mt-8 list-none rounded-2xl border border-orange-500/30 bg-gradient-to-br from-[#1a1410] to-[#12151c] p-5 md:p-6">
            <h3 className="mb-1 font-bold text-white">{m("guarantee.title")}</h3>
            <p className="text-sm text-gray-300">{m("guarantee.description")}</p>
          </li>
        </ol>
      </div>
    </div>
  );
}
