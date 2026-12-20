"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useMessages } from "@/lib/MessagesContext";

const STEP_COUNT = 6;

type StepProps = { number: number; title: string; description: string; reduceMotion: boolean };

const Step = ({ number, title, description, reduceMotion }: StepProps) => {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40% 0px" });
  const active = reduceMotion || inView;

  return (
    <li ref={ref} className="relative flex gap-5 md:gap-8 pb-10 last:pb-0">
      <motion.div
        className={`relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-xl font-bold transition-colors duration-500 ${
          active
            ? "bg-gradient-to-r from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-500/40"
            : "border border-white/20 bg-white/10 text-gray-400"
        }`}
        animate={reduceMotion ? undefined : { scale: active ? [1, 1.25, 1] : 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {number}
      </motion.div>
      <motion.div
        className="pt-1 md:pt-2"
        animate={{ opacity: active ? 1 : 0.45, x: active || reduceMotion ? 0 : 12 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <h3 className="text-lg md:text-xl font-bold text-white">{title}</h3>
        <p className="mt-2 text-sm md:text-base leading-relaxed text-gray-400">{description}</p>
      </motion.div>
    </li>
  );
};

export default function SoftwareProcess() {
  const intl = useMessages();
  const reduceMotion = useReducedMotion() ?? false;
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const agile = ["sprintPlanning", "dailyStandups", "sprintReview"];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-12">
      <h2 className="mb-10 md:mb-14 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "software.process.title" })}
      </h2>

      <ol ref={listRef} className="relative m-0 mx-auto max-w-3xl list-none p-0">
        <span aria-hidden="true" className="absolute left-[22px] top-6 bottom-6 w-1 rounded-full bg-white/10" />
        <motion.span
          aria-hidden="true"
          className="absolute left-[22px] top-6 bottom-6 w-1 origin-top rounded-full bg-gradient-to-b from-orange-600 to-orange-400"
          style={{ scaleY: reduceMotion ? 1 : progress }}
        />
        {Array.from({ length: STEP_COUNT }, (_, i) => i + 1).map((n) => (
          <Step
            key={n}
            number={n}
            title={intl.formatMessage({ id: `software.process.step${n}.title` })}
            description={intl.formatMessage({ id: `software.process.step${n}.description` })}
            reduceMotion={reduceMotion}
          />
        ))}
      </ol>

      <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-orange-500/30 bg-gradient-to-br from-[#1a1410] to-[#12151c] p-6 md:p-8">
        <h3 className="mb-2 text-xl md:text-2xl font-bold text-white">
          {intl.formatMessage({ id: "software.process.agile.title" })}
        </h3>
        <p
          className="mb-5 text-gray-300 [&_strong]:font-semibold [&_strong]:text-white"
          dangerouslySetInnerHTML={{ __html: intl.formatMessage({ id: "software.process.agile.subtitle" }) }}
        />
        <div className="grid gap-3 md:grid-cols-3">
          {agile.map((a) => (
            <div key={a} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <div className="mb-1 font-semibold text-orange-300">
                {intl.formatMessage({ id: `software.process.agile.${a}.title` })}
              </div>
              <p className="text-sm text-gray-400">
                {intl.formatMessage({ id: `software.process.agile.${a}.description` })}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
