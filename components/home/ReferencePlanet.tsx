"use client";
// 3D planeta pločica. Koristi se na stranici Google oglašavanje (logotipi klijenata).

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { FaExternalLinkAlt, FaHandPaper } from "react-icons/fa";
import { SectionHeading } from "@/components/dark/DarkKit";

const HOVER = "[@media(hover:hover)_and_(pointer:fine)]";
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const MAX_TILT = 38;

// Planeta od referenci: svaki sajt je pločica na površini lopte koja se sama vrti,
// a može da se zavrti prevlačenjem. Pločice sa zadnje strane su sakrivene.
function Tile({
  item, i, visit, setHover, style, children,
}: {
  item: PlanetItem; i: number; visit: string; setHover: (i: number | null) => void; style: React.CSSProperties; children: React.ReactNode;
}) {
  if (!item.link) {
    return (
      <div className="group absolute block" style={style} role="img" aria-label={item.title}>
        {children}
      </div>
    );
  }
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.title} - ${visit}`}
      onMouseEnter={() => setHover(i)}
      onMouseLeave={() => setHover(null)}
      onFocus={() => setHover(i)}
      onBlur={() => setHover(null)}
      draggable={false}
      className="group absolute block"
      style={style}
    >
      {children}
    </a>
  );
}


type PlanetItem = { title: string; image: string; link?: string; dark?: boolean };
type PlanetText = { title: string; subtitle: string; visit: string; hint: string };

export default function ReferencePlanet({ items, text, logos = false, id }: { items: PlanetItem[]; text: PlanetText; logos?: boolean; id?: string }) {
  const reduce = useReducedMotion();
  const m = (k: string) => text[k as keyof PlanetText];
  const all = items;
  const n = all.length;

  const stageRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const [R, setR] = useState(300);
  const [active, setActive] = useState<number | null>(null);
  const activeRef = useRef<number | null>(null);

  // Veličina planete prati širinu ekrana
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setR(Math.round(Math.min(380, Math.max(165, el.clientWidth * 0.4))));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Pozicije pločica na lopti (Fibonačijeva raspodela, ravnomerno)
  const tiles = useMemo(
    () =>
      all.map((_, i) => {
        const y = 1 - (2 * (i + 0.5)) / n;
        const lat = (Math.asin(y) * 180) / Math.PI;
        const lon = (((i * GOLDEN) % (2 * Math.PI)) * 180) / Math.PI;
        return { lat, lon };
      }),
    [all, n]
  );
  const tileW = Math.round(Math.sqrt((4 * Math.PI * R * R) / n) * 0.92);
  const tileH = Math.round(tileW * 0.72);

  // Rotacija: auto-vrtnja + prevlačenje sa inercijom
  useEffect(() => {
    const stage = stageRef.current;
    const sphere = sphereRef.current;
    if (!stage || !sphere) return;

    let rotY = -20;
    let rotX = -12;
    let velY = 0;
    let velX = 0;
    let dragging = false;
    let moved = 0;
    let lastX = 0;
    let lastY = 0;
    let visible = true;
    let raf = 0;
    let last = performance.now();

    const apply = () => {
      sphere.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    };
    apply();

    const tick = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      if (visible) {
        if (!dragging) {
          const hovering = activeRef.current !== null;
          if (!reduce && !hovering) velY += (0.011 - velY) * 0.04; // vraća se na laganu vrtnju
          else velY *= 0.9;
          velX *= 0.92;
          rotY += velY * dt;
          rotX = Math.max(-MAX_TILT, Math.min(MAX_TILT, rotX + velX * dt));
        }
        apply();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      moved = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      stage.dataset.dragging = "true";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      rotY += dx * 0.32;
      rotX = Math.max(-MAX_TILT, Math.min(MAX_TILT, rotX - dy * 0.22));
      velY = dx * 0.02;
      velX = -dy * 0.012;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      delete stage.dataset.dragging;
    };
    // Prevlačenje ne sme da otvori link
    const onClick = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
      moved = 0;
    };

    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    stage.addEventListener("click", onClick, true);

    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { rootMargin: "100px" });
    io.observe(stage);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("click", onClick, true);
    };
  }, [reduce]);

  const setHover = (i: number | null) => {
    activeRef.current = i;
    setActive(i);
  };
  const current = active !== null ? all[active] : null;

  return (
    <div id={id} className="scroll-mt-24">
      <SectionHeading title={m("title")} subtitle={m("subtitle")} />

      <div
        ref={stageRef}
        className="relative mx-auto w-full cursor-grab touch-pan-y select-none data-[dragging=true]:cursor-grabbing"
        style={{ height: R * 2 + 70, perspective: 1500 }}
      >
        {/* Sjaj i jezgro planete */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[calc(50%+10px)] rounded-full"
          style={{
            width: R * 2.1,
            height: R * 2.1,
            background:
              "radial-gradient(circle at 50% 45%, rgba(249,115,22,0.20) 0%, rgba(249,115,22,0.07) 45%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[calc(50%+10px)] rounded-full border border-white/10 bg-[#0b0d12]/70"
          style={{ width: R * 1.92, height: R * 1.92 }}
        />

        <div
          ref={sphereRef}
          className="absolute left-1/2 top-1/2 h-0 w-0 will-change-transform"
          style={{ transformStyle: "preserve-3d", marginTop: -10 }}
        >
          {all.map((item, i) => {
            const t = tiles[i];
            return (
              <Tile
                key={item.link ?? item.image}
                item={item}
                i={i}
                visit={m("visit")}
                setHover={setHover}
                style={{
                  width: tileW,
                  height: tileH,
                  marginLeft: -tileW / 2,
                  marginTop: -tileH / 2,
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  transform: `rotateY(${t.lon}deg) rotateX(${-t.lat}deg) translateZ(${R}px)`,
                }}
              >
                <span
                  className={`block h-full w-full overflow-hidden rounded-lg border border-white/15 ${logos ? (item.dark ? "bg-[#1b1e27] p-2.5" : "bg-[#f3f3f6] p-2.5") : "bg-[#12141a]"} shadow-lg shadow-black/40 transition duration-200 ease-out ${item.link ? `${HOVER}:group-hover:[transform:translateZ(46px)_scale(1.18)] ${HOVER}:group-hover:border-orange-400 ${HOVER}:group-hover:shadow-orange-500/30 group-focus-visible:[transform:translateZ(46px)_scale(1.18)] group-focus-visible:border-orange-400` : ""}`}
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <Image
                    src={item.image}
                    width={logos ? 240 : 420}
                    height={logos ? 180 : 320}
                    quality={60}
                    alt={logos ? `${item.title} logo` : `${item.title} - Manikam Web Solutions`}
                    sizes="200px"
                    draggable={false}
                    className={logos ? "h-full w-full object-contain" : "h-full w-full object-cover object-top"}
                  />
                </span>
              </Tile>
            );
          })}
        </div>
      </div>

      {/* Natpis i uputstvo */}
      <div className="mt-2 flex min-h-[64px] flex-col items-center justify-center gap-2 text-center">
        {current && current.link ? (
          <a
            href={current.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-5 py-2 text-base font-bold text-white"
          >
            {current.title}
            <FaExternalLinkAlt className="h-3 w-3 text-orange-400" aria-hidden="true" />
          </a>
        ) : (
          <p className="flex items-center gap-2 text-sm font-medium text-gray-400">
            <FaHandPaper className="text-orange-400" aria-hidden="true" />
            {m("hint")}
          </p>
        )}
      </div>
    </div>
  );
}
