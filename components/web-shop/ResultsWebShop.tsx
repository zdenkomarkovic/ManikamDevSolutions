"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaMobileAlt, FaBolt, FaSearch, FaLock } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const items = [
  { key: "mobile", Icon: FaMobileAlt },
  { key: "speed", Icon: FaBolt },
  { key: "seo", Icon: FaSearch },
  { key: "security", Icon: FaLock },
] as const;

const ResultsWebShop = () => {
  const intl = useMessages();

  return (
    <div>
      <h2 className="mb-8 md:mb-12 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "webshopDevelopment.whatMakesSpecial.title" })}
      </h2>
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {items.map(({ key, Icon }, i) => (
          <motion.div
            key={key}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8 backdrop-blur transition-colors hover:border-orange-500/50"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-60"
            />
            <div className="relative flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-xl text-white shadow-lg shadow-orange-600/30">
                <Icon />
              </div>
              <div>
                <h3 className="mb-2 text-lg md:text-xl font-bold text-white">
                  {intl.formatMessage({ id: `webshopDevelopment.whatMakesSpecial.${key}.label` }).replace(/:\s*$/, "")}
                </h3>
                <p className="text-sm md:text-base leading-relaxed text-gray-300">
                  {intl.formatMessage({ id: `webshopDevelopment.whatMakesSpecial.${key}.text` })}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ResultsWebShop;
