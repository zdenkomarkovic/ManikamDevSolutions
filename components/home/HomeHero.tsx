"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight, FaPhone } from "react-icons/fa";
import { useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import heroImg from "../../public/images/laptop.jpg";
import { EASE, SERVICE_ICONS, serviceHrefs } from "./homeData";

const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";

export default function HomeHero() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const m = (k: string) => intl.formatMessage({ id: `home.${k}` });
  const hrefs = serviceHrefs(locale);
  const phone = m("cta.phone");
  const pretty = phone.replace(/^\+381(\d{2})(\d{3})(\d{4})$/, "+381 $1 $2 $3");
  const items = Array.from({ length: 7 }, (_, i) => ({
    title: m(`services.items.${i}.title`),
    href: hrefs[i],
    Icon: SERVICE_ICONS[i],
  }));
  const up = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: EASE, delay },
  });

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-[#0b0d12] text-white">
      <Image src={heroImg} alt="" fill priority fetchPriority="high" className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d12] via-black/65 to-black/50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-[480px] w-[480px] rounded-full bg-orange-600/25 blur-[140px]"
      />

      <div className="container relative z-10 mx-auto flex min-h-[100dvh] flex-col justify-end gap-8 px-4 pb-10 pt-28 md:px-16 md:pb-16 lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-14">
        <div>
          <motion.p {...up(0)} className="mb-3 text-sm font-semibold text-orange-400 md:text-lg">
            {m("hero.eyebrow")}
          </motion.p>
          <motion.h1 {...up(0.07)} className="text-4xl font-black leading-[1.03] tracking-tight md:text-7xl">
            {m("hero.title")}
          </motion.h1>
          <motion.p {...up(0.14)} className="mt-5 max-w-2xl text-base text-gray-200 md:text-xl">
            {m("hero.subtitle")}
          </motion.p>

          <motion.div {...up(0.21)} className="mt-7 flex flex-wrap items-center gap-3 md:gap-4">
            <a
              href={`tel:${phone}`}
              onClick={() => window.gtag_report_conversion?.(`tel:${phone}`)}
              className={`inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 px-5 py-3 text-base font-semibold text-white shadow-lg shadow-orange-600/30 transition-transform duration-150 ease-out active:scale-[0.97] md:px-7 md:py-4 md:text-xl ${HOVER}:hover:-translate-y-0.5`}
            >
              <FaPhone className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
              <span>{m("hero.cta")}</span>
              <span className="hidden font-normal sm:inline">{pretty}</span>
            </a>
            <a
              href="#kontakt"
              className={`inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-5 py-3 text-base font-semibold text-white backdrop-blur transition duration-150 ease-out active:scale-[0.97] md:px-7 md:py-4 md:text-xl ${HOVER}:hover:border-orange-400/70 ${HOVER}:hover:bg-white/10`}
            >
              {m("hero.cta2")}
            </a>
          </motion.div>

          <motion.a
            {...up(0.28)}
            href="https://www.google.com/partners/agency?id=4348297071"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-white p-1.5 pr-4 shadow-lg transition-transform duration-150 ease-out active:scale-[0.97]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://www.gstatic.com/partners/badge/images/2026/PartnerBadgeClickable.svg"
              alt="Google Partner"
              width={40}
              height={40}
            />
            <span className="text-sm font-semibold text-gray-800">{m("hero.partner")}</span>
          </motion.a>

          <nav aria-label={m("hero.panel")} className="mt-7 flex flex-wrap gap-2 lg:hidden">
            {items.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="rounded-full border border-white/20 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium text-gray-100 backdrop-blur transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                {s.title}
              </Link>
            ))}
          </nav>
        </div>

        <motion.nav
          {...up(0.2)}
          aria-label={m("hero.panel")}
          className="hidden rounded-3xl border border-white/15 bg-black/35 p-3 backdrop-blur-md lg:block"
        >
          <p className="px-4 pb-2 pt-3 text-sm font-semibold text-gray-300">{m("hero.panel")}</p>
          <ul>
            {items.map(({ title, href, Icon }, i) => (
              <motion.li
                key={href}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: EASE, delay: 0.35 + i * 0.045 }}
              >
                <Link
                  href={href}
                  className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-lg font-semibold text-gray-100 transition-colors duration-150 ease-out ${HOVER}:hover:bg-white/10`}
                >
                  <Icon className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                  <span className="flex-1">{title}</span>
                  <FaArrowRight
                    className={`h-3.5 w-3.5 text-gray-500 transition duration-200 ease-out ${HOVER}:group-hover:translate-x-1 ${HOVER}:group-hover:text-orange-400`}
                    aria-hidden="true"
                  />
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.nav>
      </div>
    </section>
  );
}
