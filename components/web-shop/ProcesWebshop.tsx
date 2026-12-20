"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useMessages } from "@/lib/MessagesContext";

const STEP_COUNT = 6;

type StepProps = {
  number: number;
  title: string;
  description: string;
  reduceMotion: boolean;
};

const Step = ({ number, title, description, reduceMotion }: StepProps) => {
  const ref = useRef<HTMLLIElement>(null);
  // Korak postaje aktivan kad njegov vrh stigne u gornjih ~60% ekrana i ostaje aktivan.
  const inView = useInView(ref, { once: true, margin: "0px 0px -40% 0px" });
  const active = reduceMotion || inView;

  return (
    <li ref={ref} className="relative flex gap-5 md:gap-8 pb-10 last:pb-0">
      <motion.div
        className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl transition-colors duration-500 ${
          active
            ? "bg-gradient-to-r from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-500/40"
            : "bg-gray-300 text-gray-500 border-2 border-gray-400"
        }`}
        animate={
          reduceMotion
            ? undefined
            : { scale: active ? [1, 1.25, 1] : 1 }
        }
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {number}
        {active && !reduceMotion && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-orange-500"
            initial={{ opacity: 0.7, scale: 1 }}
            animate={{ opacity: 0, scale: 1.8 }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        )}
      </motion.div>

      <motion.div
        className="pt-1 md:pt-2"
        animate={{
          opacity: active ? 1 : 0.5,
          x: active || reduceMotion ? 0 : 12,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <h3 className="text-xl font-bold inline-block bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
          {title}
        </h3>
        <p className="mt-2">{description}</p>
      </motion.div>
    </li>
  );
};

const ProcesWebshop = () => {
  const intl = useMessages();
  const reduceMotion = useReducedMotion() ?? false;
  const listRef = useRef<HTMLOListElement>(null);

  // Progres linije prati skrol kroz listu: pun kad se kraj liste popne na ~60% ekrana.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 60%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div className="mt-16 bg-gradient-to-br from-gray-300 via-gray-100 to-gray-300 rounded-2xl p-5 md:p-8 shadow-lg border border-gray-100">
      <div className="flex justify-center mb-12">
        <motion.h2
          className="text-3xl font-extrabold inline-block bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {intl.formatMessage({ id: "webshopDevelopment.process.title" })}
        </motion.h2>
      </div>

      <ol ref={listRef} className="relative list-none m-0 p-0">
        {/* Podloga linije */}
        <span
          aria-hidden="true"
          className="absolute left-[22px] top-6 bottom-6 w-1 rounded-full bg-gray-400/50"
        />
        {/* Linija koja se puni sa skrolom */}
        <motion.span
          aria-hidden="true"
          className="absolute left-[22px] top-6 bottom-6 w-1 rounded-full bg-gradient-to-b from-orange-600 to-orange-400 origin-top"
          style={{ scaleY: reduceMotion ? 1 : progress }}
        />

        {Array.from({ length: STEP_COUNT }, (_, i) => i + 1).map((n) => (
          <Step
            key={n}
            number={n}
            title={intl.formatMessage({
              id: `webshopDevelopment.process.step${n}.title`,
            })}
            description={intl.formatMessage({
              id: `webshopDevelopment.process.step${n}.description`,
            })}
            reduceMotion={reduceMotion}
          />
        ))}
      </ol>
    </div>
  );
};

export default ProcesWebshop;
