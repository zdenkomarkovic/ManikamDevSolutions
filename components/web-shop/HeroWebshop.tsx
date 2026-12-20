"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaShoppingCart, FaCreditCard, FaTruck, FaPhone } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

declare global {
  interface Window {
    gtag_report_conversion?: (url: string) => boolean;
  }
}

const floaters = [
  { Icon: FaShoppingCart, className: "left-[4%] top-[8%]", delay: 0 },
  { Icon: FaCreditCard, className: "right-[5%] top-[22%]", delay: 1.2 },
  { Icon: FaTruck, className: "left-[10%] bottom-[8%]", delay: 2.2 },
];

const HeroWebshop = () => {
  const intl = useMessages();
  const phone = intl.formatMessage({ id: "webshopDevelopment.cta.phone" });
  const badges = ["badge1", "badge2", "badge3"];

  return (
    <div className="relative container mx-auto text-center">
      {/* Plutajuće ikone (samo na većim ekranima) */}
      {floaters.map(({ Icon, className, delay }, i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          className={`hidden lg:flex absolute ${className} h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-2xl text-orange-400 backdrop-blur`}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
        >
          <Icon />
        </motion.div>
      ))}

      <motion.h1
        className="text-[44px] leading-[1.05] md:text-8xl font-[900] tracking-tight py-4 md:py-10 bg-gradient-to-b from-white via-gray-100 to-orange-300 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {intl.formatMessage({ id: "webshopDevelopment.hero.title" })}
      </motion.h1>

      <motion.p
        className="mx-auto mb-8 max-w-3xl text-base md:text-xl leading-relaxed text-gray-300"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {intl.formatMessage({ id: "webshopDevelopment.hero.subtitle" })}
      </motion.p>

      <motion.div
        className="mb-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <a
          href="#kontakt"
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 px-8 py-3 text-base md:text-lg font-semibold text-white shadow-lg shadow-orange-600/30 transition hover:-translate-y-0.5 hover:shadow-orange-500/50"
        >
          {intl.formatMessage({ id: "webshopDevelopment.hero.cta" })}
        </a>
        <a
          href={`tel:${phone}`}
          onClick={() => window.gtag_report_conversion?.(`tel:${phone}`)}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-8 py-3 text-base md:text-lg font-semibold text-white backdrop-blur transition hover:border-orange-400/60 hover:bg-white/[0.09]"
        >
          <FaPhone className="text-orange-400" />
          {phone}
        </a>
      </motion.div>

      <motion.div
        className="flex flex-wrap justify-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        {badges.map((b) => (
          <span
            key={b}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs md:text-sm font-medium text-gray-200 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            {intl.formatMessage({ id: `webshopDevelopment.hero.${b}` })}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default HeroWebshop;
