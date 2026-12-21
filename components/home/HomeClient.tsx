"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { MessagesProvider, useMessages, useCurrentLocale } from "@/lib/MessagesContext";
import type { Locale } from "@/i18n-config";
import { Reveal, IntroBlock, CtaPanel, FaqList, BrandBackdrop } from "@/components/dark/DarkKit";
import HomeHero from "./HomeHero";
import HomeServices from "./HomeServices";
import HomeReferences from "./HomeReferences";
import HomeAbout from "./HomeAbout";

type MessageValue = string | { [key: string]: MessageValue };
type Messages = Record<string, MessageValue>;

const NS = "home";

function Content() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const m = (k: string) => intl.formatMessage({ id: `${NS}.${k}` });
  const links =
    locale === "en"
      ? { site: "/en/website-development", shop: "/en/webshop-development", software: "/en/software-development", seo: "/en/seo-optimization" }
      : { site: "/izrada-sajta", shop: "/izrada-web-shopa", software: "/izrada-softvera", seo: "/seo-optimizacija" };

  return (
    <div className="relative overflow-x-clip text-gray-300">
      <BrandBackdrop />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[100dvh] bottom-0">
        <div className="absolute top-[400px] -left-40 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-[120px]" />
        <div className="absolute top-[2200px] -right-40 h-[480px] w-[480px] rounded-full bg-orange-500/10 blur-[130px]" />
      </div>
      <HomeHero />
      <div className="container relative mx-auto space-y-16 px-3 py-16 md:space-y-28 md:px-16 md:py-24">
        <Reveal>
          <IntroBlock
            title={m("intro.title")}
            paragraphs={[{ html: true, text: m("intro.p1") }, { text: m("intro.p2") }]}
            relatedLead={m("intro.related.lead")}
            related={[
              { label: m("intro.related.site"), href: links.site },
              { label: m("intro.related.shop"), href: links.shop },
              { label: m("intro.related.software"), href: links.software },
              { label: m("intro.related.seo"), href: links.seo },
            ]}
          />
        </Reveal>

        <HomeServices />

        <HomeAbout />

        <Reveal>
          <CtaPanel
            ns={NS}
            title={m("cta.title")}
            subtitle={m("cta.subtitle")}
            listTitle={m("cta.listTitle")}
            items={[1, 2, 3].map((n) => m(`cta.item${n}`))}
            whatsappLabel={m("cta.whatsapp")}
          />
        </Reveal>

        <HomeReferences />

        <Reveal>
          <FaqList
            title={m("faq.title")}
            items={Array.from({ length: 7 }, (_, i) => ({ q: m(`faq.items.${i}.question`), a: m(`faq.items.${i}.answer`) }))}
          />
        </Reveal>
      </div>
    </div>
  );
}

export default function HomeClient({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <MessagesProvider locale={locale} messages={messages}>
      <MotionConfig reducedMotion="user">
        <Content />
      </MotionConfig>
    </MessagesProvider>
  );
}
