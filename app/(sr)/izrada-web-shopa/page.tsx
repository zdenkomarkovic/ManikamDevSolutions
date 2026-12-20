import React from "react";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import IzradaWebShopaClient from "./IzradaWebShopaClient";

export async function generateMetadata(): Promise<Metadata> {
  const messages = await import(`@/lang/webshopDevelopment/sr.json`);
  const title = messages.webshopDevelopment.page.title;
  const description = messages.webshopDevelopment.page.description;
  const ogImage = `https://www.manikamwebsolutions.com/api/og?title=${encodeURIComponent(title)}`;
  return {
    title,
    description,
    alternates: {
      canonical: "https://www.manikamwebsolutions.com/izrada-web-shopa",
      languages: {
        sr: "https://www.manikamwebsolutions.com/izrada-web-shopa",
        en: "https://www.manikamwebsolutions.com/en/webshop-development",
      },
    },
    openGraph: {
      url: "https://www.manikamwebsolutions.com/izrada-web-shopa",
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Izrada Web Shopa",
  provider: {
    "@type": "Organization",
    name: "Manikam Web Solutions",
    url: "https://www.manikamwebsolutions.com",
  },
  url: "https://www.manikamwebsolutions.com/izrada-web-shopa",
  areaServed: ["RS", "US"],
};

export default async function Page() {
  const mainMsgs = await import(`@/lang/sr.json`);
  const webshopDevMsgs = await import(`@/lang/webshopDevelopment/sr.json`);
  const messages = { ...mainMsgs.default, ...webshopDevMsgs.default };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd locale="sr" name={jsonLd.name} url={jsonLd.url} />
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <IzradaWebShopaClient locale={"sr"} messages={messages as any} />
    </>
  );
}
