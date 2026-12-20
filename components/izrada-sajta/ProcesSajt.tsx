"use client";

import { motion } from "framer-motion";
import { useMessages } from "@/lib/MessagesContext";

const stepIds = ["step1", "step2", "step3", "step4", "step5", "step6"];

const ProcesSajt = () => {
  const intl = useMessages();

  return (
    <div>
      <h2 className="mb-8 md:mb-12 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "websiteDevelopment.process.title" })}
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {stepIds.map((stepId, i) => (
          <motion.div
            key={stepId}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-white/[0.07]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-6 select-none text-[110px] font-black leading-none text-white/[0.04] transition-colors group-hover:text-orange-500/10"
            >
              {i + 1}
            </span>
            <div className="relative">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-lg font-bold text-white shadow-lg shadow-orange-600/25">
                {i + 1}
              </div>
              <h3 className="mb-2 text-lg md:text-xl font-bold text-white">
                {intl.formatMessage({ id: `websiteDevelopment.process.${stepId}.title` })}
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                {intl.formatMessage({ id: `websiteDevelopment.process.${stepId}.text` })}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProcesSajt;
