"use client";

import { motion } from "framer-motion";
import { FaSearch, FaBullseye, FaChartBar, FaClock } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const ITEMS = [
  { id: "visibility", Icon: FaSearch },
  { id: "targeting", Icon: FaBullseye },
  { id: "tracking", Icon: FaChartBar },
] as const;

export default function GoogleAdsWhy() {
  const intl = useMessages();

  return (
    <div>
      <h2 className="mb-10 md:mb-14 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "googleAds.why.title" })}
      </h2>

      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {ITEMS.map(({ id, Icon }, i) => (
          <motion.div
            key={id}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors hover:border-orange-500/50"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-xl text-white shadow-lg shadow-orange-600/25">
              <Icon />
            </div>
            <h3 className="mb-2 text-lg md:text-xl font-bold text-white">
              {intl.formatMessage({ id: `googleAds.why.${id}.title` })}
            </h3>
            <p className="text-sm md:text-base leading-relaxed text-gray-400">
              {intl.formatMessage({ id: `googleAds.why.${id}.description` })}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="relative mt-6 overflow-hidden rounded-3xl border border-orange-500/30 bg-gradient-to-br from-[#1a1410] via-[#12151c] to-[#0b0d12] p-6 md:p-10 md:mt-8"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-orange-500/20 blur-[90px]"
        />
        <div className="relative flex flex-col items-center gap-5 text-center md:flex-row md:text-left md:gap-8">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-orange-500/15 text-3xl text-orange-400">
            <FaClock />
          </div>
          <div>
            <h3 className="mb-2 text-xl md:text-2xl font-bold text-white">
              {intl.formatMessage({ id: "googleAds.why.momentTitle" })}
            </h3>
            <p className="mb-3 text-gray-300">
              {intl.formatMessage({ id: "googleAds.why.momentDescription" })}
            </p>
            <p className="font-semibold text-orange-300">
              {intl.formatMessage({ id: "googleAds.why.momentHighlight" })}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
