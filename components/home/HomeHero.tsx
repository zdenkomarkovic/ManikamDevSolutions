"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { IconType } from "react-icons";
import { FaArrowRight, FaPhone } from "react-icons/fa";
import { useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import heroImg from "../../public/images/laptop.jpg";
import { EASE, SERVICE_ICONS, serviceHrefs } from "./homeData";

const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";

// Lepeza na luku kruga (7 x 7,5° = oko 1/8 kruga), ceo luk je okrenut naviše.
// Kartice su klinaste: uske uz središte (tu su strelice), široke spolja, tako da je
// razmak između susednih kartica isti na oba kraja.
const FAN = { w: 300, innerR: 164, step: 8.73, tilt: -26, shiftY: -290, gap: 8, rOuter: 14, rInner: 6 };
// Skraćeni unutrašnji poluprečnik (uži kraj sa strelicom, manji radijus). Da središnja kartica
// ostane na istom mestu, ceo niz se pomera po njenoj osi za razliku prema starih 240 px.
const BASE_INNER_R = 240;
const PIVOT_SHIFT = BASE_INNER_R - FAN.innerR;
const TILT_RAD = (Math.abs(FAN.tilt) * Math.PI) / 180;
const ALPHA = (FAN.step / 2) * (Math.PI / 180);
const halfAt = (r: number) => r * Math.tan(ALPHA) - FAN.gap / (2 * Math.cos(ALPHA));
const HO = 2 * halfAt(FAN.innerR + FAN.w); // visina spoljnog (levog) kraja
const HI = 2 * halfAt(FAN.innerR); // visina unutrašnjeg (desnog, uz strelicu) kraja

function roundedPolygon(pts: [number, number][], radii: number[]) {
  const n = pts.length;
  const f = (v: number) => v.toFixed(1);
  let d = "";
  pts.forEach((p, i) => {
    const prev = pts[(i + n - 1) % n];
    const next = pts[(i + 1) % n];
    const dir = (q: [number, number]) => {
      const dx = q[0] - p[0];
      const dy = q[1] - p[1];
      const l = Math.hypot(dx, dy);
      return { x: dx / l, y: dy / l, l };
    };
    const u = dir(prev);
    const v = dir(next);
    const r = Math.min(radii[i], u.l / 2, v.l / 2);
    const A = [p[0] + u.x * r, p[1] + u.y * r];
    const B = [p[0] + v.x * r, p[1] + v.y * r];
    d += `${i === 0 ? "M" : "L"}${f(A[0])} ${f(A[1])} Q${f(p[0])} ${f(p[1])} ${f(B[0])} ${f(B[1])} `;
  });
  return d + "Z";
}

const CY = HO / 2;
const CARD_PATH = roundedPolygon(
  [
    [0, CY - HO / 2],
    [FAN.w, CY - HI / 2],
    [FAN.w, CY + HI / 2],
    [0, CY + HO / 2],
  ],
  [FAN.rOuter, FAN.rInner, FAN.rInner, FAN.rOuter]
);

const SPRING = { type: "spring", stiffness: 260, damping: 22, mass: 0.6 } as const;

function ServiceCard({
  title,
  href,
  Icon,
  offset,
  onHover,
}: {
  title: string;
  href: string;
  Icon: IconType;
  offset: number;
  onHover: (on: boolean) => void;
}) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 220, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 220, damping: 18 });

  return (
    <motion.div
      animate={{ x: offset }}
      transition={SPRING}
      style={{ rotateX, rotateY, transformPerspective: 700 }}
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(true)}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
        onHover(false);
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      <Link
        href={href}
        style={{ width: FAN.w, height: HO }}
        className="group relative block text-base font-semibold text-white drop-shadow-[0_6px_14px_rgba(0,0,0,0.25)] transition-transform duration-200 ease-out active:scale-[0.98]"
      >
        <span
          aria-hidden="true"
          className={`absolute inset-0 overflow-hidden bg-white/[0.14] backdrop-blur-md transition-colors duration-200 ${HOVER}:group-hover:bg-white/[0.22]`}
          style={{ clipPath: `path('${CARD_PATH}')` }}
        >
          <span
            className={`pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 ${HOVER}:group-hover:animate-[heroShine_0.9s_ease-out] ${HOVER}:group-hover:opacity-100`}
          />
        </span>
        <svg aria-hidden="true" width={FAN.w} height={HO} className="pointer-events-none absolute inset-0 overflow-visible">
          <path
            d={CARD_PATH}
            fill="none"
            strokeWidth="1"
            className={`stroke-white/25 transition-colors duration-200 ${HOVER}:group-hover:stroke-orange-400`}
          />
        </svg>
        <span className="relative z-10 flex h-full items-center gap-3 pl-3 pr-5">
          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-sm shadow-md shadow-orange-600/30 transition-transform duration-300 ease-out ${HOVER}:group-hover:rotate-6 ${HOVER}:group-hover:scale-110`}>
            <Icon aria-hidden="true" />
          </span>
          <span className="flex-1">{title}</span>
          <FaArrowRight
            className={`h-3 w-3 shrink-0 text-white/70 transition duration-200 ease-out ${HOVER}:group-hover:translate-x-1 ${HOVER}:group-hover:text-orange-300`}
            aria-hidden="true"
          />
        </span>
      </Link>
    </motion.div>
  );
}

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
  const [hovered, setHovered] = useState<number | null>(null);
  // Cela kolona prati miš (dekorativno, opruga)
  const gx = useMotionValue(0);
  const gy = useMotionValue(0);
  const groupRotY = useSpring(useTransform(gx, [-0.5, 0.5], [-6, 6]), { stiffness: 90, damping: 16 });
  const groupRotX = useSpring(useTransform(gy, [-0.5, 0.5], [4, -4]), { stiffness: 90, damping: 16 });
  // Talas: kartica ispod miša izlazi ulevo, susedi je prate sve slabije
  const waveOffset = (i: number) => (hovered === null ? 0 : -Math.max(0, 18 - 7 * Math.abs(i - hovered)));
  const up = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: EASE, delay },
  });

  return (
    <section
      className="relative min-h-[100dvh] w-full overflow-hidden bg-[#0b0d12] text-white"
    >
      <Image src={heroImg} alt="" fill priority fetchPriority="high" className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d12]/95 via-black/30 to-black/10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-[480px] w-[480px] rounded-full bg-orange-600/25 blur-[140px]"
      />

      <div className="container relative z-10 mx-auto flex min-h-[100dvh] flex-col justify-end gap-8 px-4 pb-10 pt-28 md:px-16 md:pb-16 lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-6">
        <div>
          <motion.p {...up(0)} className="mb-3 text-sm font-semibold text-orange-400 md:text-lg">
            {m("hero.eyebrow")}
          </motion.p>
          <motion.h1 {...up(0.07)} className="text-4xl font-black leading-[1.03] tracking-tight [font-family:var(--font-geist-sans),Arial,sans-serif] [-webkit-text-stroke:1.5px_currentColor] [text-shadow:0_2px_24px_rgba(0,0,0,0.55)] md:text-7xl md:[-webkit-text-stroke:2.5px_currentColor]">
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

        <nav
          aria-label={m("hero.panel")}
          className="hidden lg:flex lg:justify-end"
          style={{ perspective: 1100 }}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            gx.set((e.clientX - r.left) / r.width - 0.5);
            gy.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onPointerLeave={() => {
            gx.set(0);
            gy.set(0);
          }}
        >
          <div className="origin-right lg:scale-[0.92] xl:scale-[1.15]">
          <motion.ul
            className="relative h-[500px] origin-right"
            style={{
              x: -PIVOT_SHIFT * Math.cos(TILT_RAD),
              y: PIVOT_SHIFT * Math.sin(TILT_RAD),
              rotateX: groupRotX,
              rotateY: groupRotY,
              transformStyle: "preserve-3d",
              width: FAN.w + FAN.innerR,
            }}
          >
            {items.map(({ title, href, Icon }, i) => (
              <motion.li
                key={href}
                className="absolute"
                style={{
                  right: FAN.innerR,
                  top: `calc(50% - ${HO / 2}px + ${FAN.shiftY}px)`,
                  width: FAN.w,
                  transformOrigin: `${FAN.w + FAN.innerR}px 50%`,
                  rotate: FAN.tilt + (i - (items.length - 1) / 2) * FAN.step,
                  zIndex: i,
                }}
                initial={{ opacity: 0, x: 48, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ type: "spring", duration: 0.7, bounce: 0.22, delay: 0.3 + i * 0.07 }}
              >
                <ServiceCard
                  title={title}
                  href={href}
                  Icon={Icon}
                  offset={waveOffset(i)}
                  onHover={(on) => setHovered(on ? i : (h) => (h === i ? null : h))}
                />
              </motion.li>
            ))}
          </motion.ul>
          </div>
        </nav>
      </div>
    </section>
  );
}
