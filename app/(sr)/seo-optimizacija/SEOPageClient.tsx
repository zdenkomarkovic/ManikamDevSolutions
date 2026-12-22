"use client";

import React from "react";
import { FaSearch, FaChartLine, FaGlobe, FaCogs, FaFileAlt, FaLink, FaMapMarkerAlt } from "react-icons/fa";
import { MessagesProvider, useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import type { Locale } from "@/i18n-config";
import {
  DarkShell,
  DarkHero,
  Reveal,
  IntroBlock,
  SectionHeading,
  CardGrid,
  PackageCards,
  CtaPanel,
  FaqList,
} from "@/components/dark/DarkKit";
import SEOProcess from "@/components/seo/SEOProcess";

type MessageValue = string | { [key: string]: MessageValue };
type Messages = Record<string, MessageValue>;
type Props = { locale: Locale; messages: Messages };

const NS = "seoOptimization";

function Content() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const m = (k: string) => intl.formatMessage({ id: `${NS}.${k}` });

  const links =
    locale === "en"
      ? { ads: "/en/google-ads", website: "/en/website-development", webshop: "/en/webshop-development" }
      : { ads: "/google-oglasavanje", website: "/izrada-sajta", webshop: "/izrada-web-shopa" };

  const groups: [string, React.ComponentProps<typeof CardGrid>["items"][number]["Icon"], number][] = [
    ["technical", FaCogs, 5],
    ["onPage", FaFileAlt, 5],
    ["content", FaLink, 5],
    ["local", FaMapMarkerAlt, 5],
  ];

  const pkg = (id: string, n: number, popular = false) => ({
    name: m(`packages.${id}.title`),
    tagline: m(`packages.${id}.subtitle`),
    features: Array.from({ length: n }, (_, i) => m(`packages.${id}.feature${i + 1}`)),
    cta: m("packages.cta"),
    popular,
    badge: popular ? m("packages.popular") : undefined,
  });

  return (
    <DarkShell hero={<DarkHero ns={NS} icons={[FaSearch, FaChartLine, FaGlobe]} />}>
      <Reveal>
        <IntroBlock
          title={m("intro.title")}
          paragraphs={[
            { html: true, text: m("intro.p1") },
            { html: true, text: m("intro.p2") },
            { text: m("intro.local") },
          ]}
          relatedLead={m("intro.related.lead")}
          related={[
            { label: m("intro.related.ads"), href: links.ads },
            { label: m("intro.related.website"), href: links.website },
            { label: m("intro.related.webshop"), href: links.webshop },
          ]}
        />
      </Reveal>
      <Reveal>
        <div>
          <SectionHeading title={m("services.title")} subtitle={m("services.subtitle")} />
          <CardGrid
            deal
            cols={2}
            items={groups.map(([id, Icon, n]) => ({
              Icon,
              title: m(`services.${id}.title`),
              bullets: Array.from({ length: n }, (_, i) => m(`services.${id}.items.${i}`)),
            }))}
          />
        </div>
      </Reveal>
      <Reveal>
        <div>
          <SectionHeading title={m("packages.title")} subtitle={m("packages.subtitle")} />
          <PackageCards items={[pkg("starter", 6), pkg("professional", 7, true), pkg("enterprise", 8)]} />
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
      <SEOProcess />
      <Reveal>
        <FaqList
          title={m("faq.title")}
          items={Array.from({ length: 8 }, (_, i) => ({
            q: m(`faq.q${i + 1}.question`),
            a: m(`faq.q${i + 1}.answer`),
          }))}
        />
      </Reveal>
    </DarkShell>
  );
}

export default function SEOPageClient({ locale, messages }: Props) {
  return (
    <MessagesProvider locale={locale} messages={messages}>
      <Content />
    </MessagesProvider>
  );
}
