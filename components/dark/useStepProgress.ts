"use client";

import { RefObject, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * Prati skrol kroz listu koraka. Vraća indeks aktivnog koraka (0..count-1),
 * glatki napredak 0..1 i da li korisnik traži smanjene pokrete.
 */
export function useStepProgress(
  ref: RefObject<HTMLElement | null>,
  count: number,
  offset: [string, string] = ["start 55%", "end 70%"]
) {
  const reduceMotion = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as unknown as ["start 55%", "end 70%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.0005 });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(count - 1, Math.max(0, Math.floor(p * count)));
    setActive((cur) => (cur === next ? cur : next));
  });

  return { active: reduceMotion ? count - 1 : active, progress, reduceMotion };
}
