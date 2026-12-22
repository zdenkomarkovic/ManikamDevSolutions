"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { motion, MotionValue, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/** true na ekranima od tableta naviše; na telefonu se špil ne koristi (kartice samo izlaze jedna po jedna) */
export function useWide() {
  const [wide, setWide] = useState(false);
  useLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

const ROTATIONS = [-11, 8, -6, 12, -9, 7, -13, 10];
const STAGGER = 0.06;

function DealItem({
  index, total, progress, reveal, calm, children,
}: { index: number; total: number; progress?: MotionValue<number>; reveal?: boolean; calm?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const fallback = useMotionValue(1);
  const [ready, setReady] = useState(!progress);

  // Svaka kartica ide od svog mesta do špila (gore na sredini mreže) i nazad kroz skrol
  const t = useTransform(progress ?? fallback, (v) => {
    const span = 1 - Math.min(0.5, STAGGER * (total - 1));
    const stagger = Math.min(STAGGER, 0.5 / Math.max(1, total - 1));
    return Math.min(1, Math.max(0, (v - index * stagger) / span));
  });
  const e = useTransform(t, (v) => 1 - Math.pow(1 - v, 3));
  const x = useTransform([e, dx], ([ev, d]: number[]) => (1 - ev) * d);
  const y = useTransform([e, dy], ([ev, d]: number[]) => (1 - ev) * d);
  const rotate = useTransform(e, (v) => (1 - v) * ROTATIONS[index % ROTATIONS.length]);
  const scale = useTransform(e, (v) => 0.86 + 0.14 * v);

  useLayoutEffect(() => {
    if (!progress) return;
    const el = ref.current;
    const grid = el?.parentElement;
    if (!el || !grid) return;
    const measure = () => {
      // offsetLeft/Top ignorišu transform, pa se meri čist raspored mreže
      dx.set(grid.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2));
      dy.set(Math.min(grid.clientHeight / 2, 220) - (el.offsetTop + el.offsetHeight / 2));
      setReady(true);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(grid);
    return () => ro.disconnect();
  }, [progress, dx, dy]);

  return (
    <motion.div
      ref={ref}
      className="h-full"
      style={progress ? { x, y, rotate, scale, zIndex: index, opacity: ready ? 1 : 0 } : undefined}
      {...(!progress && reveal
        ? {
            initial: { opacity: 0, y: calm ? 0 : 36 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.1, margin: "0px 0px -40px 0px" },
            transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] as const },
          }
        : {})}
    >
      {children}
    </motion.div>
  );
}

/** Mreža kartica koja se pri skrolu „deli" iz špila na svoja mesta. Deca su kartice. */
export default function DealGrid({ className, children }: { className: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const wide = useWide();
  const ref = useRef<HTMLDivElement>(null);
  const animated = !reduce && wide;
  const items = React.Children.toArray(children);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 30%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });

  return (
    <div ref={ref} className={`relative ${className}`}>
      {items.map((child, i) => (
        <DealItem key={`${animated ? "deal" : "plain"}-${(child as React.ReactElement).key ?? i}`} index={i} total={items.length} progress={animated ? progress : undefined} reveal={!animated} calm={!!reduce}>
          {child}
        </DealItem>
      ))}
    </div>
  );
}
