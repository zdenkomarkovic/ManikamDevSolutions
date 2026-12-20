"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaPhone } from "react-icons/fa";
import { useMessages } from "@/lib/MessagesContext";

const StickyCtaShop = () => {
  const intl = useMessages();
  const phone = intl.formatMessage({ id: "webshopDevelopment.cta.phone" });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const form = document.getElementById("kontakt");
      const formTop = form ? form.getBoundingClientRect().top : Infinity;
      // Prikaži nakon hero sekcije, sakrij kad završna kontakt sekcija uđe u vidno polje (i ispod nje).
      setVisible(window.scrollY > 500 && formTop > window.innerHeight - 80);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0b0d12]/95 px-3 py-3 backdrop-blur md:hidden"
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          exit={{ y: 80 }}
          transition={{ duration: 0.25 }}
        >
          <div className="mx-auto flex max-w-md gap-2">
            <a
              href={`tel:${phone}`}
              onClick={() => window.gtag_report_conversion?.(`tel:${phone}`)}
              aria-label={phone}
              className="flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-5 text-white"
            >
              <FaPhone className="text-orange-400" />
            </a>
            <a
              href="#kontakt"
              className="flex-1 rounded-xl bg-gradient-to-r from-orange-600 to-orange-400 px-4 py-3 text-center text-base font-semibold text-white shadow-lg shadow-orange-600/30"
            >
              {intl.formatMessage({ id: "webshopDevelopment.hero.cta" })}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyCtaShop;
