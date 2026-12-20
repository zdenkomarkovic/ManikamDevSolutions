"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaComments,
  FaPaintBrush,
  FaCode,
  FaTachometerAlt,
  FaRocket,
  FaHeadset,
} from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const STEPS: { id: string; Icon: IconType }[] = [
  { id: "step1", Icon: FaComments },
  { id: "step2", Icon: FaPaintBrush },
  { id: "step3", Icon: FaCode },
  { id: "step4", Icon: FaTachometerAlt },
  { id: "step5", Icon: FaRocket },
  { id: "step6", Icon: FaHeadset },
];

// Koordinatni sistem linije: širina 100, visina 1000. x zavisi samo od y,
// pa se kugla i čvorovi mogu tačno postaviti bez merenja putanje.
const VB_W = 100;
const VB_H = 1000;
const AMPLITUDE = 30;
const WAVES = 2.5;
const xAt = (y: number) => 50 + AMPLITUDE * Math.sin((y / VB_H) * Math.PI * 2 * WAVES);

const PATH_D = (() => {
  const pts: string[] = [];
  for (let y = 0; y <= VB_H; y += 10) {
    pts.push(`${y === 0 ? "M" : "L"}${xAt(y).toFixed(2)} ${y}`);
  }
  return pts.join(" ");
})();

const stepY = (i: number) => ((i + 0.5) / STEPS.length) * VB_H;

const ProcesSajt = () => {
  const intl = useMessages();
  const reduceMotion = useReducedMotion() ?? false;
  const wrapRef = useRef<HTMLDivElement>(null);
  const maskRectRef = useRef<SVGRectElement>(null);
  const [activeCount, setActiveCount] = useState(reduceMotion ? STEPS.length : 0);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start 70%", "end 45%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 24, restDelta: 0.001 });

  const orbLeft = useTransform(progress, (v) => `${xAt(v * VB_H)}%`);
  const orbTop = useTransform(progress, (v) => `${v * 100}%`);

  useMotionValueEvent(progress, "change", (v) => {
    maskRectRef.current?.setAttribute("height", String(Math.max(0, v) * VB_H));
    let n = 0;
    STEPS.forEach((_, i) => {
      if (v >= stepY(i) / VB_H - 0.03) n = i + 1;
    });
    setActiveCount((prev) => (prev === n ? prev : n));
  });

  const activeN = reduceMotion ? STEPS.length : activeCount;

  return (
    <div>
      <h2 className="mb-10 md:mb-16 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "websiteDevelopment.process.title" })}
      </h2>

      <div ref={wrapRef} className="relative">
        {/* Linija, kugla i čvorovi */}
        <div className="pointer-events-none absolute inset-y-0 left-6 z-10 w-10 -translate-x-1/2 md:left-1/2 md:w-24">
          <svg
            className="absolute inset-0 h-full w-full overflow-visible"
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <mask id="proces-sajt-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={VB_W} height={VB_H}>
                <rect ref={maskRectRef} x="0" y="0" width={VB_W} height={reduceMotion ? VB_H : 0} fill="white" />
              </mask>
              <linearGradient id="proces-sajt-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ea580c" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
            </defs>
            <path
              d={PATH_D}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2"
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={PATH_D}
              fill="none"
              stroke="url(#proces-sajt-grad)"
              strokeWidth="4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              mask="url(#proces-sajt-mask)"
              style={{ filter: "drop-shadow(0 0 6px rgba(249,115,22,0.8))" }}
            />
          </svg>

          {/* Svetleća kugla koja putuje */}
          {!reduceMotion && (
            <motion.div
              className="absolute z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-300 shadow-[0_0_26px_10px_rgba(249,115,22,0.65)]"
              style={{ left: orbLeft, top: orbTop }}
            />
          )}

          {STEPS.map(({ id, Icon }, i) => {
            const active = i < activeN;
            return (
              <motion.div
                key={id}
                className={`absolute z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-lg transition-colors duration-500 md:h-14 md:w-14 md:text-xl ${
                  active
                    ? "bg-gradient-to-br from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-600/40"
                    : "border border-white/15 bg-[#12151c] text-gray-500"
                }`}
                style={{ left: `${xAt(stepY(i))}%`, top: `${(stepY(i) / VB_H) * 100}%` }}
                animate={reduceMotion ? undefined : { scale: active ? [1, 1.3, 1] : 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <Icon />
              </motion.div>
            );
          })}
        </div>

        {/* Koraci */}
        <ol className="relative m-0 grid list-none auto-rows-fr p-0">
          {STEPS.map(({ id }, i) => {
            const active = i < activeN;
            const fromRight = i % 2 === 1;
            return (
              <li key={id} className="flex items-center py-3 md:py-5">
                <motion.div
                  className={`ml-[72px] w-full rounded-2xl border bg-white/[0.04] p-5 backdrop-blur md:ml-0 md:w-[43%] md:p-6 ${
                    fromRight ? "md:ml-auto" : ""
                  } ${active ? "border-orange-500/40" : "border-white/10"}`}
                  animate={{
                    opacity: active ? 1 : 0.35,
                    x: reduceMotion || active ? 0 : fromRight ? 36 : -36,
                  }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                >
                  <div className="mb-2 text-xs font-bold uppercase tracking-widest text-orange-400">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-white md:text-xl">
                    {intl.formatMessage({ id: `websiteDevelopment.process.${id}.title` })}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-400">
                    {intl.formatMessage({ id: `websiteDevelopment.process.${id}.text` })}
                  </p>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

export default ProcesSajt;
