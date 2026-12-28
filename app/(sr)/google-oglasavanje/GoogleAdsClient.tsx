"use client";

import { BrandBackdrop } from "@/components/dark/DarkKit";
import React from "react";
import { motion } from "framer-motion";
import GoogleAdsHero from "@/components/google-ads/GoogleAdsHero";
import GoogleAdsTrust from "@/components/google-ads/GoogleAdsTrust";
import GoogleAdsIntro from "@/components/google-ads/GoogleAdsIntro";
import GoogleAdsServices from "@/components/google-ads/GoogleAdsServices";
import GoogleAdsPackages from "@/components/google-ads/GoogleAdsPackages";
import GoogleAdsProcess from "@/components/google-ads/GoogleAdsProcess";
import GoogleAdsWhy from "@/components/google-ads/GoogleAdsWhy";
import GoogleAdsFAQ from "@/components/google-ads/GoogleAdsFAQ";
import GoogleAdsCTA from "@/components/google-ads/GoogleAdsCTA";
import GoogleAdsClients from "@/components/google-ads/GoogleAdsClients";
import { MessagesProvider } from "@/lib/MessagesContext";
import type { Locale } from "@/i18n-config";

// Type for the message structure
type MessageValue = string | { [key: string]: MessageValue };
type Messages = Record<string, MessageValue>;

type Props = {
  locale: Locale;
  messages: Messages;
  adsLogos?: string[];
};

const Reveal = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.05, margin: "0px 0px -80px 0px" }}
    transition={{ duration: 0.55, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default function GoogleAdsClient({ locale, messages, adsLogos = [] }: Props) {
  return (
    <MessagesProvider locale={locale} messages={messages}>
      <div className="relative overflow-x-clip text-gray-300">
      <BrandBackdrop />
        {/* Ambijentalni sjaj u pozadini */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-orange-600/20 blur-[140px]" />
          <div className="absolute top-[1100px] -left-40 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-[120px]" />
          <div className="absolute top-[2800px] -right-40 h-[480px] w-[480px] rounded-full bg-orange-500/10 blur-[130px]" />
        </div>

        <div className="relative">
          <section className="pt-24 pb-10 md:pb-20 px-4">
            <GoogleAdsHero />
          </section>

          <div className="container mx-auto space-y-16 md:space-y-28 px-3 md:px-16 pb-16 md:pb-24">
            <Reveal>
              <GoogleAdsTrust />
            </Reveal>
            <Reveal>
              <GoogleAdsIntro />
            </Reveal>
            <Reveal>
              <GoogleAdsServices />
            </Reveal>
            <Reveal>
              <GoogleAdsPackages />
            </Reveal>
            {adsLogos.length > 0 && (
              <Reveal>
                <GoogleAdsClients logos={adsLogos} />
              </Reveal>
            )}
            <Reveal>
              <GoogleAdsCTA />
            </Reveal>
            <Reveal>
              <GoogleAdsWhy />
            </Reveal>
            <GoogleAdsProcess />
            <Reveal>
              <GoogleAdsFAQ />
            </Reveal>
          </div>
        </div>
      </div>
    </MessagesProvider>
  );
}
