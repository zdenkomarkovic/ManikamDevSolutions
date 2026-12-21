"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCode, FaBullhorn, FaGoogle } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";
import { EASE } from "./homeData";

const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";
const FACT_ICONS = [FaMapMarkerAlt, FaGoogle];
const BADGE_ICONS = [FaCode, FaBullhorn];

export default function HomeAbout() {
  const intl = useMessages();
  const m = (k: string) => intl.formatMessage({ id: `home.about.${k}` });

  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur md:p-10">
      <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
        <motion.div
          className="relative mx-auto w-full max-w-sm"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div aria-hidden="true" className="absolute -inset-3 -z-0 rounded-[2rem] bg-gradient-to-br from-orange-600/60 to-orange-400/10 blur-xl" />
          <div className="relative">
            <div className="absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-white/15 bg-black/55 px-4 py-3 backdrop-blur-md">
              <p className="text-lg font-bold text-white">{m("name")}</p>
              <p className="text-sm font-medium text-orange-400">{m("role")}</p>
            </div>
            <Image
              src="/zdenko.jpeg"
              alt={m("alt")}
              width={864}
              height={1152}
              sizes="(max-width: 768px) 80vw, 380px"
              className="relative z-10 aspect-[3/4] w-full rounded-3xl border border-white/15 object-cover object-top shadow-2xl shadow-black/50"
            />
          </div>
          <ul className="relative z-10 mt-4 flex flex-wrap justify-center gap-2">
            {BADGE_ICONS.map((Icon, i) => (
              <li
                key={i}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white backdrop-blur"
              >
                <Icon className="text-orange-400" aria-hidden="true" />
                {m(`badges.${i}`)}
              </li>
            ))}
          </ul>
        </motion.div>

        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-5xl">{m("title")}</h2>
          <p className="mt-6 text-xl font-semibold leading-snug text-white md:text-2xl">{m("lead")}</p>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-gray-300 md:text-lg">
            <p>{m("p1")}</p>
            <p>{m("p2")}</p>
          </div>
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {[0, 1, 2].map((i) => (
              <li key={i} className="grid gap-1 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
                <p className="font-bold text-white">{m(`pillars.${i}.title`)}</p>
                <p className="text-sm text-gray-400 md:text-base">{m(`pillars.${i}.text`)}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2">
            {FACT_ICONS.map((Icon, i) => (
              <li
                key={i}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-medium text-gray-200"
              >
                <Icon className="text-orange-400" aria-hidden="true" />
                {m(`facts.${i}`)}
              </li>
            ))}
          </ul>
          <a
            href="#kontakt"
            className={`mt-8 inline-block rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 px-7 py-3 text-base font-semibold text-white shadow-lg shadow-orange-600/30 transition-transform duration-150 ease-out active:scale-[0.97] ${HOVER}:hover:-translate-y-0.5`}
          >
            {m("cta")}
          </a>
        </div>
      </div>
    </section>
  );
}
