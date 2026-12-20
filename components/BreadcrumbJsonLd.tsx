const SITE = "https://www.manikamwebsolutions.com";

export default function BreadcrumbJsonLd({
  locale,
  name,
  url,
}: {
  locale: "sr" | "en";
  name: string;
  url: string;
}) {
  const home = locale === "en" ? `${SITE}/en` : `${SITE}/`;
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: locale === "en" ? "Home" : "Početna",
        item: home,
      },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
