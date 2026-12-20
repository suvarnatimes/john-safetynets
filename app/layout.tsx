import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/ui/floating-buttons";
import type { Metadata } from "next";
import { ga4MeasurementId, SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Safety Nets & Invisible Grills in Coimbatore | John Enterprises",
    template: "%s | John Enterprises",
  },
  description: "Balcony safety nets & 316 invisible grills in Coimbatore (Kovai). HDPE nets ₹18–₹28/sq.ft, grills ₹110–₹160/sq.ft. Free site visit: +91 72000 92393.",
  keywords: [
    "balcony safety nets Coimbatore",
    "invisible grills Coimbatore",
    "pigeon safety nets Coimbatore",
    "coconut tree safety nets Coimbatore",
    "bird spikes Coimbatore",
    "child safety net Coimbatore",
    "316 stainless steel invisible grill",
    "balcony safety net price Coimbatore",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: '/logo.ico',
    apple: '/logo.png',
  },
  openGraph: {
    title: "Safety Nets & Invisible Grills in Coimbatore | John Enterprises",
    description: "Balcony safety nets & 316 invisible grills in Coimbatore (Kovai). HDPE nets ₹18–₹28/sq.ft, grills ₹110–₹160/sq.ft. Free site visit: +91 72000 92393.",
    url: SITE_URL,
    siteName: 'John Enterprises',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg`,
        width: 1200,
        height: 630,
        alt: 'John Enterprises 316 Invisible Grills & Balcony Safety Nets in Coimbatore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Safety Nets & Invisible Grills in Coimbatore | John Enterprises",
    description: "Balcony safety nets & 316 invisible grills in Coimbatore (Kovai). HDPE nets ₹18–₹28/sq.ft, grills ₹110–₹160/sq.ft. Free site visit: +91 72000 92393.",
    images: [`${SITE_URL}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg`],
  },
  verification: {
    google: "p5yGXwViT7sjb0FrwubUroEyZHrtTSh-VDhA4qsn7Mw",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rootSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        "name": "John Enterprises",
        "alternateName": ["John Balcony Safety Nets", "John Invisible Grills"],
        "url": SITE_URL,
        "logo": `${SITE_URL}/logo.png`,
        "image": `${SITE_URL}/Invisible%20Grill%20Balcony%20Safety%20Nets.jpg`,
        "telephone": "+91-72000-92393",
        "email": "johnsafetynets7@gmail.com",
        "priceRange": "₹₹",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Coimbatore Main Hub",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641002",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 11.0168,
          "longitude": 76.9558
        },
        "areaServed": [
          { "@type": "City", "name": "Coimbatore" },
          { "@type": "City", "name": "Chennai" },
          { "@type": "City", "name": "Pondicherry" },
          { "@type": "City", "name": "Trichy" }
        ],
        "sameAs": [
          "https://instagram.com/johnenterprises_safetynets",
          "https://facebook.com/johnenterprisessafetynets",
          "https://twitter.com/johnsafetynets"
        ],
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "08:00",
          "closes": "20:00"
        }
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": "John Enterprises",
        "publisher": { "@id": `${SITE_URL}/#organization` },
        "inLanguage": "en-IN"
      }
    ]
  };

  return (
    <html lang="en-IN" className="scroll-smooth">
      <head>
        {ga4MeasurementId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`} />
            <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4MeasurementId}');` }} />
          </>
        )}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Outfit:wght@100..900&family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col antialiased font-inter overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootSchema) }}
        />
        <Navbar />
        <main className="flex-1 flex flex-col pt-0">
          {children}
        </main>
        <FloatingButtons />
        <Footer />
      </body>
    </html>
  );
}
