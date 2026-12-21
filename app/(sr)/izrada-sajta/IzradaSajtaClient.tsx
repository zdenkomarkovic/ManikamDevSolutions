"use client";

import { BrandBackdrop } from "@/components/dark/DarkKit";
import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import HeroSajt from "@/components/izrada-sajta/HeroSajt";
import IntroSajt from "@/components/izrada-sajta/IntroSajt";
import PoredjenjeSajt from "@/components/izrada-sajta/PoredjenjeSajt";
import PaketiSajt from "@/components/izrada-sajta/PaketiSajt";
import CTASajt from "@/components/izrada-sajta/CTASajt";
import ProcesSajt from "@/components/izrada-sajta/ProcesSajt";
import FAQSajt from "@/components/izrada-sajta/FAQSajt";
import IndustrijeSajt from "@/components/izrada-sajta/IndustrijeSajt";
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

const IzradaSajtaClient = ({ locale, messages }: Props) => {
  const [selectedPaket, setSelectedPaket] = useState<string | undefined>(undefined);
  const handleSelectPaket = useCallback((paket: string) => setSelectedPaket(paket), []);

  return (
    <MessagesProvider locale={locale} messages={messages}>
      <div className="relative overflow-x-clip text-gray-300">
      <BrandBackdrop />
        {/* Ambijentalni sjaj u pozadini */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-orange-600/20 blur-[140px]" />
          <div className="absolute top-[1100px] -left-40 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-[120px]" />
          <div className="absolute top-[2600px] -right-40 h-[480px] w-[480px] rounded-full bg-orange-500/10 blur-[130px]" />
        </div>

        <div className="relative">
          <section className="pt-24 pb-10 md:pb-20 px-4">
            <HeroSajt />
          </section>

          <div className="container mx-auto space-y-16 md:space-y-28 px-3 md:px-16 pb-16 md:pb-24">
            <Reveal>
              <IntroSajt />
            </Reveal>

            <Reveal>
              <PoredjenjeSajt />
            </Reveal>

            <PaketiSajt onSelectPaket={handleSelectPaket} />

            <Reveal>
              <ProcesSajt />
            </Reveal>

            <Reveal>
              <CTASajt selectedPaket={selectedPaket} />
            </Reveal>

            <Reveal>
              <IndustrijeSajt />
            </Reveal>

            <Reveal>
              <FAQSajt />
            </Reveal>
          </div>
        </div>
      </div>
    </MessagesProvider>
  );
};

export default IzradaSajtaClient;
