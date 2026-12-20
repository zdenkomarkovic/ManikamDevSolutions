"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaSearch, FaMobileAlt } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const floaters = [
  { Icon: FaCode, className: "left-[4%] top-[10%]", delay: 0 },
  { Icon: FaSearch, className: "right-[5%] top-[24%]", delay: 1.2 },
  { Icon: FaMobileAlt, className: "left-[9%] bottom-[10%]", delay: 2.2 },
];

const HeroSajt = () => {
  const intl = useMessages();

  return (
    <div className="relative container mx-auto text-center">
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
        className="flex flex-col items-center gap-2 py-4 md:py-10"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-[38px] leading-[1.05] md:text-8xl font-[900] tracking-tight bg-gradient-to-b from-white via-gray-100 to-orange-300 bg-clip-text text-transparent">
          {intl.formatMessage({ id: "websiteDevelopment.hero.titleLine1" })}
        </span>
        <span className="text-[18px] leading-tight md:text-4xl font-bold bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent pb-2">
          {intl.formatMessage({ id: "websiteDevelopment.hero.titleLine2" })}
        </span>
      </motion.h1>

      <motion.p
        className="mx-auto mb-8 max-w-3xl text-base md:text-xl leading-relaxed text-gray-300"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {intl.formatMessage({ id: "websiteDevelopment.hero.subtitlePre" })}{" "}
        <span className="font-bold text-white">
          {intl.formatMessage({ id: "websiteDevelopment.hero.subtitleTech" })}
        </span>{" "}
        {intl.formatMessage({ id: "websiteDevelopment.hero.subtitleTechSuffix" })}{" "}
        {intl.formatMessage({ id: "websiteDevelopment.hero.subtitleMid" })}{" "}
        <span className="font-bold text-white">
          {intl.formatMessage({ id: "websiteDevelopment.hero.subtitleCompanies" })}
        </span>
        {intl.formatMessage({ id: "websiteDevelopment.hero.subtitlePost" })}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <a
          href="#kontakt-forma"
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 px-8 py-3 text-base md:text-lg font-semibold text-white shadow-lg shadow-orange-600/30 transition hover:-translate-y-0.5 hover:shadow-orange-500/50"
        >
          {intl.formatMessage({ id: "websiteDevelopment.hero.ctaButton" })}
        </a>
      </motion.div>
    </div>
  );
};

export default HeroSajt;
