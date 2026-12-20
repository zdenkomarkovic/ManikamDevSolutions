"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { IconType } from "react-icons";
import { FaSearch, FaPencilRuler, FaCode, FaBug, FaRocket, FaHeadset } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const STEP_COUNT = 6;
const ICONS: IconType[] = [FaSearch, FaPencilRuler, FaCode, FaBug, FaRocket, FaHeadset];

type CardProps = {
  index: number;
  title: string;
  description: string;
  active: boolean;
  Icon: IconType;
};

const Card = ({ index, title, description, active, Icon }: CardProps) => (
  <li className="relative w-[80vw] shrink-0 sm:w-[380px] md:w-[440px]">
    <motion.div
      initial={false}
      animate={{ scale: active ? 1 : 0.92, opacity: active ? 1 : 0.45 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`relative h-full overflow-hidden rounded-3xl border p-6 md:p-8 backdrop-blur ${
        active
          ? "border-orange-500/50 bg-gradient-to-br from-[#1f1610] to-[#12151c] shadow-2xl shadow-orange-600/20"
          : "border-white/10 bg-white/[0.04]"
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-6 select-none text-[120px] font-black leading-none text-white/[0.04] md:text-[150px]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div
        className={`relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl transition-colors duration-500 ${
          active
            ? "bg-gradient-to-br from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-500/40"
            : "bg-white/[0.07] text-gray-400"
        }`}
      >
        <Icon />
      </div>
      <h3 className="relative mb-3 text-xl md:text-2xl font-bold text-white">{title}</h3>
      <p className="relative text-sm md:text-base leading-relaxed text-gray-400">{description}</p>
    </motion.div>
  </li>
);

export default function SoftwareProcess() {
  const intl = useMessages();
  const reduceMotion = useReducedMotion() ?? false;
  const outerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [maxX, setMaxX] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!viewRef.current || !trackRef.current) return;
      setMaxX(Math.max(0, trackRef.current.scrollWidth - viewRef.current.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewRef.current) ro.observe(viewRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.0005 });
  const x = useTransform(smooth, [0, 1], [0, -maxX]);
  const railScale = useTransform(smooth, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(STEP_COUNT - 1, Math.max(0, Math.round(p * (STEP_COUNT - 1))));
    setActive((cur) => (cur === next ? cur : next));
  });

  const titles = Array.from({ length: STEP_COUNT }, (_, i) =>
    intl.formatMessage({ id: `software.process.step${i + 1}.title` })
  );
  const descriptions = Array.from({ length: STEP_COUNT }, (_, i) =>
    intl.formatMessage({ id: `software.process.step${i + 1}.description` })
  );
  const heading = intl.formatMessage({ id: "software.process.title" });

  const agile = (
    <p
      className="mx-auto mt-6 max-w-3xl rounded-2xl border border-orange-500/30 bg-gradient-to-br from-[#1a1410] to-[#12151c] p-5 md:p-6 text-center text-gray-300 [&_strong]:font-semibold [&_strong]:text-white"
      dangerouslySetInnerHTML={{ __html: intl.formatMessage({ id: "software.process.agile.subtitle" }) }}
    />
  );

  // Smanjeni pokreti: obična mreža kartica bez zaključavanja skrola.
  if (reduceMotion) {
    return (
      <div>
        <h2 className="mb-10 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">{heading}</h2>
        <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
          {titles.map((t, i) => {
            const Icon = ICONS[i];
            return (
              <li key={i} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-xl text-white">
                  <Icon />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{t}</h3>
                <p className="text-sm text-gray-400">{descriptions[i]}</p>
              </li>
            );
          })}
        </ol>
        {agile}
      </div>
    );
  }

  return (
    <div>
      <div ref={outerRef} className="relative h-[420vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16">
          <h2 className="mb-8 text-center text-2xl md:mb-12 md:text-5xl font-extrabold tracking-tight text-white">
            {heading}
          </h2>

          <div ref={viewRef} className="relative w-full">
            <motion.ol
              ref={trackRef}
              style={{ x }}
              className="m-0 flex w-max list-none items-stretch gap-5 p-0 pl-[10%] pr-[10%] sm:pl-[calc(50%-190px)] sm:pr-[calc(50%-190px)] md:gap-8 md:pl-[calc(50%-220px)] md:pr-[calc(50%-220px)]"
            >
              {titles.map((t, i) => (
                <Card key={i} index={i} title={t} description={descriptions[i]} active={i === active} Icon={ICONS[i]} />
              ))}
            </motion.ol>
          </div>

          {/* Svetleća šina napretka */}
          <div aria-hidden="true" className="relative mx-auto mt-10 w-[80vw] max-w-3xl md:mt-14">
            <div className="h-1 rounded-full bg-white/10" />
            <motion.div
              className="absolute left-0 top-0 h-1 w-full origin-left rounded-full bg-gradient-to-r from-orange-600 to-orange-400 shadow-[0_0_18px_rgba(249,115,22,0.7)]"
              style={{ scaleX: railScale }}
            />
            <div className="absolute inset-x-0 -top-2 flex justify-between">
              {titles.map((_, i) => (
                <span
                  key={i}
                  className={`h-5 w-5 rounded-full border-2 transition-all duration-500 ${
                    i <= active
                      ? "scale-110 border-orange-400 bg-orange-500 shadow-[0_0_14px_rgba(249,115,22,0.8)]"
                      : "border-white/20 bg-[#0b0d12]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      {agile}
    </div>
  );
}
