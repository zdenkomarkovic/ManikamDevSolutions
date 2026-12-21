"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import { SectionHeading } from "@/components/dark/DarkKit";
import { EASE, SERVICE_ICONS, serviceHrefs } from "./homeData";

const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";

export default function HomeServices() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const m = (k: string) => intl.formatMessage({ id: `home.${k}` });
  const hrefs = serviceHrefs(locale);

  return (
    <div>
      <SectionHeading title={m("services.title")} subtitle={m("services.subtitle")} />
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
        {hrefs.map((href, i) => {
          const Icon = SERVICE_ICONS[i];
          return (
            <motion.li
              key={href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE, delay: (i % 4) * 0.06 }}
            >
              <Link
                href={href}
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-200 ease-out active:scale-[0.98] ${HOVER}:hover:-translate-y-1 ${HOVER}:hover:border-orange-500/50 ${HOVER}:hover:bg-white/[0.07]`}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-xl text-white shadow-lg shadow-orange-600/25">
                  <Icon aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{m(`services.items.${i}.title`)}</h3>
                <p className="flex-1 text-sm leading-relaxed text-gray-400">{m(`services.items.${i}.text`)}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-400">
                  {m("services.more")}
                  <FaArrowRight
                    className={`h-3 w-3 transition-transform duration-200 ease-out ${HOVER}:group-hover:translate-x-1`}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
