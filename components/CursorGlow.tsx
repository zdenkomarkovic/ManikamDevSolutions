"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/** Mekani narandžasti sjaj koji prati miš po celom sajtu (samo uređaji sa mišem). */
export default function CursorGlow() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const o = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 90, damping: 20, mass: 0.6 });
  const y = useSpring(my, { stiffness: 90, damping: 20, mass: 0.6 });
  const opacity = useSpring(o, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (reduce) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
    if (!mq.matches) return;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set(e.clientX);
      my.set(e.clientY);
      o.set(1);
    };
    const leave = () => o.set(0);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [reduce, mx, my, o]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[340px] w-[340px] rounded-full bg-orange-500/30 mix-blend-screen blur-[70px]"
      style={{ x, y, opacity, translateX: "-50%", translateY: "-50%" }}
    />
  );
}
