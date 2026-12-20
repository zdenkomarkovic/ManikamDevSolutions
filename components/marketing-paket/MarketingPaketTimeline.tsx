"use client";

import { useRef, useState } from "react";
import { motion, MotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { FaCheck } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const MONTHS = 4;

function Page({ index, progress, children }: { index: number; progress: MotionValue<number>; children: React.ReactNode }) {
  const last = index === MONTHS - 1;
  // Stranica se "prelistava" u drugoj polovini svog segmenta
  const flip = useTransform(progress, (p) => (last ? 0 : Math.min(1, Math.max(0, (p * MONTHS - index - 0.55) / 0.45))));
  const rotateX = useTransform(flip, (f) => -f * 105);
  const opacity = useTransform(flip, (f) => (f > 0.97 ? 0 : 1));
  const shade = useTransform(flip, (f) => f * 0.55);

  return (
    <motion.div
      style={{ rotateX, opacity, zIndex: MONTHS - index, transformOrigin: "top center", backfaceVisibility: "hidden" }}
      className="absolute inset-0"
    >
      {children}
      <motion.div style={{ opacity: shade }} className="pointer-events-none absolute inset-0 rounded-3xl bg-black" />
    </motion.div>
  );
}

export default function MarketingPaketTimeline() {
  const intl = useMessages();
  const reduceMotion = useReducedMotion() ?? false;
  const outerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const m = (k: string) => intl.formatMessage({ id: `marketingPaket.timeline.${k}` });

  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.0005 });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(MONTHS - 1, Math.max(0, Math.floor(p * MONTHS)));
    setActive((c) => (c === next ? c : next));
  });

  const card = (i: number) => (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1f1610] via-[#14171f] to-[#0e1117] shadow-2xl shadow-black/60">
      <div className="flex items-center justify-between bg-gradient-to-r from-orange-600 to-orange-400 px-6 py-3 text-white">
        <span className="text-sm font-semibold uppercase tracking-widest">
          {m("monthLabel")} {i + 1}
        </span>
        <span className="text-sm font-medium opacity-90">{i + 1} / {MONTHS}</span>
      </div>
      <div className="flex-1 p-6 md:p-8">
        <h3 className="mb-4 text-2xl md:text-3xl font-bold text-white">{m(`months.${i}.title`)}</h3>
        <ul className="space-y-3">
          {[0, 1, 2].map((j) => (
            <li key={j} className="flex items-start gap-3 text-sm md:text-base text-gray-200">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-xs text-orange-400">
                <FaCheck />
              </span>
              {m(`months.${i}.items.${j}`)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const heading = (
    <div className="mb-6 text-center md:mb-10">
      <h2 className="text-2xl md:text-5xl font-extrabold tracking-tight text-white">{m("title")}</h2>
      <p className="mt-3 text-sm md:text-base text-gray-400">{m("note")}</p>
    </div>
  );

  if (reduceMotion) {
    return (
      <div>
        {heading}
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: MONTHS }, (_, i) => (
            <div key={i} className="h-[300px]">{card(i)}</div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={outerRef} className="relative h-[400vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-3 pt-16">
        {heading}
        {/* Spirale kalendara */}
        <div aria-hidden="true" className="relative z-20 -mb-3 flex w-[84vw] max-w-lg justify-around">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="h-6 w-2 rounded-full bg-gradient-to-b from-gray-200 to-gray-500 shadow" />
          ))}
        </div>
        <div className="relative h-[320px] w-[84vw] max-w-lg md:h-[340px]" style={{ perspective: 1200 }}>
          {Array.from({ length: MONTHS }, (_, i) => (
            <Page key={i} index={i} progress={progress}>
              {card(i)}
            </Page>
          ))}
        </div>
        <div aria-hidden="true" className="mt-6 flex gap-2">
          {Array.from({ length: MONTHS }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-orange-400" : "w-2.5 bg-white/20"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
