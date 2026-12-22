"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import { sectionHref } from "@/locales/localeLinks";
import DealGrid from "@/components/dark/DealGrid";

const INDUSTRIES = ["hospitality", "medical", "ecommerce", "realEstate", "legal", "fitness", "education", "construction", "agency"];

const IndustrijeSajt = () => {
  const intl = useMessages();
  const locale = useCurrentLocale();
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-10">
      <div className="flex justify-center mb-8">
        <motion.h2
          className="text-2xl md:text-5xl font-extrabold tracking-tight text-white text-center"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {intl.formatMessage({ id: "websiteDevelopment.industries.title" })}
        </motion.h2>
      </div>
      <motion.p
        className="text-center text-gray-400 mb-10 md:mb-12 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        {intl.formatMessage({ id: "websiteDevelopment.industries.subtitle" })}
      </motion.p>
      <DealGrid className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
        {INDUSTRIES.map((k) => (
          <div
            key={k}
            className="h-full p-3.5 md:p-6 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-white/[0.07]"
          >
            <h3 className="text-[15px] md:text-xl font-bold mb-1.5 md:mb-2 leading-tight text-white">
              {intl.formatMessage({ id: `websiteDevelopment.industries.${k}.title` })}
            </h3>
            <p className="text-xs md:text-sm leading-snug md:leading-relaxed text-gray-400">
              {intl.formatMessage({ id: `websiteDevelopment.industries.${k}.text` })}
            </p>
          </div>
        ))}
      </DealGrid>

      <motion.div
        className="flex justify-center mt-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <Link
          href={sectionHref(locale, "#reference")}
          className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold text-base md:text-lg transition-colors group"
        >
          {intl.formatMessage({ id: "websiteDevelopment.industries.viewProjects" })}
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </motion.div>
    </div>
  );
};

export default IndustrijeSajt;
