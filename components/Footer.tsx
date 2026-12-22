"use client";
import { BrandWatermark } from "@/components/BrandWord";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { Facebook, Instagram } from "lucide-react";
import Image from "next/image";
import { privacyHref, homeHref } from "@/locales/localeLinks";
import logoMark from "../public/images/logo-mark.png";
import { FaPhone } from "react-icons/fa6";
import { FaViber, FaWhatsapp, FaMapMarkerAlt, FaArrowUp } from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";

// Declare gtag_report_conversion function type
declare global {
  interface Window {
    gtag_report_conversion?: (url: string) => boolean;
  }
}

type FooterLink = { title: string; route: string };

const SERVICES: Record<"sr" | "en", FooterLink[]> = {
  sr: [
    { title: "Izrada sajta", route: "/izrada-sajta" },
    { title: "Izrada web shopa", route: "/izrada-web-shopa" },
    { title: "Izrada softvera", route: "/izrada-softvera" },
    { title: "SEO optimizacija", route: "/seo-optimizacija" },
    { title: "Google oglašavanje", route: "/google-oglasavanje" },
    { title: "Društvene mreže", route: "/drustvene-mreze" },
    { title: "Redizajn i migracija", route: "/redizajn-migracija" },
  ],
  en: [
    { title: "Website development", route: "/en/website-development" },
    { title: "Webshop development", route: "/en/webshop-development" },
    { title: "Software development", route: "/en/software-development" },
    { title: "SEO optimization", route: "/en/seo-optimization" },
    { title: "Google Ads", route: "/en/google-ads" },
    { title: "Social media", route: "/en/social-media" },
    { title: "Website redesign", route: "/en/website-redesign" },
  ],
};

const COMPANY: Record<"sr" | "en", FooterLink[]> = {
  sr: [
    { title: "Naslovna", route: "/" },
    { title: "Reference", route: "/#reference" },
    { title: "Kontakt", route: "/contact" },
  ],
  en: [
    { title: "Home", route: "/en" },
    { title: "References", route: "/en#reference" },
    { title: "Contact", route: "/en/contact" },
  ],
};

export default function Footer({
  message,
  rights,
  instagram,
  googlePartner,
  linksLabel,
  contactLabel,
}: {
  message: string;
  rights: string;
  instagram: string;
  googlePartner: string;
  linksLabel: string;
  contactLabel: string;
}) {
  const pathname = usePathname();
  const locale = pathname?.startsWith("/en") ? "en" : "sr";
  const en = locale === "en";

  const tagline = en
    ? "Websites, web shops and software, SEO and digital marketing. Agency based in Niš, Serbia."
    : message;
  const footerRights = en ? "All rights reserved." : rights;
  const footerGooglePartner = en ? "Official Google Partner" : googlePartner;
  const servicesLabel = en ? "Services" : "Usluge";
  const companyLabel = en ? "Company" : "Kompanija";
  const footerContactLabel = en ? "Contact" : contactLabel;
  void linksLabel;
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const contactRows = [
    { href: "tel:+381641967267", icon: <FaPhone />, iconClass: "text-orange-400", label: "+381 64 196 7267" },
    { href: "viber://chat?number=%2B381641967267", icon: <FaViber />, iconClass: "text-purple-400", label: "+381 64 196 7267" },
    { href: "https://wa.me/381641967267", icon: <FaWhatsapp />, iconClass: "text-green-400", label: "+381 64 196 7267", external: true },
    { href: "mailto:manikamwebsolutions@gmail.com", icon: <TfiEmail />, iconClass: "text-orange-400", label: "manikamwebsolutions@gmail.com" },
  ];

  const headingClass = "mb-5 flex items-center justify-center gap-3 text-sm font-bold uppercase tracking-wider text-white md:justify-start before:h-1 before:w-6 before:rounded-full before:bg-gradient-to-r before:from-orange-600 before:to-orange-400 before:content-['']";
  const linkClass = "inline-block text-gray-400 transition hover:translate-x-1 hover:text-orange-400";
  const pillClass = "flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-gray-300 transition hover:-translate-y-0.5 hover:border-orange-400/60 hover:text-white";

  return (
    <>
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0b0d12] [clip-path:inset(0)]">
      <div className="h-[3px] bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600" />
      {/* Ogroman natpis brenda kao pozadina footera */}
      <BrandWatermark className="z-0" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-orange-600/10 blur-[120px]"
      />

      <div className="container relative z-10 mx-auto px-4 py-12 text-white sm:px-6 md:px-16 md:py-16">
        <div className="grid grid-cols-1 gap-10 p-2 text-center sm:grid-cols-2 md:p-6 md:text-left lg:grid-cols-[1.4fr_1fr_0.8fr_1.2fr] lg:gap-8">
          {/* Brend */}
          <div className="flex flex-col items-center md:items-start sm:col-span-2 lg:col-span-1">
            <Link
              href={homeHref(en ? "en" : "sr")}
              className="flex items-center gap-3 rounded-xl transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <Image src={logoMark} alt="Manikam Web Solutions logo" height={48} className="h-12 w-auto" />
              <span className="flex flex-col text-left leading-none [font-family:var(--font-geist-sans),Arial,sans-serif]">
                <span className="text-[26px] font-black uppercase tracking-[0.04em]">Manikam</span>
                <span className="mt-1 bg-gradient-to-r from-orange-500 to-amber-300 bg-clip-text text-[11px] font-bold uppercase tracking-[0.34em] text-transparent">
                  Web Solutions
                </span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-gray-400">{tagline}</p>
            <a
              href="https://www.google.com/partners/agency?id=4348297071"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Partner"
              className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white p-2 pr-4 transition hover:-translate-y-0.5 hover:border-orange-400/60"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://www.gstatic.com/partners/badge/images/2026/PartnerBadgeClickable.svg"
                alt="Google Partner Badge"
                width={56}
                height={56}
              />
              <span className="text-left text-sm font-semibold text-gray-800">{footerGooglePartner}</span>
            </a>
          </div>

          {/* Usluge */}
          <nav aria-label={servicesLabel}>
            <h4 className={headingClass}>{servicesLabel}</h4>
            <ul className="space-y-3">
              {SERVICES[locale].map((item) => (
                <li key={item.route}>
                  <Link href={item.route} className={linkClass}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Kompanija */}
          <nav aria-label={companyLabel}>
            <h4 className={headingClass}>{companyLabel}</h4>
            <ul className="space-y-3">
              {COMPANY[locale].map((item) => (
                <li key={item.route}>
                  <Link href={item.route} className={linkClass}>
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={privacyHref(locale)} className={linkClass}>
                  {en ? "Privacy Policy" : "Politika privatnosti"}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Kontakt */}
          <div>
            <h4 className={headingClass}>{footerContactLabel}</h4>
            <ul className="space-y-3">
              {contactRows.map((row, i) => (
                <li key={i}>
                  <a
                    href={row.href}
                    target={row.external ? "_blank" : undefined}
                    rel={row.external ? "noopener noreferrer" : undefined}
                    onClick={() => window.gtag_report_conversion?.(row.href)}
                    className={pillClass}
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] ${row.iconClass}`}>
                      {row.icon}
                    </span>
                    {row.label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-gray-300">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-orange-400">
                  <FaMapMarkerAlt />
                </span>
                {en ? "Niš, Serbia" : "Niš, Srbija"}
              </li>
            </ul>

            <div className="mt-6 flex justify-center gap-3 md:justify-start">
              <a
                href="https://www.facebook.com/profile.php?id=61574784286298"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition hover:-translate-y-0.5 hover:border-orange-400 hover:bg-orange-500 hover:text-white"
                aria-label={en ? "Manikam Web Solutions on Facebook" : "Manikam Web Solutions na Facebooku"}
              >
                <Facebook size={18} />
              </a>
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition hover:-translate-y-0.5 hover:border-orange-400 hover:bg-orange-500 hover:text-white"
                aria-label={en ? "Manikam Web Solutions on Instagram" : "Manikam Web Solutions na Instagramu"}
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-sm text-gray-500 md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Manikam Web Solutions. {footerRights}
          </p>
        </div>
      </div>


    </footer>
    <AnimatePresence>
      {showTop && (
        <motion.button
          type="button"
          key="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={en ? "Back to top" : "Nazad na vrh"}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.92 }}
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-600 to-orange-400 text-lg text-white shadow-lg shadow-orange-600/40 ring-1 ring-white/20 md:bottom-8 md:right-8"
        >
          <FaArrowUp />
        </motion.button>
      )}
    </AnimatePresence>
    </>
  );
}
