import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F0F0E",
};

const SITE = {
  name: "Conduit",
  url: "https://useconduit.com",
  tagline: "Catalog operations for distributors",
  description:
    "Conduit transforms messy QuickBooks and distributor data into a sell-ready Shopify catalog. Clean descriptions, filterable taxonomy, and a production-grade import file — delivered in 14 days for $3,500 flat.",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Conduit — Turn your catalog into a store that sells",
    template: "%s · Conduit",
  },
  description: SITE.description,
  keywords: [
    "shopify product import service",
    "distributor catalog migration",
    "quickbooks shopify integration",
    "product data cleanup",
    "wholesale ecommerce setup",
    "shopify catalog service",
    "product description writing",
    "distributor shopify",
    "catalog taxonomy",
    "b2b shopify setup",
  ],
  authors: [{ name: "Conduit" }],
  creator: "Conduit",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: "Conduit — Turn your catalog into a store that sells",
    description: SITE.description,
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "Conduit — Catalog operations for distributors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Conduit — Turn your catalog into a store that sells",
    description: SITE.description,
    images: ["/og.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: SITE.url },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Conduit",
  url: SITE.url,
  description: SITE.description,
  logo: `${SITE.url}/favicon.svg`,
  sameAs: [],
};

const jsonLdService = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Catalog migration and Shopify product data service",
  provider: {
    "@type": "Organization",
    name: "Conduit",
    url: SITE.url,
  },
  areaServed: { "@type": "Country", name: "United States" },
  description:
    "Catalog operations for distributors. We take your QuickBooks inventory and distributor catalogs and produce a sell-ready Shopify product import with clean descriptions, structured tags, and filterable taxonomy. Flat fee, 14-day turnaround.",
  offers: {
    "@type": "Offer",
    price: "3500",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
  },
};

const jsonLdFAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does the full build take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fourteen calendar days from the moment your data lands in our inbox. Most clients are importing to staging by day 10.",
      },
    },
    {
      "@type": "Question",
      name: "What data do I need to send?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Three exports: your QuickBooks item list, your existing Shopify product export if you have one, and whatever catalog data your distributor provides. CSV, XLSX, or Google Sheets — we handle the rest.",
      },
    },
    {
      "@type": "Question",
      name: "What if my catalog has thousands of SKUs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The $3,500 flat fee covers catalogs up to 3,000 active SKUs. Larger catalogs are quoted individually but almost always land within a day of the standard rate.",
      },
    },
    {
      "@type": "Question",
      name: "Can you write product descriptions in my voice?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every description is written from scratch against a brand voice we define with you in a 30-minute call before the build starts. No recycled copy, no manufacturer boilerplate.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFAQ) }}
        />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}
