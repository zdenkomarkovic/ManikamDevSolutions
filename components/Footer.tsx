"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Facebook, Instagram } from "lucide-react";
import { getNavList } from "@/locales/navUtils";
import { privacyHref } from "@/locales/localeLinks";
import { FaPhone } from "react-icons/fa6";
import { FaViber, FaWhatsapp } from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";

// Declare gtag_report_conversion function type
declare global {
  interface Window {
    gtag_report_conversion?: (url: string) => boolean;
  }
}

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
  const navList = getNavList(locale);
  const footerMessage = locale === "en" ? "We create stories worth remembering." : message;
  const footerRights = locale === "en" ? "All rights reserved." : rights;
  const footerGooglePartner = locale === "en" ? "Official Google Partner" : googlePartner;
  const footerLinksLabel = locale === "en" ? "Links" : linksLabel;
  const footerContactLabel = locale === "en" ? "Contact" : contactLabel;
  const footerLinks = navList.flatMap((item) =>
    item.submenu ? item.submenu : item.route ? [{ title: item.title, route: item.route }] : []
  );

  const contactRows = [
    {
      href: "tel:+381641967267",
      icon: <FaPhone />,
      iconClass: "text-orange-400",
      label: "+381 64 196 7267",
    },
    {
      href: "viber://chat?number=%2B381641967267",
      icon: <FaViber />,
      iconClass: "text-purple-400",
      label: "+381 64 196 7267",
    },
    {
      href: "https://wa.me/381641967267",
      icon: <FaWhatsapp />,
      iconClass: "text-green-400",
      label: "+381 64 196 7267",
      external: true,
    },
    {
      href: "mailto:office@manikamwebsolutions.com",
      icon: <TfiEmail />,
      iconClass: "text-orange-400",
      label: "office@manikamwebsolutions.com",
    },
  ];

  return (
    <motion.footer
      className="bg-gray-900 border-t border-white/10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
    >
      <div className="h-[3px] bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600" />

      <div className="container mx-auto px-4 sm:px-6 md:px-16 py-12 md:py-16 text-white">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr_1fr] gap-10 md:gap-8 text-center md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xl font-bold">
              Manikam{" "}
              <span className="bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
                Web
              </span>{" "}
              Solutions
            </h3>
            <p className="mt-2 text-gray-400 max-w-xs">{footerMessage}</p>

            <a
              href="https://www.google.com/partners/agency?id=4348297071"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Partner"
              className="mt-6 inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-4 py-3 transition-colors"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://www.gstatic.com/partners/badge/images/2026/PartnerBadgeClickable.svg"
                alt="Google Partner Badge"
                width={56}
                height={56}
              />
              <span className="text-sm font-medium text-gray-300 text-left">
                {footerGooglePartner}
              </span>
            </a>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-500 mb-5">
              {footerLinksLabel}
            </h4>
            <ul className="space-y-3 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-3 md:space-y-0">
              {footerLinks.map((item, i) => (
                <li key={i}>
                  <Link
                    href={item.route}
                    className="text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-500 mb-5">
              {footerContactLabel}
            </h4>
            <ul className="space-y-3">
              {contactRows.map((row, i) => (
                <li key={i} className="flex justify-center md:justify-start">
                  <a
                    href={row.href}
                    target={row.external ? "_blank" : undefined}
                    rel={row.external ? "noopener noreferrer" : undefined}
                    onClick={() => window.gtag_report_conversion?.(row.href)}
                    className="flex items-center gap-3 text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    <span className={`flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ${row.iconClass}`}>
                      {row.icon}
                    </span>
                    {row.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex gap-3 justify-center md:justify-start mt-6">
              <a
                href="https://www.facebook.com/profile.php?id=61574784286298"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-gray-400 hover:bg-orange-500 hover:text-white transition-colors"
                aria-label={locale === "en" ? "Manikam Web Solutions on Facebook" : "Manikam Web Solutions na Facebooku"}
              >
                <Facebook size={18} />
              </a>
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-gray-400 hover:bg-orange-500 hover:text-white transition-colors"
                aria-label={locale === "en" ? "Manikam Web Solutions on Instagram" : "Manikam Web Solutions na Instagramu"}
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col-reverse md:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Manikam. {footerRights}
          </p>
          <Link href={privacyHref(locale)} className="hover:text-orange-400 transition-colors">
            {locale === "en" ? "Privacy Policy" : "Politika privatnosti"}
          </Link>
        </div>
      </div>
    </motion.footer>
  );
}
