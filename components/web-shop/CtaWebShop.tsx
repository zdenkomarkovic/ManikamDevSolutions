"use client";

import { motion } from "framer-motion";
import { FaCheck, FaPhone, FaEnvelope } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

// Declare gtag_report_conversion function type
declare global {
  interface Window {
    gtag_report_conversion?: (url: string) => boolean;
  }
}

const CtaWebShop = () => {
  const intl = useMessages();
  const phone = intl.formatMessage({ id: "webshopDevelopment.cta.phone" });
  const email = intl.formatMessage({ id: "webshopDevelopment.cta.email" });
  const items = [1, 2, 3, 4].map((n) =>
    intl.formatMessage({ id: `webshopDevelopment.results.item${n}` })
  );

  return (
    <div
      id="kontakt"
      className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-orange-500/30 bg-gradient-to-br from-[#1a1410] via-[#12151c] to-[#0b0d12] p-6 md:p-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-orange-600/15 blur-[110px]"
      />

      <div className="relative grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="mb-3 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-white">
            {intl.formatMessage({ id: "webshopDevelopment.cta.title" })}
          </h2>
          <p className="mb-8 text-base md:text-lg text-gray-300">
            {intl.formatMessage({ id: "webshopDevelopment.cta.subtitle" })}
          </p>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-orange-400">
            {intl.formatMessage({ id: "webshopDevelopment.results.title" })}
          </h3>
          <ul className="space-y-3">
            {items.map((text, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3 text-gray-200"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-xs text-orange-400">
                  <FaCheck />
                </span>
                {text}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <a
            href={`tel:${phone}`}
            onClick={() => window.gtag_report_conversion?.(`tel:${phone}`)}
            className="group flex items-center gap-3 rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 px-4 py-3 text-white shadow-xl shadow-orange-600/30 transition hover:-translate-y-0.5 hover:shadow-orange-500/50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20 text-base">
              <FaPhone />
            </span>
            <span className="text-base md:text-lg font-semibold">{phone}</span>
          </a>
          <a
            href={`mailto:${email}`}
            className="group flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-orange-400/60"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/20 text-base text-orange-400">
              <FaEnvelope />
            </span>
            <span className="break-all text-base md:text-lg font-semibold">{email}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default CtaWebShop;
