import type { Metadata } from "next";
import { getAdsClientLogos } from "@/lib/adsClientLogos";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import GoogleAdsClient from "@/app/(sr)/google-oglasavanje/GoogleAdsClient";

export async function generateMetadata(): Promise<Metadata> {
  const messages = await import(`@/lang/googleAds/en.json`);
  const title = messages.googleAds.page.title;
  const description = messages.googleAds.page.description;
  const ogImage = `https://www.manikamwebsolutions.com/api/og?title=${encodeURIComponent(title)}`;
  return {
    title,
    description,
    alternates: {
      canonical: "https://www.manikamwebsolutions.com/en/google-ads",
      languages: {
        sr: "https://www.manikamwebsolutions.com/google-oglasavanje",
        en: "https://www.manikamwebsolutions.com/en/google-ads",
      },
    },
    openGraph: {
      url: "https://www.manikamwebsolutions.com/en/google-ads",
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
  name: "Google Ads",
  provider: {
    "@type": "Organization",
    name: "Manikam Web Solutions",
    url: "https://www.manikamwebsolutions.com",
  },
  url: "https://www.manikamwebsolutions.com/en/google-ads",
  areaServed: ["RS", "US"],
};

export default async function GoogleAdsPage() {
  const mainMsgs = await import(`@/lang/en.json`);
  const googleAdsMsgs = await import(`@/lang/googleAds/en.json`);
  const messages = { ...mainMsgs.default, ...googleAdsMsgs.default };
  const adsLogos = await getAdsClientLogos();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd locale="en" name={jsonLd.name} url={jsonLd.url} />
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <GoogleAdsClient locale={"en"} messages={messages as any} adsLogos={adsLogos} />
    </>
  );
}
