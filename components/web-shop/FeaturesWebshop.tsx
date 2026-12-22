"use client";

import React from "react";
import DealGrid from "@/components/dark/DealGrid";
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
      <DealGrid className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur md:p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-white/[0.07]"
            >
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-orange-500/0 blur-2xl transition-colors duration-300 group-hover:bg-orange-500/25"
              />
              <div className="relative">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-400 text-lg md:mb-4 md:h-12 md:w-12 md:text-xl text-white shadow-lg shadow-orange-600/25">
                  <Icon />
                </div>
                <h3 className="mb-1.5 text-[15px] font-bold leading-tight text-white md:mb-2 md:text-lg">
                  {intl.formatMessage({ id: feature.titleId })}
                </h3>
                <p className="text-xs leading-snug text-gray-400 md:text-sm md:leading-relaxed">
                  {intl.formatMessage({ id: feature.descriptionId })}
                </p>
              </div>
            </div>
          );
        })}
      </DealGrid>
    </div>
  );
};

export default FeaturesWebshop;
