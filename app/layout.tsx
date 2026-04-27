import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteTitle =
  "Hannah & Morgan — Whisk & Fry | Matcha & Fried Chicken in Pasig";
const siteDescription =
  "A curated food concept in San Miguel, Pasig serving signature matcha drinks, crispy fries, and fried chicken favorites. Open Mon–Sat, 9 AM–9 PM.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  metadataBase: new URL("https://hannahandmorgan.vercel.app"),
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
    url: "/",
    type: "website",
    siteName: "Hannah & Morgan — Whisk & Fry",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Hannah & Morgan — Whisk & Fry",
  description: siteDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pasig",
    addressRegion: "Metro Manila",
    addressCountry: "PH",
  },
  openingHours: "Mo-Sa 09:00-21:00",
  url: "https://hannahandmorgan.vercel.app",
  servesCuisine: ["Matcha Drinks", "Fried Chicken", "Comfort Food"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-logo-pattern">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
