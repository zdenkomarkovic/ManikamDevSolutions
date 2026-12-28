"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";
import { useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import { contactHref } from "@/locales/localeLinks";

const PACKAGES = [
  { id: "starter", popular: false },
  { id: "professional", popular: true },
  { id: "premium", popular: false },
];

const GoogleAdsPackages = () => {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const m = (id: string) => intl.formatMessage({ id: `googleAds.packages.${id}` });

  return (
    <div>
      <div className="mb-12 md:mb-16 text-center">
        <h2 className="mb-4 text-2xl md:text-5xl font-extrabold tracking-tight text-white">
          {m("title")}
        </h2>
        <p className="mx-auto max-w-3xl text-base md:text-lg text-gray-400">{m("subtitle")}</p>
      </div>

      <div className="grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
        {PACKAGES.map((pkg, index) => {
          const features = [1, 2, 3, 4, 5, 6, 7]
            .map((n) => {
              const key = `googleAds.packages.${pkg.id}.feature${n}`;
              const text = intl.formatMessage({ id: key });
              return text === key ? null : text;
            })
            .filter(Boolean) as string[];

          return (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
              className={`relative rounded-3xl ${
                pkg.popular
                  ? "bg-gradient-to-b from-orange-500 via-orange-600/60 to-orange-500/10 p-px lg:-my-4 shadow-2xl shadow-orange-600/20"
                  : "border border-white/10"
              }`}
            >
              <div
                className={`flex h-full flex-col rounded-3xl p-6 md:p-8 ${
                  pkg.popular ? "bg-[#12151c]" : "bg-white/[0.04] backdrop-blur"
                }`}
              >
                {pkg.popular && (
                  <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-orange-600 to-orange-400 px-4 py-1 text-xs font-bold tracking-wide text-white shadow-lg">
                    {m("popular")}
                  </span>
                )}
                <h3 className="mb-2 text-2xl font-bold text-white">{m(`${pkg.id}.name`)}</h3>
                <p className="mb-5 text-sm md:text-base text-gray-400">{m(`${pkg.id}.tagline`)}</p>
                <div className="mb-6">
                  <div className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">{m(`${pkg.id}.price`)}</div>
                  <p className="mt-2 text-sm text-gray-400">{m(`${pkg.id}.priceNote`)}</p>
                </div>
                <div className="mb-6 h-px w-full bg-gradient-to-r from-orange-500/60 via-white/10 to-transparent" />

                <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-orange-400">
                  {m("included")}
                </div>
                <ul className="mb-8 flex-1 space-y-3">
                  <li className="flex items-start gap-3 text-sm md:text-base font-semibold text-white">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-orange-500/15 text-xs text-orange-400">
                      <FaCheck />
                    </span>
                    {m(`${pkg.id}.campaigns`)}
                  </li>
                  {features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm md:text-base text-gray-200">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-orange-500/15 text-xs text-orange-400">
                        <FaCheck />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={contactHref(locale)}
                  className={`block rounded-xl px-6 py-3 text-center text-base font-semibold transition hover:-translate-y-0.5 ${
                    pkg.popular
                      ? "bg-gradient-to-r from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-600/30"
                      : "border border-white/15 bg-white/[0.05] text-white hover:border-orange-400/60"
                  }`}
                >
                  {m(`${pkg.id}.cta`)}
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default GoogleAdsPackages;
