"use client";

import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaHeart,
  FaPenFancy,
  FaCalendarAlt,
  FaBullhorn,
  FaChartPie,
  FaUsers,
  FaComments,
  FaVideo,
  FaHashtag,
  FaBullseye,
  FaWallet,
  FaChartLine,
  FaRedo,
} from "react-icons/fa";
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
import SocialMediaProcess from "./SocialMediaProcess";

type MessageValue = string | { [key: string]: MessageValue };
type Messages = Record<string, MessageValue>;
type Props = { locale: Locale; messages: Messages };

const NS = "socialMedia";
const SERVICE_ICONS = [FaPenFancy, FaCalendarAlt, FaBullhorn, FaChartPie, FaUsers, FaComments, FaVideo, FaHashtag];
const AD_ICONS = [FaBullseye, FaWallet, FaChartLine, FaRedo];

function Content() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const m = (k: string) => intl.formatMessage({ id: `${NS}.${k}` });
  const list = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => m(`${prefix}.${i}`));

  const links =
    locale === "en"
      ? { ads: "/en/google-ads", seo: "/en/seo-optimization", website: "/en/website-development" }
      : { ads: "/google-oglasavanje", seo: "/seo-optimizacija", website: "/izrada-sajta" };

  const pkg = (id: string, n: number, popular = false) => ({
    name: m(`packages.${id}.name`),
    tagline: m(`packages.${id}.description`),
    features: Array.from({ length: n }, (_, i) => m(`packages.${id}.feature${i + 1}`)),
    cta: m("packages.cta"),
    popular,
    badge: popular ? m("packages.popular") : undefined,
  });

  return (
    <DarkShell hero={<DarkHero ns={NS} icons={[FaFacebookF, FaInstagram, FaHeart]} />}>
      <Reveal>
        <IntroBlock
          title={m("intro.title")}
          paragraphs={[{ html: true, text: m("intro.p1") }, { html: true, text: m("intro.p2") }, { text: m("intro.local") }]}
          relatedLead={m("intro.related.lead")}
          related={[
            { label: m("intro.related.ads"), href: links.ads },
            { label: m("intro.related.seo"), href: links.seo },
            { label: m("intro.related.website"), href: links.website },
          ]}
        />
      </Reveal>
      <Reveal>
        <div>
          <SectionHeading title={m("services.title")} />
          <CardGrid
            deal
            cols={4}
            items={SERVICE_ICONS.map((Icon, i) => ({
              Icon,
              title: m(`services.service${i + 1}.title`),
              text: m(`services.service${i + 1}.description`),
            }))}
          />
        </div>
      </Reveal>
      <Reveal>
        <div>
          <SectionHeading title={m("platforms.title")} />
          <CardGrid
            cols={2}
            items={[
              { Icon: FaFacebookF, title: m("platforms.facebook.title"), text: `${m("platforms.facebook.description")} ${m("platforms.facebook.idealFor")}`, bullets: list("platforms.facebook.items", 5) },
              { Icon: FaInstagram, title: m("platforms.instagram.title"), text: `${m("platforms.instagram.description")} ${m("platforms.instagram.idealFor")}`, bullets: list("platforms.instagram.items", 6) },
            ]}
          />
        </div>
      </Reveal>
      <Reveal>
        <div>
          <SectionHeading title={m("packages.title")} subtitle={m("packages.subtitle")} />
          <PackageCards items={[pkg("starter", 6), pkg("professional", 7, true), pkg("premium", 6)]} />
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
      <Reveal>
        <div>
          <SectionHeading title={m("ads.title")} subtitle={m("ads.subtitle")} />
          <CardGrid
            cols={4}
            items={AD_ICONS.map((Icon, i) => ({
              Icon,
              title: m(`ads.features.${i}.title`),
              text: m(`ads.features.${i}.description`),
            }))}
          />
          <div className="mt-6">
            <CardGrid
              cols={2}
              items={[
                { Icon: FaFacebookF, title: m("ads.facebook.title"), bullets: list("ads.facebook.items", 4) },
                { Icon: FaInstagram, title: m("ads.instagram.title"), bullets: list("ads.instagram.items", 4) },
              ]}
            />
          </div>
        </div>
      </Reveal>
      <SocialMediaProcess />
      <Reveal>
        <FaqList
          title={m("faq.title")}
          items={Array.from({ length: 8 }, (_, i) => ({ q: m(`faq.faq${i + 1}.question`), a: m(`faq.faq${i + 1}.answer`) }))}
        />
      </Reveal>
    </DarkShell>
  );
}

export default function SocialMediaClient({ locale, messages }: Props) {
  return (
    <MessagesProvider locale={locale} messages={messages}>
      <Content />
    </MessagesProvider>
  );
}
