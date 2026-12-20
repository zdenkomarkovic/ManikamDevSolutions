"use client";

import { motion } from "framer-motion";
import { useMessages } from "@/lib/MessagesContext";

const FAQWebshop = () => {
  const intl = useMessages();

  const faqs = [
    {
      questionId: "webshopDevelopment.faq.q1.question",
      answerId: "webshopDevelopment.faq.q1.answer",
    },
    {
      questionId: "webshopDevelopment.faq.q2.question",
      answerId: "webshopDevelopment.faq.q2.answer",
    },
    {
      questionId: "webshopDevelopment.faq.q3.question",
      answerId: "webshopDevelopment.faq.q3.answer",
    },
    {
      questionId: "webshopDevelopment.faq.q4.question",
      answerId: "webshopDevelopment.faq.q4.answer",
    },
    {
      questionId: "webshopDevelopment.faq.q5.question",
      answerId: "webshopDevelopment.faq.q5.answer",
    },
    {
      questionId: "webshopDevelopment.faq.q6.question",
      answerId: "webshopDevelopment.faq.q6.answer",
    },
    {
      questionId: "webshopDevelopment.faq.q7.question",
      answerId: "webshopDevelopment.faq.q7.answer",
    },
    {
      questionId: "webshopDevelopment.faq.q8.question",
      answerId: "webshopDevelopment.faq.q8.answer",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      x: -20,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div>
      <h2 className="mb-8 md:mb-12 text-center text-2xl md:text-5xl font-extrabold tracking-tight text-white">
        {intl.formatMessage({ id: "webshopDevelopment.faq.title" })}
      </h2>
      <motion.div
        className="mx-auto max-w-4xl space-y-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur transition-colors has-[details[open]]:border-orange-500/40 has-[details[open]]:bg-white/[0.07] hover:border-orange-500/30"
            variants={itemVariants}
          >
            <details className="group" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base md:text-xl font-semibold text-white">
                  {intl.formatMessage({ id: faq.questionId })}
                </h3>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500/15 text-xl leading-none text-orange-400 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 md:px-6 md:pb-6 text-sm md:text-base leading-relaxed text-gray-300">
                {intl.formatMessage({ id: faq.answerId })}
              </p>
            </details>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default FAQWebshop;
