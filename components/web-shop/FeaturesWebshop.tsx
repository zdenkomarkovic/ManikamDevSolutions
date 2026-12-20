"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaShoppingCart,
  FaCreditCard,
  FaBoxes,
  FaTruck,
  FaUserFriends,
  FaChartLine,
  FaSearch,
  FaBell,
  FaMobile,
} from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const FeaturesWebshop = () => {
  const intl = useMessages();

  const features = [
    {
      icon: FaShoppingCart,
      titleId: "webshopDevelopment.features.catalog.title",
      descriptionId: "webshopDevelopment.features.catalog.description",
    },
    {
      icon: FaCreditCard,
      titleId: "webshopDevelopment.features.payment.title",
      descriptionId: "webshopDevelopment.features.payment.description",
    },
    {
      icon: FaBoxes,
      titleId: "webshopDevelopment.features.inventory.title",
      descriptionId: "webshopDevelopment.features.inventory.description",
    },
    {
      icon: FaTruck,
      titleId: "webshopDevelopment.features.shipping.title",
      descriptionId: "webshopDevelopment.features.shipping.description",
    },
    {
      icon: FaUserFriends,
      titleId: "webshopDevelopment.features.users.title",
      descriptionId: "webshopDevelopment.features.users.description",
    },
    {
      icon: FaChartLine,
      titleId: "webshopDevelopment.features.analytics.title",
      descriptionId: "webshopDevelopment.features.analytics.description",
    },
    {
      icon: FaSearch,
      titleId: "webshopDevelopment.features.seo.title",
      descriptionId: "webshopDevelopment.features.seo.description",
    },
    {
      icon: FaBell,
      titleId: "webshopDevelopment.features.notifications.title",
      descriptionId: "webshopDevelopment.features.notifications.description",
    },
    {
      icon: FaMobile,
      titleId: "webshopDevelopment.features.mobile.title",
      descriptionId: "webshopDevelopment.features.mobile.description",
    },
  ];

  return (
    <div>
      <div className="mb-10 md:mb-14 text-center">
        <h2 className="mb-4 text-2xl md:text-5xl font-extrabold tracking-tight text-white">
          {intl.formatMessage({ id: "webshopDevelopment.features.title" })}
        </h2>
        <p className="mx-auto max-w-3xl text-base md:text-lg text-gray-400">
          {intl.formatMessage({ id: "webshopDevelopment.features.subtitle" })}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.1, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.25 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-white/[0.07]"
            >
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-orange-500/0 blur-2xl transition-colors duration-300 group-hover:bg-orange-500/25"
              />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-xl text-white shadow-lg shadow-orange-600/25">
                  <Icon />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">
                  {intl.formatMessage({ id: feature.titleId })}
                </h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {intl.formatMessage({ id: feature.descriptionId })}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default FeaturesWebshop;
