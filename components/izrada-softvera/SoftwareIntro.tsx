"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useCurrentLocale, useMessages } from "@/lib/MessagesContext";

export default function SoftwareIntro() {
  const intl = useMessages();
  const locale = useCurrentLocale();
  const related =
    locale === "en"
      ? [
          { id: "website", href: "/en/website-development" },
          { id: "webshop", href: "/en/webshop-development" },
          { id: "seo", href: "/en/seo-optimization" },
        ]
      : [
          { id: "website", href: "/izrada-sajta" },
          { id: "webshop", href: "/izrada-web-shopa" },
          { id: "seo", href: "/seo-optimizacija" },
        ];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-12 backdrop-blur">
      <div className="grid items-start gap-6 md:grid-cols-5 md:gap-12">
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
            {intl.formatMessage({ id: "software.intro.title" })}
          </h2>
        </div>
        <div className="space-y-5 text-base md:text-lg leading-relaxed text-gray-300 md:col-span-3 [&_strong]:font-semibold [&_strong]:text-white">
          <p dangerouslySetInnerHTML={{ __html: intl.formatMessage({ id: "software.intro.paragraph1" }) }} />
          <p dangerouslySetInnerHTML={{ __html: intl.formatMessage({ id: "software.intro.paragraph2" }) }} />
          <p>{intl.formatMessage({ id: "software.intro.local" })}</p>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span className="text-sm text-gray-400">{intl.formatMessage({ id: "software.intro.related.lead" })}</span>
        {related.map((r) => (
          <Link
            key={r.id}
            href={r.href}
            className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-medium text-gray-200 transition hover:border-orange-400/60 hover:text-white"
          >
            {intl.formatMessage({ id: `software.intro.related.${r.id}` })}
          </Link>
        ))}
      </div>
    </div>
  );
}
