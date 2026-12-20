"use client";

import { motion } from "framer-motion";
import { useMessages } from "@/lib/MessagesContext";

const FAQ_KEYS = ["faq1", "faq10", "faq2", "faq4", "faq5", "faq6", "faq7", "faq8", "faq9", "faq10"];

export default function SoftwareFAQ() {
  const intl = useMessages();

  return (
    <div>
      <h2 className="mb-8 md:mb-12 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "software.faq.title" })}
      </h2>
      <div className="mx-auto max-w-4xl space-y-3">
        {FAQ_KEYS.map((k, i) => (
          <motion.div
            key={k}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur transition-colors has-[details[open]]:border-orange-500/40 has-[details[open]]:bg-white/[0.07] hover:border-orange-500/30"
          >
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base md:text-xl font-semibold text-white">
                  {intl.formatMessage({ id: `software.faq.${k}.question` })}
                </h3>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500/15 text-xl leading-none text-orange-400 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 md:px-6 md:pb-6 text-sm md:text-base leading-relaxed text-gray-300">
                {intl.formatMessage({ id: `software.faq.${k}.answer` })}
              </p>
            </details>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
