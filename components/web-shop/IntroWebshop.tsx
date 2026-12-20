"use client";

import { motion } from "framer-motion";
import { useMessages } from "@/lib/MessagesContext";

const IntroWebshop = () => {
  const intl = useMessages();

  return (
    <div className="grid items-start gap-6 md:grid-cols-5 md:gap-12 rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-12 backdrop-blur">
      <div className="md:col-span-2">
        <motion.div
          className="mb-5 h-1 w-16 rounded-full bg-gradient-to-r from-orange-600 to-orange-400"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ originX: 0 }}
        />
        <h2 className="text-2xl md:text-4xl font-extrabold leading-tight tracking-tight text-white">
          {intl.formatMessage({ id: "webshopDevelopment.intro.title" })}
        </h2>
      </div>
      <div className="space-y-5 text-base md:text-lg leading-relaxed text-gray-300 md:col-span-3">
        <p>{intl.formatMessage({ id: "webshopDevelopment.intro.p1" })}</p>
        <p>{intl.formatMessage({ id: "webshopDevelopment.intro.p2" })}</p>
      </div>
    </div>
  );
};

export default IntroWebshop;
