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
    <div className="text-center">
      <h2 className="mb-4 text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "software.industries.title" })}
      </h2>
      <p className="mx-auto mb-8 max-w-3xl text-base md:text-lg text-gray-400">
        {intl.formatMessage({ id: "software.industries.subtitle" })}
      </p>
      <ul className="m-0 flex list-none flex-wrap justify-center gap-3 p-0">
        {ITEMS.map(({ icon: Icon, key }, i) => (
          <motion.li
            key={key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm md:text-base font-medium text-gray-200 backdrop-blur transition-colors hover:border-orange-500/50"
          >
            <Icon className="text-orange-400" />
            {intl.formatMessage({ id: `software.industries.${key}.name` })}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
