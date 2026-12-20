"use client";

import { useMessages } from "@/lib/MessagesContext";

export default function GoogleAdsTrust() {
  const intl = useMessages();

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-10 backdrop-blur">
      <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10 text-center md:text-left">
        <a
          href="https://www.google.com/partners/agency?id=4348297071"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Google Partner"
          className="shrink-0 rounded-2xl bg-white p-3"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://www.gstatic.com/partners/badge/images/2026/PartnerBadgeClickable.svg"
            alt="Google Partner Badge"
            width={160}
            height={160}
          />
        </a>
        <div className="flex-1 space-y-3">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white">
            {intl.formatMessage({ id: "googleAds.trust.title" })}
          </h2>
          <p className="text-gray-200">{intl.formatMessage({ id: "googleAds.trust.subtitle" })}</p>
          <p
            className="text-sm md:text-base text-gray-400 [&_strong]:font-semibold [&_strong]:text-gray-300"
            dangerouslySetInnerHTML={{
              __html: intl.formatMessage({ id: "googleAds.trust.subtitle2" }),
            }}
          />
          <p className="text-sm text-gray-500">{intl.formatMessage({ id: "googleAds.trust.note" })}</p>
        </div>
      </div>
    </div>
  );
}
