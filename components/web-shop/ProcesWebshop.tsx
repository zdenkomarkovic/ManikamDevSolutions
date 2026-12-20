"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useCurrentLocale, useMessages } from "@/lib/MessagesContext";

const STEP_COUNT = 6;

const TEXT = {
  sr: {
    url: "vasa-prodavnica.rs",
    chips: ["Proizvodi", "Plaćanje", "Dostava"],
    plan: "SKICA",
    palette: "Boje i stil",
    payments: ["Kartice", "Kuriri", "Email", "Analitika"],
    admin: "Admin panel",
    add: "+ Dodaj proizvod",
    tests: ["Korpa", "Plaćanje", "Dostava", "Mobilna verzija", "Brzina"],
    live: "UŽIVO",
    order: "Nova porudžbina",
    buy: "Kupi",
    product: "Proizvod",
    stepLabel: "Korak",
  },
  en: {
    url: "your-store.com",
    chips: ["Products", "Payments", "Shipping"],
    plan: "SKETCH",
    palette: "Colors and style",
    payments: ["Cards", "Couriers", "Email", "Analytics"],
    admin: "Admin panel",
    add: "+ Add product",
    tests: ["Cart", "Payment", "Shipping", "Mobile version", "Speed"],
    live: "LIVE",
    order: "New order",
    buy: "Buy",
    product: "Product",
    stepLabel: "Step",
  },
} as const;

type Copy = (typeof TEXT)["sr"] | (typeof TEXT)["en"];

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.09 } },
};
const pop: Variants = {
  hidden: { opacity: 0, scale: 0.7, y: 10 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 18 },
  },
};
const slideIn: Variants = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

/* ---------- Scene 1: skica ---------- */
const SceneSketch = ({ t }: { t: Copy }) => (
  <motion.div className="relative h-full" variants={container} initial="hidden" animate="show">
    <motion.span
      variants={pop}
      className="absolute right-0 top-0 text-[10px] font-bold tracking-widest text-orange-400 border border-orange-400/60 rounded px-2 py-0.5 -rotate-3"
    >
      {t.plan}
    </motion.span>
    <motion.div variants={slideIn} className="h-5 w-3/4 border-2 border-dashed border-gray-500 rounded" />
    <motion.div variants={slideIn} className="mt-3 h-20 border-2 border-dashed border-gray-500 rounded" />
    <div className="mt-3 grid grid-cols-3 gap-2">
      {[0, 1, 2].map((i) => (
        <motion.div key={i} variants={pop} className="h-16 border-2 border-dashed border-gray-500 rounded" />
      ))}
    </div>
    <motion.div variants={container} className="mt-3 flex flex-wrap gap-2">
      {t.chips.map((c) => (
        <motion.span
          key={c}
          variants={pop}
          className="text-[11px] px-2 py-1 rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/40"
        >
          {c}
        </motion.span>
      ))}
    </motion.div>
  </motion.div>
);

/* ---------- Scene 2: dizajn ---------- */
const SceneDesign = ({ t }: { t: Copy }) => (
  <motion.div className="h-full" variants={container} initial="hidden" animate="show">
    <motion.div variants={slideIn} className="h-6 rounded bg-gradient-to-r from-orange-600 to-orange-400 flex items-center gap-2 px-2">
      <span className="w-3 h-3 rounded-full bg-white/90" />
      <span className="h-1.5 w-8 rounded bg-white/70" />
      <span className="h-1.5 w-8 rounded bg-white/70" />
      <span className="h-1.5 w-8 rounded bg-white/70" />
    </motion.div>
    <motion.div variants={slideIn} className="mt-3 h-20 rounded bg-gradient-to-br from-gray-700 to-gray-600 p-3 flex flex-col justify-center gap-1.5">
      <span className="h-2.5 w-2/3 rounded bg-white/90" />
      <span className="h-1.5 w-1/2 rounded bg-white/50" />
      <span className="mt-1 h-4 w-16 rounded bg-orange-500" />
    </motion.div>
    <div className="mt-3 grid grid-cols-3 gap-2">
      {[0, 1, 2].map((i) => (
        <motion.div key={i} variants={pop} className="rounded bg-gray-700 p-1.5">
          <div className="h-10 rounded bg-gradient-to-br from-orange-400/70 to-orange-600/70" />
          <div className="mt-1.5 h-1.5 w-3/4 rounded bg-white/60" />
        </motion.div>
      ))}
    </div>
    <motion.div variants={container} className="mt-3 flex items-center gap-2">
      {["bg-orange-600", "bg-orange-400", "bg-gray-100", "bg-gray-500", "bg-gray-900 border border-gray-600"].map((c) => (
        <motion.span key={c} variants={pop} className={`w-5 h-5 rounded-full ${c}`} />
      ))}
      <span className="ml-1 text-[11px] text-gray-400">{t.palette}</span>
    </motion.div>
  </motion.div>
);

/* ---------- Scene 3: razvoj ---------- */
const SceneCode = ({ t }: { t: Copy }) => {
  const lines = [
    ["w-1/3", "bg-orange-400"],
    ["w-2/3", "bg-gray-500"],
    ["w-1/2", "bg-gray-500"],
    ["w-3/4", "bg-sky-400"],
    ["w-2/5", "bg-gray-500"],
    ["w-3/5", "bg-emerald-400"],
  ];
  return (
    <motion.div className="h-full" variants={container} initial="hidden" animate="show">
      <div className="space-y-2 rounded bg-gray-950/70 p-3 font-mono">
        {lines.map(([w, c], i) => (
          <motion.div
            key={i}
            className={`h-2 rounded ${c} ${w} origin-left`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.15 * i, duration: 0.45, ease: "easeOut" }}
          />
        ))}
      </div>
      <motion.div variants={container} className="mt-3 grid grid-cols-2 gap-2">
        {t.payments.map((p) => (
          <motion.div
            key={p}
            variants={pop}
            className="flex items-center gap-2 rounded bg-gray-700 px-2 py-1.5 text-[12px] text-gray-100"
          >
            <span className="text-emerald-400">✓</span>
            {p}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

/* ---------- Scene 4: proizvodi ---------- */
const SceneProducts = ({ t }: { t: Copy }) => (
  <motion.div className="h-full" variants={container} initial="hidden" animate="show">
    <motion.div variants={slideIn} className="mb-3 flex items-center justify-between">
      <span className="text-[11px] text-gray-400">{t.admin}</span>
      <motion.span
        className="text-[11px] font-semibold rounded bg-orange-500 px-2 py-1 text-white"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 1.6 }}
      >
        {t.add}
      </motion.span>
    </motion.div>
    <div className="grid grid-cols-3 gap-2">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.div key={i} variants={pop} className="rounded bg-gray-700 p-1.5">
          <div
            className={`h-9 rounded bg-gradient-to-br ${
              i % 2 ? "from-gray-400/70 to-gray-500/70" : "from-orange-400/70 to-orange-600/70"
            }`}
          />
          <div className="mt-1.5 flex items-center justify-between">
            <span className="h-1.5 w-1/2 rounded bg-white/60" />
            <span className="text-[9px] font-bold text-orange-300">€</span>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

/* ---------- Scene 5: testiranje ---------- */
const SceneTest = ({ t }: { t: Copy }) => (
  <div className="h-full space-y-2">
    {t.tests.map((label, i) => (
      <motion.div
        key={label}
        className="flex items-center justify-between rounded bg-gray-700 px-3 py-1.5 text-[12px] text-gray-100"
        initial={{ opacity: 0, x: -14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.18 * i, duration: 0.3 }}
      >
        <span>{label}</span>
        <motion.span
          className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] text-white"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.18 * i + 0.35, type: "spring", stiffness: 400, damping: 14 }}
        >
          ✓
        </motion.span>
      </motion.div>
    ))}
    <div className="h-2 rounded-full bg-gray-700 overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-orange-600 to-emerald-400"
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ delay: 0.3, duration: 1.4, ease: "easeOut" }}
      />
    </div>
  </div>
);

/* ---------- Scene 6: lansiranje ---------- */
const SceneLaunch = ({ t }: { t: Copy }) => (
  <motion.div className="relative h-full" variants={container} initial="hidden" animate="show">
    <motion.span
      variants={pop}
      className="absolute right-0 top-0 z-10 flex items-center gap-1.5 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-bold text-white"
    >
      <motion.span
        className="h-1.5 w-1.5 rounded-full bg-white"
        animate={{ opacity: [1, 0.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.2 }}
      />
      {t.live}
    </motion.span>
    <motion.div variants={slideIn} className="h-6 w-4/5 rounded bg-gradient-to-r from-orange-600 to-orange-400" />
    <motion.div variants={slideIn} className="mt-3 h-16 rounded bg-gradient-to-br from-gray-700 to-gray-600" />
    <div className="mt-3 grid grid-cols-3 gap-2">
      {[0, 1, 2].map((i) => (
        <motion.div key={i} variants={pop} className="rounded bg-gray-700 p-1.5">
          <div className="h-8 rounded bg-gradient-to-br from-orange-400/70 to-orange-600/70" />
          <div className="mt-1.5 rounded bg-orange-500 py-0.5 text-center text-[9px] font-bold text-white">
            {t.buy}
          </div>
        </motion.div>
      ))}
    </div>
    {[0, 1].map((i) => (
      <motion.div
        key={i}
        className="absolute left-0 flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-[11px] font-semibold text-gray-800 shadow-lg"
        style={{ bottom: 6 + i * 4 }}
        initial={{ opacity: 0, y: 20, x: -10 }}
        animate={{ opacity: [0, 1, 1, 0], y: [20, 0, 0, -18], x: [-10, 0, 0, 0] }}
        transition={{ delay: 0.8 + i * 1.6, duration: 2.6, repeat: Infinity, repeatDelay: 1.2 }}
      >
        <span className="text-emerald-500">●</span>
        {t.order}
      </motion.div>
    ))}
  </motion.div>
);

const SCENES = [SceneSketch, SceneDesign, SceneCode, SceneProducts, SceneTest, SceneLaunch];

/* ---------- Glavna komponenta ---------- */
const ProcesWebshop = () => {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const t: Copy = TEXT[locale === "en" ? "en" : "sr"];
  const reduceMotion = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const Scene = SCENES[active];

  return (
    <div className="mt-16 bg-gradient-to-br from-gray-300 via-gray-100 to-gray-300 rounded-2xl p-5 md:p-8 shadow-lg border border-gray-100">
      <div className="flex justify-center mb-8 md:mb-12">
        <motion.h2
          className="text-3xl font-extrabold inline-block bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent text-center"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {intl.formatMessage({ id: "webshopDevelopment.process.title" })}
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-2 gap-4 md:gap-12 items-start">
        {/* Lepljivi prozor browsera */}
        <div className="sticky top-16 md:top-28 z-20 -mx-5 px-5 pb-3 pt-1 md:mx-0 md:px-0 md:py-0 bg-gradient-to-b from-gray-300 via-gray-200 to-transparent md:bg-none">
          <div className="mx-auto max-w-md rounded-xl bg-gray-900 shadow-2xl border border-gray-700 overflow-hidden">
            <div className="flex items-center gap-1.5 bg-gray-800 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="ml-3 flex-1 truncate rounded bg-gray-700 px-2 py-0.5 text-[11px] text-gray-300">
                {t.url}
              </span>
            </div>
            <div className="h-[210px] md:h-[300px] p-3 md:p-4 overflow-hidden">
              {reduceMotion ? (
                <Scene t={t} />
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    className="h-full"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Scene t={t} />
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
            {/* Napredak */}
            <div className="flex items-center gap-1.5 bg-gray-800 px-3 py-2">
              {Array.from({ length: STEP_COUNT }, (_, i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
                    i <= active ? "bg-gradient-to-r from-orange-600 to-orange-400" : "bg-gray-600"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Koraci */}
        <ol className="list-none m-0 p-0">
          {Array.from({ length: STEP_COUNT }, (_, i) => i + 1).map((n) => {
            const isActive = n - 1 === active;
            return (
              <motion.li
                key={n}
                className="flex min-h-[24vh] md:min-h-[30vh] items-center"
                onViewportEnter={() => setActive(n - 1)}
                viewport={{ margin: "-45% 0px -45% 0px" }}
              >
                <div
                  className={`flex gap-4 md:gap-6 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-40"
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl transition-all duration-500 ${
                      isActive
                        ? "bg-gradient-to-r from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-500/40 scale-110"
                        : "bg-gray-300 text-gray-500 border-2 border-gray-400"
                    }`}
                    aria-label={`${t.stepLabel} ${n}`}
                  >
                    {n}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold inline-block bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
                      {intl.formatMessage({ id: `webshopDevelopment.process.step${n}.title` })}
                    </h3>
                    <p className="mt-2">
                      {intl.formatMessage({ id: `webshopDevelopment.process.step${n}.description` })}
                    </p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

export default ProcesWebshop;
