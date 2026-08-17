"use client";

import { motion } from "framer-motion";
import { useMessages } from "@/lib/MessagesContext";

export default function GoogleAdsTrust() {
  const intl = useMessages();

  return (
    <motion.div
      className="bg-gradient-to-br from-gray-300 via-gray-100 to-gray-300 rounded-2xl p-3 md:p-8 shadow-lg border border-gray-100"
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      whileHover={{
        scale: 1.02,
        y: -5,
        boxShadow: "0 20px 40px rgba(249, 115, 22, 0.15)",
      }}
    >
      <div className="flex justify-center mb-6">
        <motion.h2
          className="text-xl md:text-3xl font-extrabold inline-block bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {intl.formatMessage({ id: "googleAds.trust.title" })}
        </motion.h2>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 text-center md:text-left">
        <a
          href="https://www.google.com/partners/agency?id=4348297071"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Google Partner"
          className="shrink-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://www.gstatic.com/partners/badge/images/2026/PartnerBadgeClickable.svg"
            alt="Google Partner Badge"
            width={180}
            height={180}
          />
        </a>
        <div className="flex-1 space-y-3">
          <p>{intl.formatMessage({ id: "googleAds.trust.subtitle" })}</p>
          <p
            dangerouslySetInnerHTML={{
              __html: intl.formatMessage({ id: "googleAds.trust.subtitle2" }),
            }}
          />
          <p>{intl.formatMessage({ id: "googleAds.trust.note" })}</p>
        </div>
      </div>
    </motion.div>
  );
}
