"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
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
  const reduce = useReducedMotion();
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const glowOpacity = useMotionValue(0);
  const spring = { stiffness: 90, damping: 20, mass: 0.6 };
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);
  const opacity = useSpring(glowOpacity, { stiffness: 120, damping: 24 });
  const up = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: EASE, delay },
  });

  return (
    <section
      className="relative min-h-[100dvh] w-full overflow-hidden bg-[#0b0d12] text-white"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
        glowOpacity.set(1);
      }}
      onPointerLeave={() => glowOpacity.set(0)}
    >
      <Image src={heroImg} alt="" fill priority fetchPriority="high" className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d12]/95 via-black/30 to-black/10" />
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-[5] hidden h-[340px] w-[340px] rounded-full bg-orange-500/35 blur-[70px] md:block"
          style={{ x, y, opacity, translateX: "-50%", translateY: "-50%" }}
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-[480px] w-[480px] rounded-full bg-orange-600/25 blur-[140px]"
      />

      <div className="container relative z-10 mx-auto flex min-h-[100dvh] flex-col justify-end gap-8 px-4 pb-10 pt-28 md:px-16 md:pb-16 lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-14">
        <div>
          <motion.p {...up(0)} className="mb-3 text-sm font-semibold text-orange-400 md:text-lg">
            {m("hero.eyebrow")}
          </motion.p>
          <motion.h1 {...up(0.07)} className="text-4xl font-black leading-[1.03] tracking-tight [text-shadow:0_2px_24px_rgba(0,0,0,0.55)] md:text-7xl">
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

          <nav aria-label={m("hero.panel")} className="mt-7 lg:hidden">
            <ul className="grid grid-cols-2 gap-2">
              {items.map(({ title, href, Icon }, i) => (
                <motion.li
                  key={href}
                  className={i === items.length - 1 ? "col-span-2" : ""}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", duration: 0.55, bounce: 0.2, delay: 0.35 + i * 0.06 }}
                >
                  <Link
                    href={href}
                    className="flex h-full items-center gap-2.5 rounded-xl border border-white/20 bg-white/[0.12] px-3 py-2.5 text-[13px] font-semibold leading-tight text-white backdrop-blur-md transition-transform duration-150 ease-out active:scale-[0.97]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-600 to-orange-400 text-xs">
                      <Icon aria-hidden="true" />
                    </span>
                    {title}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>
        </div>

        <nav aria-label={m("hero.panel")} className="hidden lg:block">
          <ul className="space-y-3">
            {items.map(({ title, href, Icon }, i) => (
              <motion.li
                key={href}
                style={{ marginLeft: i % 2 ? 28 : 0 }}
                initial={{ opacity: 0, x: 48, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ type: "spring", duration: 0.7, bounce: 0.22, delay: 0.3 + i * 0.07 }}
              >
                <Link
                  href={href}
                  className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/20 bg-white/[0.12] px-4 py-3 text-lg font-semibold text-white shadow-lg shadow-black/20 backdrop-blur-md transition duration-200 ease-out active:scale-[0.98] ${HOVER}:hover:-translate-x-2 ${HOVER}:hover:border-orange-400/70 ${HOVER}:hover:bg-white/[0.18]`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 ${HOVER}:group-hover:animate-[heroShine_0.9s_ease-out] ${HOVER}:group-hover:opacity-100`}
                  />
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-base shadow-md shadow-orange-600/30 transition-transform duration-300 ease-out ${HOVER}:group-hover:rotate-6 ${HOVER}:group-hover:scale-110`}>
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="flex-1">{title}</span>
                  <FaArrowRight
                    className={`h-3.5 w-3.5 text-white/60 transition duration-200 ease-out ${HOVER}:group-hover:translate-x-1 ${HOVER}:group-hover:text-orange-300`}
                    aria-hidden="true"
                  />
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
