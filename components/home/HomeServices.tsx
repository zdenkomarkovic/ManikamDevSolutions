"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, MotionValue, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import { SectionHeading } from "@/components/dark/DarkKit";
import { SERVICE_ICONS, serviceHrefs } from "./homeData";
import HomeServicesHub from "./HomeServicesHub";
import { useWide } from "@/components/dark/DealGrid";

const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";
const ROTATIONS = [-11, 8, -6, 12, -9, 7, -13, 10];
const STAGGER = 0.06;

type CardProps = {
  index: number;
  total: number;
  href: string;
  title: string;
  text: string;
  more: string;
  Icon: (typeof SERVICE_ICONS)[number];
  progress?: MotionValue<number>;
  reveal?: boolean;
  calm?: boolean;
};

function ServiceCard({ index, total, href, title, text, more, Icon, progress, reveal, calm }: CardProps) {
  const liRef = useRef<HTMLLIElement>(null);
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const [ready, setReady] = useState(!progress);
  const fallback = useMotionValue(1);

  // Svaka kartica ide od svoje pozicije do centra mreže (špil) i nazad kroz skrol
  const t = useTransform(progress ?? fallback, (v) => {
    const span = 1 - STAGGER * (total - 1);
    return Math.min(1, Math.max(0, (v - index * STAGGER) / span));
  });
  const e = useTransform(t, (v) => 1 - Math.pow(1 - v, 3)); // ease-out
  const x = useTransform([e, dx], ([ev, d]: number[]) => (1 - ev) * d);
  const y = useTransform([e, dy], ([ev, d]: number[]) => (1 - ev) * d);
  const rotate = useTransform(e, (v) => (1 - v) * ROTATIONS[index % ROTATIONS.length]);
  const scale = useTransform(e, (v) => 0.86 + 0.14 * v);

  useLayoutEffect(() => {
    if (!progress) return;
    const li = liRef.current;
    const ul = li?.parentElement;
    if (!li || !ul) return;
    const measure = () => {
      // offsetLeft/Top ignorišu transform, pa merimo čist raspored mreže
      dx.set(ul.clientWidth / 2 - (li.offsetLeft + li.offsetWidth / 2));
      dy.set(ul.clientHeight / 2 - (li.offsetTop + li.offsetHeight / 2));
      setReady(true);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ul);
    return () => ro.disconnect();
  }, [progress, dx, dy]);

  return (
    <motion.li
      ref={liRef}
      style={progress ? { x, y, rotate, scale, zIndex: index, opacity: ready ? 1 : 0 } : undefined}
      {...(!progress && reveal
        ? {
            initial: { opacity: 0, y: calm ? 0 : 36 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.1, margin: "0px 0px -40px 0px" },
            transition: { duration: 0.5, delay: (index % 2) * 0.08, ease: [0.23, 1, 0.32, 1] as const },
          }
        : {})}
    >
      <Link
        href={href}
        onPointerMove={(ev) => {
          if (ev.pointerType !== "mouse") return;
          const r = ev.currentTarget.getBoundingClientRect();
          ev.currentTarget.style.setProperty("--mx", `${ev.clientX - r.left}px`);
          ev.currentTarget.style.setProperty("--my", `${ev.clientY - r.top}px`);
        }}
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#12141a]/90 p-4 backdrop-blur transition duration-200 sm:p-5 ease-out active:scale-[0.98] ${HOVER}:hover:-translate-y-1 ${HOVER}:hover:border-orange-500/50`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 ${HOVER}:group-hover:opacity-100`}
          style={{ background: "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(249,115,22,0.22), transparent 70%)" }}
        />
        <div className="relative mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-lg text-white shadow-lg shadow-orange-600/25">
          <Icon aria-hidden="true" />
        </div>
        <h3 className="relative mb-1 text-[15px] font-bold leading-tight text-white sm:text-base">{title}</h3>
        <p className="relative flex-1 text-xs leading-snug text-gray-400 sm:text-sm">{text}</p>
        <span className="relative mt-3 inline-flex items-center gap-2 text-xs font-semibold text-orange-400 sm:text-sm">
          <span className="max-[400px]:sr-only">{more}</span>
          <FaArrowRight
            className={`h-3 w-3 transition-transform duration-200 ease-out ${HOVER}:group-hover:translate-x-1`}
            aria-hidden="true"
          />
        </span>
      </Link>
    </motion.li>
  );
}

export default function HomeServices() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const reduce = useReducedMotion();
  const wide = useWide();
  const m = (k: string) => intl.formatMessage({ id: `home.${k}` });
  const hrefs = serviceHrefs(locale);
  const ulRef = useRef<HTMLUListElement>(null);

  const { scrollYProgress } = useScroll({ target: ulRef, offset: ["start 90%", "start 30%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });

  return (
    <div>
      <SectionHeading title={m("services.title")} subtitle={m("services.subtitle")} />
      <div className="hidden lg:block">
        <HomeServicesHub />
      </div>
      <ul ref={ulRef} className="relative grid grid-cols-2 gap-3 md:gap-5 lg:hidden">
        {hrefs.map((href, i) => (
          <ServiceCard
            key={`${reduce || !wide ? "plain" : "deal"}-${href}`}
            index={i}
            total={hrefs.length}
            href={href}
            title={m(`services.items.${i}.title`)}
            text={m(`services.items.${i}.short`)}
            more={m("services.more")}
            Icon={SERVICE_ICONS[i]}
            progress={reduce || !wide ? undefined : progress}
            reveal={!(wide && !reduce)}
            calm={!!reduce}
          />
        ))}
      </ul>
    </div>
  );
}
