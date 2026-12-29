import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import {
  CITY,
  CONTENT,
  EMAIL,
  GITHUB,
  LINKEDIN,
  type Locale,
  NAME,
  PATHS,
  SITE_URL,
} from "@/content";
import { fontVariables } from "@/fonts";

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { color: "#ffffff", media: "(prefers-color-scheme: light)" },
    { color: "#121212", media: "(prefers-color-scheme: dark)" },
  ],
};

export const createMetadata = (locale: Locale): Metadata => {
  const { metaDescription, metaTitle } = CONTENT[locale];

  return {
    alternates: {
      canonical: PATHS[locale],
      languages: { ...PATHS, "x-default": PATHS.fr },
    },
    authors: [{ name: NAME, url: SITE_URL }],
    description: metaDescription,
    icons: {
      apple: "/apple-touch-icon.png",
      icon: [
        { sizes: "32x32", url: "/favicon.ico" },
        { type: "image/svg+xml", url: "/icon.svg" },
      ],
    },
    metadataBase: new URL(SITE_URL),
    openGraph: {
      description: metaDescription,
      images: [
        { alt: NAME, height: 630, url: "/og.png", width: 1200 },
      ],
      locale: locale === "fr" ? "fr_FR" : "en_US",
      siteName: NAME,
      title: metaTitle,
      type: "profile",
      url: PATHS[locale],
    },
    title: metaTitle,
    twitter: { card: "summary_large_image" },
  };
};

const createJsonLd = (locale: Locale) => {
  const { career, job, metaDescription } = CONTENT[locale];
  const [current, ...previous] = career.jobs.map(
    ({ company, link }) => ({
      "@type": "Organization",
      name: company,
      url: link,
    })
  );

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: locale,
    mainEntity: {
      "@id": `${SITE_URL}/#person`,
      "@type": "Person",
      address: { "@type": "PostalAddress", addressLocality: CITY },
      alumniOf: previous,
      description: metaDescription,
      email: EMAIL,
      image: `${SITE_URL}/photo.webp`,
      jobTitle: job,
      name: NAME,
      sameAs: [GITHUB, LINKEDIN],
      url: SITE_URL,
      worksFor: current,
    },
    url: new URL(PATHS[locale], SITE_URL).href,
  };
};

interface DocumentProps {
  children: ReactNode;
  locale: Locale;
}

export const Document = ({ children, locale }: DocumentProps) => (
  <html className={fontVariables} lang={locale}>
    <body>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(createJsonLd(locale)).replaceAll(
            "<",
            "\\u003c"
          ),
        }}
        type="application/ld+json"
      />
      {children}
    </body>
  </html>
);
