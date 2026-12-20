"use client";

import { motion } from "framer-motion";
import { FaShoppingCart, FaBriefcase, FaHeart, FaGraduationCap, FaHome, FaIndustry, FaTruck, FaHotel } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const ITEMS = [
  { icon: FaShoppingCart, key: "ecommerce" },
  { icon: FaBriefcase, key: "b2b" },
  { icon: FaHeart, key: "healthcare" },
  { icon: FaGraduationCap, key: "education" },
  { icon: FaHome, key: "realEstate" },
  { icon: FaIndustry, key: "manufacturing" },
  { icon: FaTruck, key: "logistics" },
  { icon: FaHotel, key: "hospitality" },
];

export default function SoftwareIndustries() {
  const intl = useMessages();

  return (
    <div>
      <div className="mb-10 md:mb-14 text-center">
        <h2 className="mb-4 text-2xl md:text-5xl font-extrabold tracking-tight text-white">
          {intl.formatMessage({ id: "software.industries.title" })}
        </h2>
        <p className="mx-auto max-w-3xl text-base md:text-lg text-gray-400">
          {intl.formatMessage({ id: "software.industries.subtitle" })}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 md:gap-4">
        {ITEMS.map(({ icon: Icon, key }, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: (i % 4) * 0.07 }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition-colors hover:border-orange-500/50"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/15 text-lg text-orange-400">
              <Icon />
            </div>
            <h3 className="mb-1 font-bold text-white">{intl.formatMessage({ id: `software.industries.${key}.name` })}</h3>
            <p className="text-sm text-gray-400">{intl.formatMessage({ id: `software.industries.${key}.description` })}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
