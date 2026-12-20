"use client";

import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaMobileAlt } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";
import { useMessages } from "@/lib/MessagesContext";

const TECHS = [
  { icon: FaReact, key: "react" },
  { icon: SiNextdotjs, key: "nextjs" },
  { icon: FaMobileAlt, key: "reactNative" },
  { icon: FaNodeJs, key: "nodejs" },
];

export default function SoftwareTechnologies() {
  const intl = useMessages();

  return (
    <div>
      <div className="mb-10 md:mb-14 text-center">
        <h2 className="mb-4 text-2xl md:text-5xl font-extrabold tracking-tight text-white">
          {intl.formatMessage({ id: "software.technologies.title" })}
        </h2>
        <p className="mx-auto max-w-3xl text-base md:text-lg text-gray-400">
          {intl.formatMessage({ id: "software.technologies.subtitle" })}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
        {TECHS.map(({ icon: Icon, key }, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur transition-colors hover:border-orange-500/50"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-500/15 text-3xl text-orange-400">
              <Icon />
            </div>
            <span className="mb-2 inline-block rounded-full bg-white/10 px-3 py-0.5 text-xs font-medium text-gray-300">
              {intl.formatMessage({ id: `software.technologies.${key}.category` })}
            </span>
            <h3 className="mb-2 text-lg font-bold text-white">
              {intl.formatMessage({ id: `software.technologies.${key}.name` })}
            </h3>
            <p className="text-sm leading-relaxed text-gray-400">
              {intl.formatMessage({ id: `software.technologies.${key}.description` })}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
