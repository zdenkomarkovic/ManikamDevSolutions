"use client";

import React from "react";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaShoppingCart,
  FaCreditCard,
  FaChartLine,
  FaMobile,
  FaLock,
  FaCog,
  FaBell,
  FaLanguage,
  FaBoxes,
  FaServer,
  FaGlobe,
} from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

type Pkg = {
  key: "basic" | "professional" | "premium";
  icons: IconType[];
  featured?: boolean;
  hasSupport: boolean;
};

const PACKAGES: Pkg[] = [
  {
    key: "basic",
    icons: [FaShoppingCart, FaMobile, FaLock, FaBoxes, FaServer, FaGlobe],
    hasSupport: false,
  },
  {
    key: "professional",
    icons: [
      FaShoppingCart,
      FaCreditCard,
      FaCog,
      FaMobile,
      FaChartLine,
      FaBell,
      FaServer,
      FaGlobe,
    ],
    featured: true,
    hasSupport: true,
  },
  {
    key: "premium",
    icons: [FaShoppingCart, FaCreditCard, FaCog, FaLanguage, FaServer, FaGlobe],
    hasSupport: true,
  },
];

const PaketeWebshop = () => {
  const intl = useMessages();
  const m = (id: string) => intl.formatMessage({ id: `webshopDevelopment.packages.${id}` });

  return (
    <div className="grid items-stretch gap-6 md:grid-cols-3 md:gap-5 lg:gap-8">
      {PACKAGES.map((pkg, index) => (
        <motion.div
          key={pkg.key}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className={`relative rounded-3xl ${
            pkg.featured
              ? "bg-gradient-to-b from-orange-500 via-orange-600/60 to-orange-500/10 p-px md:-my-4 shadow-2xl shadow-orange-600/20"
              : "border border-white/10"
          }`}
        >
          <div
            className={`flex h-full flex-col justify-between rounded-3xl p-6 md:p-8 ${
              pkg.featured ? "bg-[#12151c]" : "bg-white/[0.04] backdrop-blur"
            }`}
          >
            <div>
              {pkg.featured && (
                <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-orange-600 to-orange-400 px-4 py-1 text-xs font-bold tracking-wide text-white shadow-lg">
                  {m("professional.badge")}
                </span>
              )}
              <h3 className="mb-2 text-2xl font-bold text-white">{m(`${pkg.key}.title`)}</h3>
              <p className="mb-6 text-sm md:text-base text-gray-400">{m(`${pkg.key}.subtitle`)}</p>
              <div className="mb-6 h-px w-full bg-gradient-to-r from-orange-500/60 via-white/10 to-transparent" />
              <ul className="mb-8 space-y-3">
                {pkg.icons.map((Icon, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm md:text-base text-gray-200">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-orange-500/15 text-xs text-orange-400">
                      <Icon />
                    </span>
                    <span>{m(`${pkg.key}.feature${i + 1}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-5 space-y-1 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-gray-300">
                <div>
                  <strong className="text-white">{m(`${pkg.key}.timeline`)}</strong>{" "}
                  {m(`${pkg.key}.timelineDays`)}
                </div>
                {pkg.hasSupport && (
                  <div>
                    <strong className="text-white">{m(`${pkg.key}.support`)}</strong>{" "}
                    {m(`${pkg.key}.supportDuration`)}
                  </div>
                )}
              </div>
              <a
                href="#kontakt"
                className={`block rounded-xl px-6 py-3 text-center text-base font-semibold transition hover:-translate-y-0.5 ${
                  pkg.featured
                    ? "bg-gradient-to-r from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-600/30"
                    : "border border-white/15 bg-white/[0.05] text-white hover:border-orange-400/60"
                }`}
              >
                {m("cta")}
              </a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default PaketeWebshop;
