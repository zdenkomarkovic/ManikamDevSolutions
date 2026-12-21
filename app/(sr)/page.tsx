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

export default async function Home() {
  const mainMsgs = await import("@/lang/sr.json");
  const homeMsgs = await import("@/lang/home/sr.json");
  const messages = { ...mainMsgs.default, ...homeMsgs.default };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <HomeClient locale="sr" messages={messages as any} />;
}
