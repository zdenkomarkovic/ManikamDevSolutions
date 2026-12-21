"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import { reference1, reference2 } from "@/constants/index";
import { useMessages } from "@/lib/MessagesContext";
import { SectionHeading } from "@/components/dark/DarkKit";
import { EASE } from "./homeData";

const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";
const PAGE = 6;

export default function HomeReferences() {
  const intl = useMessages();
  const m = (k: string) => intl.formatMessage({ id: `home.references.${k}` });
  const all = useMemo(() => [...reference2, ...reference1], []);
  const [visible, setVisible] = useState(PAGE);

  // Skok na #reference (link "Reference" u meniju)
  useEffect(() => {
    if (window.location.hash === "#reference") {
      setTimeout(() => document.getElementById("reference")?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  }, []);

  return (
    <div id="reference" className="scroll-mt-24">
      <SectionHeading title={m("title")} subtitle={m("subtitle")} />
      <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {all.slice(0, visible).map((item, i) => (
          <motion.li
            key={item.link}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE, delay: (i % PAGE) * 0.05 }}
          >
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition duration-200 ease-out active:scale-[0.98] ${HOVER}:hover:-translate-y-1 ${HOVER}:hover:border-orange-500/50`}
            >
              <Image
                src={item.image}
                width={1200}
                height={1200}
                alt={`${item.title} - Manikam Web Solutions`}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`aspect-[4/3] w-full object-cover object-top transition-transform duration-300 ease-out ${HOVER}:group-hover:scale-[1.03]`}
              />
              <span className="flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-white">
                <span className="truncate">{item.title}</span>
                <span className="flex shrink-0 items-center gap-2 text-orange-400">
                  {m("visit")}
                  <FaExternalLinkAlt className="h-3 w-3" aria-hidden="true" />
                </span>
              </span>
            </a>
          </motion.li>
        ))}
      </ul>
      {visible < all.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE)}
            className={`rounded-xl border border-white/20 bg-white/[0.05] px-7 py-3 text-base font-semibold text-white transition duration-150 ease-out active:scale-[0.97] ${HOVER}:hover:border-orange-400/70 ${HOVER}:hover:bg-white/10`}
          >
            {m("more")}
          </button>
        </div>
      )}
    </div>
  );
}
