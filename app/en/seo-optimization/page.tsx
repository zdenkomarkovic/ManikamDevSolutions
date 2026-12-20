import { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import SEOPageClient from "@/app/(sr)/seo-optimizacija/SEOPageClient";

export async function generateMetadata(): Promise<Metadata> {
  const messages = await import(`@/lang/seoOptimization/en.json`);
  const title = messages.seoOptimization.page.title;
  const description = messages.seoOptimization.page.description;
  const ogImage = `https://www.manikamwebsolutions.com/api/og?title=${encodeURIComponent(title)}`;
  return {
    title,
    description,
    alternates: {
      canonical: "https://www.manikamwebsolutions.com/en/seo-optimization",
      languages: {
        sr: "https://www.manikamwebsolutions.com/seo-optimizacija",
        en: "https://www.manikamwebsolutions.com/en/seo-optimization",
      },
    },
    openGraph: {
      url: "https://www.manikamwebsolutions.com/en/seo-optimization",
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
  name: "SEO Optimization",
  provider: {
    "@type": "Organization",
    name: "Manikam Web Solutions",
    url: "https://www.manikamwebsolutions.com",
  },
  url: "https://www.manikamwebsolutions.com/en/seo-optimization",
  areaServed: ["RS", "US"],
};

export default async function SEOOptimizationPage() {
  const mainMsgs = await import(`@/lang/en.json`);
  const seoOptMsgs = await import(`@/lang/seoOptimization/en.json`);
  const messages = { ...mainMsgs.default, ...seoOptMsgs.default };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd locale="en" name={jsonLd.name} url={jsonLd.url} />
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <SEOPageClient locale={"en"} messages={messages as any} />
    </>
  );
}
