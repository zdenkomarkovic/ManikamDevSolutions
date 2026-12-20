import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import SoftwareClient from "@/components/izrada-softvera/SoftwareClient";

export async function generateMetadata(): Promise<Metadata> {
  const messages = await import(`@/lang/software/sr.json`);
  const title = messages.software.page.title;
  const description = messages.software.page.description;
  const ogImage = `https://www.manikamwebsolutions.com/api/og?title=${encodeURIComponent(title)}`;
  return {
    title,
    description,
    alternates: {
      canonical: "https://www.manikamwebsolutions.com/izrada-softvera",
      languages: {
        sr: "https://www.manikamwebsolutions.com/izrada-softvera",
        en: "https://www.manikamwebsolutions.com/en/software-development",
      },
    },
    openGraph: {
      url: "https://www.manikamwebsolutions.com/izrada-softvera",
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
  name: "Izrada Softvera",
  provider: {
    "@type": "Organization",
    name: "Manikam Web Solutions",
    url: "https://www.manikamwebsolutions.com",
  },
  url: "https://www.manikamwebsolutions.com/izrada-softvera",
  areaServed: ["RS", "US"],
};

export default async function IzradaSoftveraPage() {
  const mainMsgs = await import(`@/lang/sr.json`);
  const softwareMsgs = await import(`@/lang/software/sr.json`);
  const messages = { ...mainMsgs.default, ...softwareMsgs.default };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd locale="sr" name={jsonLd.name} url={jsonLd.url} />
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <SoftwareClient locale={"sr"} messages={messages as any} />
    </>
  );
}
