"use client";

import { useRef } from "react";
import { motion, MotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import type { IconType } from "react-icons";
import { FaSearch, FaLightbulb, FaPencilAlt, FaPaperPlane, FaChartLine, FaSyncAlt, FaHeart } from "react-icons/fa";
import { useState } from "react";
import { useMessages } from "@/lib/MessagesContext";

const STEP_COUNT = 6;
const ICONS: IconType[] = [FaSearch, FaLightbulb, FaPencilAlt, FaPaperPlane, FaChartLine, FaSyncAlt];

type DeckCardProps = {
  index: number;
  progress: MotionValue<number>;
  title: string;
  description: string;
  Icon: IconType;
  label: string;
};

function DeckCard({ index, progress, title, description, Icon, label }: DeckCardProps) {
  const last = index === STEP_COUNT - 1;
  // t = koliko je kartica "došla na red" (0..1), fly = odlazak nagore kad je pročitana
  const fly = useTransform(progress, (p) => (last ? 0 : Math.min(1, Math.max(0, (p * STEP_COUNT - index - 0.55) / 0.45))));
  const depth = useTransform(progress, (p) => Math.max(0, index - p * STEP_COUNT));
  const y = useTransform([fly, depth] as MotionValue<number>[], ([f, d]: number[]) => -f * 560 + d * 18);
  const scale = useTransform(depth, (d) => Math.max(0.78, 1 - d * 0.05));
  const rotate = useTransform(fly, (f) => f * (index % 2 ? 16 : -16));
  const opacity = useTransform([fly, depth] as MotionValue<number>[], ([f, d]: number[]) => Math.max(0, (1 - f) * (1 - Math.min(0.7, Math.max(0, d - 2) * 0.35))));

  return (
    <motion.li
      style={{ y, scale, rotate, opacity, zIndex: STEP_COUNT - index }}
      className="absolute inset-0 list-none"
    >
      <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1f1610] via-[#14171f] to-[#0e1117] p-6 shadow-2xl shadow-black/60 md:p-9">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-orange-500 via-pink-500 to-yellow-400 p-[2px]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0e1117] text-xl text-orange-300">
                <Icon />
              </div>
            </div>
            <div className="text-xs leading-tight text-gray-500">
              <div className="font-semibold text-gray-300">manikam</div>
              <div>{label}</div>
            </div>
            <FaHeart className="ml-auto text-lg text-pink-500/80" />
          </div>
          <h3 className="mb-3 text-2xl md:text-3xl font-bold text-white">{title}</h3>
          <p className="text-sm md:text-base leading-relaxed text-gray-400">{description}</p>
        </div>
        <span aria-hidden="true" className="select-none self-end text-7xl font-black leading-none text-white/[0.05] md:text-8xl">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </motion.li>
  );
}

export default function SocialMediaProcess() {
  const intl = useMessages();
  const reduceMotion = useReducedMotion() ?? false;
  const outerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const m = (k: string) => intl.formatMessage({ id: `socialMedia.process.${k}` });

  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.0005 });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(STEP_COUNT - 1, Math.max(0, Math.floor(p * STEP_COUNT)));
    setActive((c) => (c === next ? c : next));
  });

  const heading = <h2 className="mb-6 text-center text-2xl md:mb-10 md:text-5xl font-extrabold tracking-tight text-white">{m("title")}</h2>;

  if (reduceMotion) {
    return (
      <div>
        {heading}
        <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: STEP_COUNT }, (_, i) => {
            const Icon = ICONS[i];
            return (
              <li key={i} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-xl text-white">
                  <Icon />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{m(`step${i + 1}.title`)}</h3>
                <p className="text-sm text-gray-400">{m(`step${i + 1}.description`)}</p>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  return (
    <div ref={outerRef} className="relative h-[460vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden pt-16">
        {heading}
        {/* Story trake napretka */}
        <div aria-hidden="true" className="mb-5 flex w-[84vw] max-w-md gap-1.5">
          {Array.from({ length: STEP_COUNT }, (_, i) => (
            <div key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-orange-500 to-orange-300"
                initial={false}
                animate={{ scaleX: i <= active ? 1 : 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          ))}
        </div>
        <ol className="relative m-0 h-[340px] w-[84vw] max-w-md list-none p-0 md:h-[380px]">
          {Array.from({ length: STEP_COUNT }, (_, i) => (
            <DeckCard
              key={i}
              index={i}
              progress={progress}
              title={m(`step${i + 1}.title`)}
              description={m(`step${i + 1}.description`)}
              Icon={ICONS[i]}
              label={`${i + 1} / ${STEP_COUNT}`}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}
