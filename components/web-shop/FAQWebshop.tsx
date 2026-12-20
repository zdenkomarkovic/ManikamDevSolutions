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
    <div className="mt-16 bg-gradient-to-br from-gray-300 via-gray-100 to-gray-300 rounded-2xl p-4 md:p-8 shadow-lg border border-gray-100">
      <div className="flex justify-center mb-12">
        <motion.h2
          className="text-3xl font-extrabold inline-block bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {intl.formatMessage({ id: "webshopDevelopment.faq.title" })}
        </motion.h2>
      </div>
      <motion.div
        className="space-y-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            className={`${
              index !== faqs.length - 1
                ? "border-b border-gray-200 pb-6"
                : "pb-6"
            } border-l-4 border-orange-600 rounded-lg pl-4 md:pl-6`}
            variants={itemVariants}
            whileHover={{
              x: 10,
              transition: { duration: 0.3 },
            }}
          >
            <details className="group" open={index === 0}>
              <summary className="cursor-pointer list-none flex items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-xl font-bold inline-block bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
                  {intl.formatMessage({ id: faq.questionId })}
                </h3>
                <span
                  aria-hidden="true"
                  className="text-orange-600 text-2xl leading-none transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3">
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
