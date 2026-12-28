"use client";

import React from "react";
import { FaBullhorn, FaFacebookF, FaInstagram, FaGoogle, FaGlobe, FaGift } from "react-icons/fa";
import { MessagesProvider, useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import type { Locale } from "@/i18n-config";
import {
  DarkShell,
  DarkHero,
  Reveal,
  IntroBlock,
  SectionHeading,
  CardGrid,
  CtaPanel,
  FaqList,
} from "@/components/dark/DarkKit";
import MarketingPaketTimeline from "@/components/marketing-paket/MarketingPaketTimeline";
import { contactHref } from "@/locales/localeLinks";

type MessageValue = string | { [key: string]: MessageValue };
type Messages = Record<string, MessageValue>;
type Props = { locale: Locale; messages: Messages };

const NS = "marketingPaket";
const SECTION_ICONS = [FaFacebookF, FaInstagram, FaGoogle, FaBullhorn];
const SECTION_COUNTS = [5, 5, 4, 3];

function Content() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const m = (k: string) => intl.formatMessage({ id: `${NS}.${k}` });
  const links =
    locale === "en"
      ? { social: "/en/social-media", ads: "/en/google-ads", website: "/en/website-development" }
      : { social: "/drustvene-mreze", ads: "/google-oglasavanje", website: "/izrada-sajta" };

  return (
    <DarkShell hero={<DarkHero ns={NS} icons={[FaBullhorn, FaGoogle, FaGlobe]} />}>
      <Reveal>
        <IntroBlock
          title={m("intro.title")}
          paragraphs={[{ html: true, text: m("intro.p1") }, { html: true, text: m("intro.p2") }, { text: m("intro.local") }]}
          relatedLead={m("intro.related.lead")}
          related={[
            { label: m("intro.related.social"), href: links.social },
            { label: m("intro.related.ads"), href: links.ads },
            { label: m("intro.related.website"), href: links.website },
          ]}
        />
      </Reveal>

      <Reveal>
        <div>
          <SectionHeading title={m("package.title")} />
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-orange-500/40 bg-gradient-to-b from-[#1a1410] to-[#0e1117] p-6 md:p-10 shadow-2xl shadow-orange-600/10">
            <span className="absolute right-0 top-0 rounded-bl-2xl bg-gradient-to-r from-orange-600 to-orange-400 px-5 py-2 text-xs font-bold tracking-wide text-white">
              {m("package.badge")}
            </span>
            <div className="mb-8 mt-6 md:mt-2">
              <h3 className="mb-2 text-2xl md:text-4xl font-bold text-white">{m("package.name")}</h3>
              <div className="mb-3 text-4xl md:text-6xl font-extrabold text-orange-400">
                {m("package.price")}
                <span className="text-lg font-medium text-gray-400 md:text-xl">{m("package.period")}</span>
              </div>
              <p className="max-w-2xl text-gray-300">{m("package.description")}</p>
            </div>
            <CardGrid
              cols={2}
              items={SECTION_ICONS.map((Icon, i) => ({
                Icon,
                title: m(`package.sections.${i}.title`),
                bullets: Array.from({ length: SECTION_COUNTS[i] }, (_, j) => m(`package.sections.${i}.items.${j}`)),
              }))}
            />
            <div className="mt-6 rounded-2xl border border-orange-500/40 bg-gradient-to-r from-orange-500/15 to-transparent p-6">
              <h4 className="mb-3 flex items-center gap-3 text-xl font-bold text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-lg text-white">
                  <FaGift />
                </span>
                {m("package.bonus.title")}
              </h4>
              <ul className="space-y-2 text-gray-200">
                <li>{m("package.bonus.items.0")}</li>
                <li>{m("package.bonus.items.1")}</li>
              </ul>
            </div>
            <a
              href={contactHref(locale)}
              className="mt-8 block rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 px-6 py-3 text-center text-base font-semibold text-white shadow-lg shadow-orange-600/30 transition hover:-translate-y-0.5"
            >
              {m("package.cta")}
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <CtaPanel
          ns={NS}
          title={m("cta.title")}
          subtitle={m("cta.subtitle")}
          listTitle={m("cta.resultsTitle")}
          items={[1, 2, 3, 4].map((n) => m(`cta.result${n}`))}
          whatsappLabel={m("cta.whatsappButton")}
        />
      </Reveal>

      <MarketingPaketTimeline />

      <Reveal>
        <FaqList
          title={m("faq.title")}
          items={Array.from({ length: 6 }, (_, i) => ({ q: m(`faq.items.${i}.question`), a: m(`faq.items.${i}.answer`) }))}
        />
      </Reveal>
    </DarkShell>
  );
}

export default function MarketingPaketClient({ locale, messages }: Props) {
  return (
    <MessagesProvider locale={locale} messages={messages}>
      <Content />
    </MessagesProvider>
  );
}
