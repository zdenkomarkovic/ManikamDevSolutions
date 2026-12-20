"use client";

import { motion } from "framer-motion";
import { FaChartLine, FaEye, FaUserCog, FaCogs } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const ITEMS = [
  { id: "expertise", Icon: FaChartLine },
  { id: "transparency", Icon: FaEye },
  { id: "individual", Icon: FaUserCog },
  { id: "optimization", Icon: FaCogs },
] as const;

export default function GoogleAdsFeatures() {
  const intl = useMessages();

  return (
    <div>
      <h2 className="mb-10 md:mb-14 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "googleAds.features.title" })}
      </h2>
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {ITEMS.map(({ id, Icon }, i) => (
          <motion.div
            key={id}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8 backdrop-blur transition-colors hover:border-orange-500/50"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: (i % 2) * 0.1 }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-xl text-white shadow-lg shadow-orange-600/25">
                <Icon />
              </div>
              <div>
                <h3 className="mb-2 text-lg md:text-xl font-bold text-white">
                  {intl.formatMessage({ id: `googleAds.features.${id}.title` })}
                </h3>
                <p className="text-sm md:text-base leading-relaxed text-gray-400">
                  {intl.formatMessage({ id: `googleAds.features.${id}.description` })}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
