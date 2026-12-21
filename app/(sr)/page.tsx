import HomeClient from "@/components/home/HomeClient";
import { Metadata } from "next";
import { getIntl } from "@/lib/intl";

export async function generateMetadata(): Promise<Metadata> {
  const intl = await getIntl("sr");
  const title = intl.formatMessage({ id: "page.home.head.title" });
  const description = intl.formatMessage({ id: "page.home.head.meta.description" });
  const ogImage = `https://www.manikamwebsolutions.com/api/og?title=${encodeURIComponent(title)}`;
  return {
    title,
    description,
    alternates: {
      canonical: "https://www.manikamwebsolutions.com/",
      languages: {
        sr: "https://www.manikamwebsolutions.com/",
        en: "https://www.manikamwebsolutions.com/en",
      },
    },
    openGraph: {
      url: "https://www.manikamwebsolutions.com/",
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Zdenko Marković",
  jobTitle: "Founder, Web Developer",
  knowsAbout: ["Web development", "Google Ads"],
  image: "https://www.manikamwebsolutions.com/zdenko.jpeg",
  worksFor: { "@type": "Organization", name: "Manikam Web Solutions", url: "https://www.manikamwebsolutions.com" },
};

export default async function Home() {
  const mainMsgs = await import("@/lang/sr.json");
  const homeMsgs = await import("@/lang/home/sr.json");
  const messages = { ...mainMsgs.default, ...homeMsgs.default };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <HomeClient locale="sr" messages={messages as any} />
    </>
  );
}
