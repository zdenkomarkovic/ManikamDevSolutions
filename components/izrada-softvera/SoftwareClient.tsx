"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessagesProvider } from "@/lib/MessagesContext";
import type { Locale } from "@/i18n-config";
import SoftwareHero from "./SoftwareHero";
import SoftwareIntro from "./SoftwareIntro";
import SoftwareTypes from "./SoftwareTypes";
import SoftwareCTA from "./SoftwareCTA";
import SoftwareTechnologies from "./SoftwareTechnologies";
import SoftwareFeatures from "./SoftwareFeatures";
import SoftwareProcess from "./SoftwareProcess";
import SoftwareIndustries from "./SoftwareIndustries";
import SoftwareBenefits from "./SoftwareBenefits";
import SoftwareFAQ from "./SoftwareFAQ";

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

export default function SoftwareClient({ locale, messages }: Props) {
  return (
    <MessagesProvider locale={locale} messages={messages}>
      <div className="relative overflow-x-clip bg-[#0b0d12] text-gray-300">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-orange-600/20 blur-[140px]" />
          <div className="absolute top-[1200px] -left-40 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-[120px]" />
          <div className="absolute top-[3000px] -right-40 h-[480px] w-[480px] rounded-full bg-orange-500/10 blur-[130px]" />
        </div>

        <div className="relative">
          <section className="pt-24 pb-10 md:pb-20 px-4">
            <SoftwareHero />
          </section>

          <div className="container mx-auto space-y-16 md:space-y-28 px-3 md:px-16 pb-16 md:pb-24">
            <Reveal>
              <SoftwareIntro />
            </Reveal>
            <Reveal>
              <SoftwareTypes />
            </Reveal>
            <Reveal>
              <SoftwareCTA />
            </Reveal>
            <Reveal>
              <SoftwareTechnologies />
            </Reveal>
            <Reveal>
              <SoftwareFeatures />
            </Reveal>
            <SoftwareProcess />
            <Reveal>
              <SoftwareIndustries />
            </Reveal>
            <Reveal>
              <SoftwareBenefits />
            </Reveal>
            <Reveal>
              <SoftwareFAQ />
            </Reveal>
          </div>
        </div>
      </div>
    </MessagesProvider>
  );
}
