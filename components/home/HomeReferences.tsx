"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, MotionValue, useMotionValue, useTransform } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt } from "react-icons/fa";
import { reference1, reference2 } from "@/constants/index";
import { useMessages } from "@/lib/MessagesContext";
import { SectionHeading } from "@/components/dark/DarkKit";

const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";
const STEP = 18.5; // ugao između susednih kartica na luku (stepeni)
const RAD = Math.PI / 180;
const VISIBLE = 4; // koliko kartica sa svake strane se iscrtava

type Ref = { title: string; image: string; link: string };
type Geom = { cw: number; ch: number; R: number; extra: number };

const mod = (v: number, n: number) => ((v % n) + n) % n;
const wrap = (v: number, n: number) => mod(v + n / 2, n) - n / 2;

function Card({
  i, n, pos, g, item, isCenter, onSelect, visit,
}: {
  i: number; n: number; pos: MotionValue<number>; g: Geom; item: Ref; isCenter: boolean; onSelect: (i: number) => void; visit: string;
}) {
  const d = useTransform(pos, (p) => wrap(i - p, n));
  const x = useTransform(d, (v) => g.R * Math.sin(v * STEP * RAD) + Math.sign(v) * Math.min(1, Math.abs(v)) * g.extra);
  const y = useTransform(d, (v) => g.R * (1 - Math.cos(v * STEP * RAD)));
  const rotate = useTransform(d, (v) => v * STEP * 0.85);
  const scale = useTransform(d, (v) => 1 - Math.min(Math.abs(v), 4) * 0.095);
  const opacity = useTransform(d, (v) => Math.max(0, 1 - Math.max(0, Math.abs(v) - 2) / 1.6));
  const zIndex = useTransform(d, (v) => 100 - Math.round(Math.abs(v) * 10));
  const shade = useTransform(d, (v) => Math.min(0.55, Math.abs(v) * 0.22));

  const frame = (
    <>
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#171a22] px-3" style={{ height: g.ch * 0.09 + 8 }}>
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-red-400/70" />
          <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
          <span className="h-2 w-2 rounded-full bg-green-400/70" />
        </span>
        <span className="min-w-0 flex-1 truncate text-center text-[11px] font-medium text-gray-400">{item.title}</span>
      </div>
      <div className="relative" style={{ height: g.ch - (g.ch * 0.09 + 8) }}>
        <Image
          src={item.image}
          fill
          sizes="520px"
          quality={70}
          alt={`${item.title} - Manikam Web Solutions`}
          draggable={false}
          className="object-cover object-top"
        />
        <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0b0d12]" style={{ opacity: shade }} />
        {isCenter && (
          <span className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/55 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-1.5 text-sm font-bold text-white">
              {visit}
              <FaExternalLinkAlt className="h-3 w-3" aria-hidden="true" />
            </span>
          </span>
        )}
      </div>
    </>
  );

  const cls = `group block h-full w-full overflow-hidden rounded-2xl border bg-[#12141a] text-left shadow-2xl shadow-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
    isCenter ? "border-orange-500/50" : "border-white/10"
  }`;

  return (
    <motion.li
      className="absolute left-1/2 top-0"
      style={{ width: g.cw, height: g.ch, marginLeft: -g.cw / 2, x, y, rotate, scale, opacity, zIndex }}
    >
      {isCenter ? (
        <a href={item.link} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} - ${visit}`} draggable={false} className={cls}>
          {frame}
        </a>
      ) : (
        <button type="button" onClick={() => onSelect(i)} aria-label={item.title} className={`${cls} cursor-pointer`}>
          {frame}
        </button>
      )}
    </motion.li>
  );
}

export default function HomeReferences() {
  const intl = useMessages();
  const m = (k: string) => intl.formatMessage({ id: `home.references.${k}` });
  const all = useMemo(() => [...reference2, ...reference1], []);
  const n = all.length;

  const stageRef = useRef<HTMLDivElement>(null);
  const pos = useMotionValue(0);
  const targetRef = useRef(0);
  const movedRef = useRef(0);
  const [center, setCenter] = useState(0);
  const [w, setW] = useState(1000);

  // Veličina prati širinu kontejnera
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setW(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const f = Math.min(1, Math.max(0.5, w / 1000));
  const g: Geom = { cw: Math.round(460 * f), ch: Math.round(460 * f * 0.68), R: Math.round(880 * f), extra: Math.round(112 * f) };
  const stageH = g.ch + Math.round(g.R * (1 - Math.cos(3 * STEP * RAD))) + 24;

  useEffect(() => pos.on("change", (v) => setCenter(mod(Math.round(v), n))), [pos, n]);

  const goTo = (target: number) => {
    targetRef.current = target;
    animate(pos, target, { type: "spring", stiffness: 140, damping: 22, mass: 0.9 });
  };
  const step = (delta: number) => goTo(Math.round(pos.get()) + delta);
  const select = (i: number) => {
    if (movedRef.current > 6) return;
    step(wrap(i - Math.round(pos.get()), n));
  };

  // Prevlačenje: horizontalno vrti točak, puštanje se zakači za najbližu karticu
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let dragging = false;
    let startX = 0;
    let startPos = 0;
    const PX_PER_STEP = 130;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      movedRef.current = 0;
      startX = e.clientX;
      startPos = pos.get();
      stage.dataset.dragging = "true";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      movedRef.current = Math.max(movedRef.current, Math.abs(dx));
      if (movedRef.current > 6) pos.set(startPos - dx / PX_PER_STEP);
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      delete stage.dataset.dragging;
      if (movedRef.current > 6) goTo(Math.round(pos.get()));
      setTimeout(() => (movedRef.current = 0), 0);
    };
    const onClick = (e: MouseEvent) => {
      if (movedRef.current > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    stage.addEventListener("click", onClick, true);
    return () => {
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("click", onClick, true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos]);

  // Skok na #reference (link "Reference" u meniju)
  useEffect(() => {
    if (window.location.hash === "#reference") {
      setTimeout(() => document.getElementById("reference")?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const navBtn = `flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition duration-150 ease-out active:scale-[0.94] ${HOVER}:hover:border-orange-400/70 ${HOVER}:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400`;
  const item = all[center];
  const window_ = Array.from({ length: VISIBLE * 2 + 1 }, (_, k) => mod(center + k - VISIBLE, n));

  return (
    <div id="reference" className="scroll-mt-24" onKeyDown={onKey}>
      <SectionHeading title={m("title")} subtitle={m("subtitle")} />

      <div
        ref={stageRef}
        className="relative mx-auto w-full cursor-grab touch-pan-y select-none overflow-hidden data-[dragging=true]:cursor-grabbing"
        style={{ height: stageH }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[110px]"
        />
        <ul className="absolute inset-x-0 top-0">
          {window_.map((i) => (
            <Card key={i} i={i} n={n} pos={pos} g={g} item={all[i]} isCenter={i === center} onSelect={select} visit={m("visit")} />
          ))}
        </ul>
      </div>

      <div className="mt-2 flex items-center justify-center gap-5">
        <button type="button" onClick={() => step(-1)} aria-label={m("prev")} className={navBtn}>
          <FaChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="min-w-0 max-w-[60vw] text-center">
          <p className="truncate text-lg font-bold text-white">{item.title}</p>
          <p className="text-sm font-medium text-gray-400" aria-live="polite">
            {center + 1} / {n}
          </p>
        </div>
        <button type="button" onClick={() => step(1)} aria-label={m("next")} className={navBtn}>
          <FaChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Linkovi za pretraživače i čitače ekrana */}
      <ul className="sr-only">
        {all.map((r) => (
          <li key={r.link}>
            <a href={r.link} target="_blank" rel="noopener noreferrer">
              {r.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
