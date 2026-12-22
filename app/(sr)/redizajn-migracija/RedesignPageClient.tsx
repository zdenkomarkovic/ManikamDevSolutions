"use client";

import React from "react";
import {
  FaSyncAlt,
  FaDesktop,
  FaRocket,
  FaBolt,
  FaSearch,
  FaMobileAlt,
  FaShieldAlt,
  FaPiggyBank,
  FaExpandArrowsAlt,
  FaTimesCircle,
  FaCheckCircle,
} from "react-icons/fa";
import { MessagesProvider, useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import type { Locale } from "@/i18n-config";
import { DarkShell, DarkHero, Reveal, IntroBlock, SectionHeading, CardGrid, CtaPanel, FaqList } from "@/components/dark/DarkKit";
import RedesignProcess from "@/components/redesign/RedesignProcess";

type MessageValue = string | { [key: string]: MessageValue };
type Messages = Record<string, MessageValue>;
type Props = { locale: Locale; messages: Messages };

const NS = "redesignMigration";
const WHY_ICONS = [FaBolt, FaSearch, FaMobileAlt, FaShieldAlt, FaPiggyBank, FaExpandArrowsAlt];

function Content() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const m = (k: string) => intl.formatMessage({ id: `${NS}.${k}` });
  const links =
    locale === "en"
      ? { website: "/en/website-development", webshop: "/en/webshop-development", seo: "/en/seo-optimization" }
      : { website: "/izrada-sajta", webshop: "/izrada-web-shopa", seo: "/seo-optimizacija" };

  return (
    <DarkShell hero={<DarkHero ns={NS} icons={[FaSyncAlt, FaDesktop, FaRocket]} />}>
      <Reveal>
        <div className="space-y-6">
          <IntroBlock
            title={m("intro.title")}
            paragraphs={[{ html: true, text: m("intro.p1") }, { html: true, text: m("intro.p2") }, { text: m("intro.local") }]}
            relatedLead={m("intro.related.lead")}
            related={[
              { label: m("intro.related.website"), href: links.website },
              { label: m("intro.related.webshop"), href: links.webshop },
              { label: m("intro.related.seo"), href: links.seo },
            ]}
          />
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-8 backdrop-blur">
              <h3 className="mb-4 text-xl font-bold text-white">{m("compare.oldTitle")}</h3>
              <ul className="space-y-3">
                {Array.from({ length: 5 }, (_, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <FaTimesCircle className="mt-1 shrink-0 text-gray-500" />
                    {m(`compare.old.${i}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-orange-500/40 bg-gradient-to-br from-[#1a1410] to-[#12151c] p-6 md:p-8">
              <h3 className="mb-4 text-xl font-bold text-white">{m("compare.newTitle")}</h3>
              <ul className="space-y-3">
                {Array.from({ length: 5 }, (_, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-100">
                    <FaCheckCircle className="mt-1 shrink-0 text-orange-400" />
                    {m(`compare.new.${i}`)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <div>
          <SectionHeading title={m("why.title")} subtitle={m("why.subtitle")} />
          <CardGrid
            deal
            items={WHY_ICONS.map((Icon, i) => ({
              Icon,
              title: m(`why.items.${i}.title`),
              text: m(`why.items.${i}.description`),
            }))}
          />
        </div>
      </Reveal>
      <Reveal>
        <CtaPanel
          ns={NS}
          title={m("cta.title")}
          subtitle={m("cta.subtitle")}
          listTitle={m("cta.resultsTitle")}
          items={[1, 2, 3, 4].map((n) => m(`cta.result${n}`))}
        />
      </Reveal>
      <RedesignProcess />
      <Reveal>
        <FaqList
          title={m("faq.title")}
          items={Array.from({ length: 9 }, (_, i) => ({
            q: m(`faq.items.${i}.question`),
            a: m(`faq.items.${i}.answer`),
          }))}
        />
      </Reveal>
    </DarkShell>
  );
}

export default function RedesignPageClient({ locale, messages }: Props) {
  return (
    <MessagesProvider locale={locale} messages={messages}>
      <Content />
    </MessagesProvider>
  );
}
