import type { Metadata } from "next";
import "../globals.css";
import { ACCENT } from "../accent";
import { OG_IMAGE, SITE_URL, UI, alternates, type Lang } from "../i18n";

// The <html> shell, homepage metadata and company structured data, per language.
// Each language has its own root layout (app/(bg)/layout.tsx, app/(en)/layout.tsx)
// so that <html lang> is correct. Both use this file.

const TEXT = {
  bg: {
    title: "Автоматизация на бизнес процеси и AI решения за бизнеса | Nimble",
    description:
      "Nimble автоматизира бизнес процеси с изкуствен интелект: AI асистенти и чатбот за сайт, CRM и ERP системи, интеграция на системи и обучение на екипа.",
    catalog: "Услуги",
    city: "София",
    services: [
      "Автоматизация на бизнес процеси",
      "AI асистенти и чатбот за сайт",
      "CRM система",
      "ERP система",
      "Интеграция на системи",
      "Обучение по изкуствен интелект",
      "Оптимизация за AI търсачки (GEO)",
    ],
  },
  en: {
    title: "Business process automation and AI solutions | Nimble",
    description:
      "Nimble automates business processes with artificial intelligence: AI assistants and website chatbots, CRM and ERP systems, system integration and team training. Based in Sofia, Bulgaria.",
    catalog: "Services",
    city: "Sofia",
    services: [
      "Business process automation",
      "AI assistants and website chatbot",
      "CRM system",
      "ERP system",
      "System integration",
      "AI training for teams",
      "AI search optimization (GEO)",
    ],
  },
} satisfies Record<Lang, unknown>;

export function rootMetadata(lang: Lang): Metadata {
  const { title, description } = TEXT[lang];
  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: alternates(lang, "home"),
    openGraph: { title, description, url: SITE_URL + (lang === "bg" ? "/" : "/en/"), siteName: "Nimble", locale: UI[lang].ogLocale, type: "website", images: [OG_IMAGE[lang]] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE[lang].url] },
  };
}

// Structured data: tells search engines who the company is and what it offers.
function organization(lang: Lang) {
  const t = TEXT[lang];
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: "Nimble",
    legalName: "Нимбъл ЕООД",
    url: SITE_URL,
    logo: `${SITE_URL}/brand/nimble-mark.svg`,
    image: SITE_URL + OG_IMAGE[lang].url,
    description: t.description,
    email: "office@getnimble.bg",
    taxID: "208021692",
    address: { "@type": "PostalAddress", addressLocality: t.city, addressCountry: "BG" },
    areaServed: { "@type": "Country", name: UI[lang].country },
    knowsLanguage: ["bg", "en"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.catalog,
      itemListElement: t.services.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };
}

export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} style={{ "--accent": ACCENT } as React.CSSProperties}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400;7..72,500&family=Golos+Text:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization(lang)) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
