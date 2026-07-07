import type { Metadata } from "next";
import { Bebas_Neue, Barlow, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://firstclassturkishbarber.co.uk";
const title = "First Class Turkish Barber — Cosham, Portsmouth";
const description =
  "Precision fades, hot-towel shaves and beard sculpting on Cosham High Street. Rated 5.0 by 1,000+ regulars. Book your chair online.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — First Class Turkish Barber",
  },
  description,
  keywords: [
    "barber Cosham",
    "Turkish barber Portsmouth",
    "skin fade Portsmouth",
    "hot towel shave",
    "beard trim Cosham",
    "men's haircut Portsmouth",
  ],
  authors: [{ name: "First Class Turkish Barber" }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "First Class Turkish Barber",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "First Class Turkish Barber",
  image: `${siteUrl}/images/hero.png`,
  url: siteUrl,
  telephone: "+442392376731",
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    streetAddress: "61 High Street",
    addressLocality: "Cosham, Portsmouth",
    postalCode: "PO6 3AX",
    addressCountry: "GB",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 50.847,
    longitude: -1.066,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "16:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "1000",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${barlow.variable} ${cormorant.variable}`}
    >
      <body className="bg-ink text-cream font-barlow antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
