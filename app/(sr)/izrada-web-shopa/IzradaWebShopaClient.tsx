"use client";

import React from "react";
import { motion } from "framer-motion";
import HeroWebshop from "@/components/web-shop/HeroWebshop";
import IntroWebshop from "@/components/web-shop/IntroWebshop";
import PaketeWebshop from "@/components/web-shop/PaketeWebshop";
import FeaturesWebshop from "@/components/web-shop/FeaturesWebshop";
import ProcesWebshop from "@/components/web-shop/ProcesWebshop";
import FAQWebshop from "@/components/web-shop/FAQWebshop";
import ResultsWebShop from "@/components/web-shop/ResultsWebShop";
import CtaWebShop from "@/components/web-shop/CtaWebShop";
import CtaBandShop from "@/components/web-shop/CtaBandShop";
import StickyCtaShop from "@/components/web-shop/StickyCtaShop";
import { MessagesProvider } from "@/lib/MessagesContext";
import type { Locale } from "@/i18n-config";

// Type for the message structure
type MessageValue = string | { [key: string]: MessageValue };
type Messages = Record<string, MessageValue>;

type Props = {
  locale: Locale;
  messages: Messages;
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

const IzradaWebShopaClient = ({ locale, messages }: Props) => {
  return (
    <MessagesProvider locale={locale} messages={messages}>
      <div className="relative overflow-x-clip bg-[#0b0d12] text-gray-300">
        {/* Ambijentalni sjaj u pozadini */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-orange-600/20 blur-[140px]" />
          <div className="absolute top-[900px] -left-40 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-[120px]" />
          <div className="absolute top-[2300px] -right-40 h-[480px] w-[480px] rounded-full bg-orange-500/10 blur-[130px]" />
        </div>

        <div className="relative">
          <section className="pt-24 pb-10 md:pb-20 px-4">
            <HeroWebshop />
          </section>

          <div className="container mx-auto space-y-16 md:space-y-28 px-3 md:px-16 pb-16 md:pb-24">
            <Reveal>
              <IntroWebshop />
            </Reveal>

            <Reveal>
              <ResultsWebShop />
            </Reveal>

            <CtaBandShop variant="a" />

            <Reveal>
              <FeaturesWebshop />
            </Reveal>

            <CtaBandShop variant="b" />

            <Reveal>
              <PaketeWebshop />
            </Reveal>

            <ProcesWebshop />

            <CtaBandShop variant="c" />

            <Reveal>
              <FAQWebshop />
            </Reveal>

            <Reveal>
              <CtaWebShop />
            </Reveal>
          </div>
        </div>
      </div>
      <StickyCtaShop />
    </MessagesProvider>
  );
};

export default IzradaWebShopaClient;
