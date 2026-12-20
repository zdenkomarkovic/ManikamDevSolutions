"use client";

import { motion } from "framer-motion";
import { FaPhone } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

declare global {
  interface Window {
    gtag_report_conversion?: (url: string) => boolean;
  }
}

type Props = { variant: "a" | "b" | "c" };

const CtaBandShop = ({ variant }: Props) => {
  const intl = useMessages();
  const phone = intl.formatMessage({ id: "webshopDevelopment.cta.phone" });

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl border border-orange-500/30 bg-gradient-to-br from-[#1a1410] via-[#12151c] to-[#0b0d12] p-6 md:p-10"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-orange-500/25 blur-[90px]"
      />
      <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div className="max-w-2xl">
          <h3 className="mb-2 text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            {intl.formatMessage({ id: `webshopDevelopment.ctaBand.${variant}.title` })}
          </h3>
          <p className="text-base md:text-lg text-gray-300">
            {intl.formatMessage({ id: `webshopDevelopment.ctaBand.${variant}.text` })}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:flex-col lg:flex-row">
          <a
            href="#kontakt"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 px-7 py-3 text-base font-semibold text-white shadow-lg shadow-orange-600/30 transition hover:-translate-y-0.5 hover:shadow-orange-500/50"
          >
            {intl.formatMessage({ id: "webshopDevelopment.hero.cta" })}
          </a>
          <a
            href={`tel:${phone}`}
            onClick={() => window.gtag_report_conversion?.(`tel:${phone}`)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-7 py-3 text-base font-semibold text-white backdrop-blur transition hover:border-orange-400/60"
          >
            <FaPhone className="text-orange-400" />
            {phone}
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default CtaBandShop;
