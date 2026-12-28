"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FaCheck, FaPhone, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import { contactHref } from "@/locales/localeLinks";
import DealGrid from "@/components/dark/DealGrid";

declare global {
  interface Window {
    gtag_report_conversion?: (url: string) => boolean;
  }
}

/* ---------- Okvir stranice ---------- */

export const Reveal = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.05, margin: "0px 0px -80px 0px" }}
    transition={{ duration: 0.55, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

/** Fiksirana tamna osnova tamnih stranica (natpis brenda je globalni, iznad nje). */
export function BrandBackdrop() {
  return <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 bg-[#0b0d12]" />;
}

export function DarkShell({ hero, children }: { hero: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="relative overflow-x-clip text-gray-300">
      <BrandBackdrop />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-orange-600/20 blur-[140px]" />
        <div className="absolute top-[1200px] -left-40 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-[120px]" />
        <div className="absolute top-[3000px] -right-40 h-[480px] w-[480px] rounded-full bg-orange-500/10 blur-[130px]" />
      </div>
      <div className="relative">
        <section className="pt-24 pb-10 md:pb-20 px-4">{hero}</section>
        <div className="container mx-auto space-y-16 md:space-y-28 px-3 md:px-16 pb-16 md:pb-24">{children}</div>
      </div>
    </div>
  );
}

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10 md:mb-14 text-center">
      <h2 className="text-2xl md:text-5xl font-extrabold tracking-tight text-white">{title}</h2>
      {subtitle && <p className="mx-auto mt-4 max-w-3xl text-base md:text-lg text-gray-400">{subtitle}</p>}
    </div>
  );
}

/* ---------- Hero ---------- */

export function DarkHero({ ns, icons }: { ns: string; icons: IconType[] }) {
  const intl = useMessages();
  const m = (k: string) => intl.formatMessage({ id: `${ns}.${k}` });
  const phone = m("cta.phone");
  const spots = ["left-[4%] top-[8%]", "right-[5%] top-[22%]", "left-[10%] bottom-[8%]"];

  return (
    <div className="relative container mx-auto text-center">
      {icons.slice(0, 3).map((Icon, i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          className={`hidden lg:flex absolute ${spots[i]} h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-2xl text-orange-400 backdrop-blur`}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 1.1 }}
        >
          <Icon />
        </motion.div>
      ))}
      <motion.h1
        className="text-[38px] leading-[1.05] md:text-8xl font-[900] tracking-tight py-4 md:py-10 bg-gradient-to-b from-white via-gray-100 to-orange-300 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {m("hero.title")}
      </motion.h1>
      <motion.p
        className="mx-auto mb-8 max-w-3xl text-base md:text-xl leading-relaxed text-gray-300"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {m("hero.subtitle")}
      </motion.p>
      <motion.div
        className="mb-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <a
          href="#kontakt"
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-orange-600/30 transition hover:-translate-y-0.5 hover:shadow-orange-500/50"
        >
          {m("hero.cta")}
        </a>
        <a
          href={`tel:${phone}`}
          onClick={() => window.gtag_report_conversion?.(`tel:${phone}`)}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-6 py-3 text-base font-semibold text-white backdrop-blur transition hover:border-orange-400/60 hover:bg-white/[0.09]"
        >
          <FaPhone className="text-orange-400" />
          {phone}
        </a>
      </motion.div>
      <motion.div
        className="flex flex-wrap justify-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        {["badge1", "badge2", "badge3"].map((b) => (
          <span
            key={b}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs md:text-sm font-medium text-gray-200 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            {m(`hero.${b}`)}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------- Uvod ---------- */

export type RelatedLink = { label: string; href: string };

export function IntroBlock({
  title,
  paragraphs,
  relatedLead,
  related,
}: {
  title: string;
  paragraphs: { html?: boolean; text: string }[];
  relatedLead: string;
  related: RelatedLink[];
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-12 backdrop-blur">
      <div className="grid items-start gap-6 md:grid-cols-5 md:gap-12">
        <div className="md:col-span-2">
          <motion.div
            className="mb-5 h-1 w-16 rounded-full bg-gradient-to-r from-orange-600 to-orange-400"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ originX: 0 }}
          />
          <h2 className="text-2xl md:text-4xl font-extrabold leading-tight tracking-tight text-white">{title}</h2>
        </div>
        <div className="space-y-5 text-base md:text-lg leading-relaxed text-gray-300 md:col-span-3 [&_strong]:font-semibold [&_strong]:text-white">
          {paragraphs.map((p, i) =>
            p.html ? <p key={i} dangerouslySetInnerHTML={{ __html: p.text }} /> : <p key={i}>{p.text}</p>
          )}
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span className="text-sm text-gray-400">{relatedLead}</span>
        {related.map((r) => (
          <Link
            key={r.href}
            href={r.href}
            className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-medium text-gray-200 transition hover:border-orange-400/60 hover:text-white"
          >
            {r.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ---------- Kartice ---------- */

export type CardItem = { Icon?: IconType; title: string; text?: string; bullets?: string[] };

export function CardGrid({ items, cols = 3, deal = false }: { items: CardItem[]; cols?: 2 | 3 | 4; deal?: boolean }) {
  const colClass =
    cols === 4 ? "md:grid-cols-2 lg:grid-cols-4" : cols === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  const renderCard = ({ Icon, title, text, bullets }: CardItem) => (
    <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur md:p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-white/[0.07]">
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-orange-500/0 blur-2xl transition-colors duration-300 group-hover:bg-orange-500/25"
      />
      <div className="relative">
        {Icon && (
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-lg md:mb-4 md:h-12 md:w-12 md:text-xl text-white shadow-lg shadow-orange-600/25">
            <Icon />
          </div>
        )}
        <h3 className="mb-1.5 text-[15px] font-bold leading-tight text-white md:mb-2 md:text-lg">{title}</h3>
        {text && <p className="text-xs leading-snug text-gray-400 md:text-sm md:leading-relaxed">{text}</p>}
        {bullets && (
          <ul className="mt-2 space-y-1.5 md:mt-3 md:space-y-2">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-1.5 text-xs text-gray-300 md:gap-2 md:text-sm">
                <FaCheck className="mt-1 shrink-0 text-xs text-orange-400" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

  if (deal) {
    return (
      <DealGrid className={`grid grid-cols-2 gap-3 md:gap-6 ${colClass}`}>
        {items.map((it) => (
          <React.Fragment key={it.title}>{renderCard(it)}</React.Fragment>
        ))}
      </DealGrid>
    );
  }


  return (
    <div className={`grid grid-cols-1 gap-4 md:gap-6 ${colClass}`}>
      {items.map(({ Icon, title, text, bullets }, i) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: (i % 3) * 0.1, ease: "easeOut" }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-white/[0.07]"
        >
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-orange-500/0 blur-2xl transition-colors duration-300 group-hover:bg-orange-500/25"
          />
          <div className="relative">
            {Icon && (
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-xl text-white shadow-lg shadow-orange-600/25">
                <Icon />
              </div>
            )}
            <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
            {text && <p className="text-sm leading-relaxed text-gray-400">{text}</p>}
            {bullets && (
              <ul className="mt-3 space-y-2">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-gray-300">
                    <FaCheck className="mt-1 shrink-0 text-xs text-orange-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Paketi ---------- */

export type PackageItem = {
  name: string;
  tagline: string;
  features: string[];
  cta: string;
  popular?: boolean;
  badge?: string;
};

export function PackageCards({ items }: { items: PackageItem[] }) {
  const locale = useCurrentLocale();
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
      {items.map((pkg, index) => (
        <motion.div
          key={pkg.name}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className={`relative rounded-3xl ${
            pkg.popular
              ? "bg-gradient-to-b from-orange-500 via-orange-600/60 to-orange-500/10 p-px lg:-my-4 shadow-2xl shadow-orange-600/20"
              : "border border-white/10"
          }`}
        >
          <div
            className={`flex h-full flex-col rounded-3xl p-6 md:p-8 ${
              pkg.popular ? "bg-[#12151c]" : "bg-white/[0.04] backdrop-blur"
            }`}
          >
            {pkg.popular && pkg.badge && (
              <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-orange-600 to-orange-400 px-4 py-1 text-xs font-bold tracking-wide text-white shadow-lg">
                {pkg.badge}
              </span>
            )}
            <h3 className="mb-2 text-2xl font-bold text-white">{pkg.name}</h3>
            <p className="mb-6 text-sm md:text-base text-gray-400">{pkg.tagline}</p>
            <div className="mb-6 h-px w-full bg-gradient-to-r from-orange-500/60 via-white/10 to-transparent" />
            <ul className="mb-8 flex-1 space-y-3">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm md:text-base text-gray-200">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-orange-500/15 text-xs text-orange-400">
                    <FaCheck />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href={contactHref(locale)}
              className={`block rounded-xl px-6 py-3 text-center text-base font-semibold transition hover:-translate-y-0.5 ${
                pkg.popular
                  ? "bg-gradient-to-r from-orange-600 to-orange-400 text-white shadow-lg shadow-orange-600/30"
                  : "border border-white/15 bg-white/[0.05] text-white hover:border-orange-400/60"
              }`}
            >
              {pkg.cta}
            </a>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- CTA ---------- */

export function CtaPanel({
  ns,
  title,
  listTitle,
  items,
  subtitle,
  whatsappLabel,
}: {
  ns: string;
  title: string;
  listTitle: string;
  items: string[];
  subtitle?: string;
  whatsappLabel?: string;
}) {
  const intl = useMessages();
  const phone = intl.formatMessage({ id: `${ns}.cta.phone` });
  const email = intl.formatMessage({ id: `${ns}.cta.email` });

  return (
    <div
      id="kontakt"
      className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-orange-500/30 bg-gradient-to-br from-[#1a1410] via-[#12151c] to-[#0b0d12] p-6 md:p-14"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/25 blur-[110px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-orange-600/15 blur-[110px]" />
      <div className="relative grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="mb-3 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-white">{title}</h2>
          {subtitle && <p className="mb-6 text-base md:text-lg text-gray-300">{subtitle}</p>}
          <h3 className="mb-4 mt-6 text-sm font-semibold uppercase tracking-widest text-orange-400">{listTitle}</h3>
          <ul className="space-y-3">
            {items.map((text, i) => (
              <motion.li
                key={text}
                className="flex items-start gap-3 text-gray-200"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-xs text-orange-400">
                  <FaCheck />
                </span>
                {text}
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <a
            href={`tel:${phone}`}
            onClick={() => window.gtag_report_conversion?.(`tel:${phone}`)}
            className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 px-4 py-3 text-white shadow-xl shadow-orange-600/30 transition hover:-translate-y-0.5 hover:shadow-orange-500/50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20 text-base">
              <FaPhone />
            </span>
            <span className="text-base md:text-lg font-semibold">{phone}</span>
          </a>
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-orange-400/60"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/20 text-base text-orange-400">
              <FaEnvelope />
            </span>
            <span className="break-all text-base md:text-lg font-semibold">{email}</span>
          </a>
          {whatsappLabel && (
            <a
              href={`https://wa.me/${phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-green-400/60"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-500/20 text-xl text-green-400">
                <FaWhatsapp />
              </span>
              <span className="text-base md:text-lg font-semibold">{whatsappLabel}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- FAQ ---------- */

export function FaqList({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <div>
      <SectionHeading title={title} />
      <div className="mx-auto max-w-4xl space-y-3">
        {items.map((it, i) => (
          <motion.div
            key={it.q}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur transition-colors has-[details[open]]:border-orange-500/40 has-[details[open]]:bg-white/[0.07] hover:border-orange-500/30"
          >
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base md:text-xl font-semibold text-white">{it.q}</h3>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500/15 text-xl leading-none text-orange-400 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 md:px-6 md:pb-6 text-sm md:text-base leading-relaxed text-gray-300">{it.a}</p>
            </details>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
