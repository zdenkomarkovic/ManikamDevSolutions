import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import BrandWord from "@/components/BrandWord";
import { getIntl } from "@/lib/intl";

import { Metadata } from "next/types";
import type { Locale } from "@/i18n-config";
import GoogleAdsPhoneConversion from "@/components/GoogleAdsPhoneConversion";
import Script from "next/script";
import ContactClickTracker from "@/components/ContactClickTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const rootMetadata: Metadata = {
  title: "Manikam Web Solutions",
  description: "Agencija za izradu softvera i sajtova | Izrada sajtova, web shopova, SEO optimizacija, Google oglašavanje i društvene mreže.",
  icons: {
    icon: [
      { url: "/images/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/images/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  keywords: [
    "sajt",
    "sajtovi",
    "izrada sajta",
    "web dizajn",
    "softver",
    "izrada softvera",
    "seo optimizacija",
    "google oglasavanje",
    "web shop",
    "digitalni marketing",
  ],
  openGraph: {
    type: "website",
    locale: "sr_RS",
    siteName: "Manikam Web Solutions",
    title: "Manikam Web Solutions",
    description: "Agencija za izradu softvera i sajtova | Izrada sajtova, web shopova, SEO optimizacija, Google oglašavanje i društvene mreže.",
    images: [
      {
        url: "https://www.manikamwebsolutions.com/api/og?title=Manikam%20Web%20Solutions",
        width: 1200,
        height: 630,
        alt: "Manikam Web Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manikam Web Solutions",
    description: "Agencija za izradu softvera i sajtova | Izrada sajtova, web shopova, SEO optimizacija, Google oglašavanje i društvene mreže.",
    images: ["https://www.manikamwebsolutions.com/api/og?title=Manikam%20Web%20Solutions"],
  },
  // Ne postavljamo canonical ovde - svaka stranica ima svoj
  // (i18n napomena: ovaj export je samo fallback - svaka /en/* i sr ruta
  // ima svoj generateMetadata koji ga u potpunosti prepisuje na tačan jezik)
};

export const rootViewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootShell({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const intl = await getIntl(locale);
  const message = intl.formatMessage({ id: "footer.message" });
  const rights = intl.formatMessage({ id: "footer.rights" });
  const instagram = intl.formatMessage({ id: "instagram" });
  const googlePartner = intl.formatMessage({ id: "footer.googlePartner" });
  const footerLinksLabel = intl.formatMessage({ id: "footer.links" });
  const footerContactLabel = intl.formatMessage({ id: "footer.contact" });

  return (
    <html lang={locale} dir="ltr">
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://connect.facebook.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.facebook.com" />
        {/* JSON-LD: Organization + WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": ["Organization", "ProfessionalService"],
                  "@id": "https://www.manikamwebsolutions.com/#organization",
                  name: "Manikam Web Solutions",
                  url: "https://www.manikamwebsolutions.com/",
                  logo: "https://www.manikamwebsolutions.com/images/manikamlogo.png",
                  image: "https://www.manikamwebsolutions.com/images/manikamlogo.png",
                  description:
                    locale === "en"
                      ? "Software and website development agency: websites, web shops, SEO, Google Ads and social media management."
                      : "Agencija za izradu softvera i sajtova, web shopova, SEO optimizaciju, Google oglašavanje i upravljanje društvenim mrežama.",
                  email: "manikamwebsolutions@gmail.com",
                  telephone: "+381641967267",
                  address: [
                    {
                      "@type": "PostalAddress",
                      addressLocality: "Niš",
                      addressCountry: "RS",
                    },
                    {
                      "@type": "PostalAddress",
                      addressLocality: "Washington D.C.",
                      addressCountry: "US",
                    },
                  ],
                  areaServed: ["RS", "US"],
                  contactPoint: [
                    {
                      "@type": "ContactPoint",
                      contactType: "customer service",
                      telephone: "+381641967267",
                      email: "manikamwebsolutions@gmail.com",
                      areaServed: "RS",
                      availableLanguage: ["Serbian", "English"],
                    },
                    {
                      "@type": "ContactPoint",
                      contactType: "customer service",
                      telephone: "+12408103730",
                      email: "manikamwebsolutions@gmail.com",
                      areaServed: "US",
                      availableLanguage: ["English", "Serbian"],
                    },
                  ],
                  sameAs: [
                    "https://www.instagram.com/manikam.web.solutions/",
                    "https://www.facebook.com/profile.php?id=61574784286298",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.manikamwebsolutions.com/#website",
                  url: "https://www.manikamwebsolutions.com/",
                  name: "Manikam Web Solutions",
                  inLanguage: locale === "en" ? "en" : "sr",
                  publisher: {
                    "@id": "https://www.manikamwebsolutions.com/#organization",
                  },
                },
              ],
            }),
          }}
        />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-gray-900 bg-gray-50 text-base md:text-xl`}
        suppressHydrationWarning={true}
      >
        {" "}
        <GoogleAdsPhoneConversion />
        <ContactClickTracker />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=AW-17745015417"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17745015417');
            gtag('config', 'G-E5DEDZ9E2H');
          `}
        </Script>
        <Script id="meta-pixel" strategy="lazyOnload">
          {`
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '870815125416740');
    fbq('track', 'PageView');
  `}
        </Script>
          <BrandWord />
          <CursorGlow />
          <Header />
          {children}
          <Footer
            rights={rights}
            message={message}
            instagram={instagram}
            googlePartner={googlePartner}
            linksLabel={footerLinksLabel}
            contactLabel={footerContactLabel}
          />
      </body>
    </html>
  );
}
