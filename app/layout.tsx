import { Metadata } from "next";
import { Inter, Geist_Mono, Silkscreen, Rubik_Spray_Paint } from "next/font/google";
import { SITE } from "./data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const spray = Rubik_Spray_Paint({
  variable: "--font-spray",
  weight: "400",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: SITE.metaTitle,
  description: SITE.metaDescription,
  openGraph: {
    type: "website",
    url: SITE.domain,
    siteName: SITE.name,
    title: SITE.metaTitle,
    description: SITE.metaDescription,
    images: [{ url: "/assets/og-image.jpg", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.metaTitle,
    description: SITE.metaDescription,
    images: ["/assets/og-image.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.domain,
  image: `${SITE.domain}/assets/headshot.jpg`,
  jobTitle: "R&D Team Lead",
  description: SITE.metaDescription,
  email: `mailto:${SITE.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Kiryat Gat", addressCountry: "IL" },
  sameAs: [SITE.github, SITE.linkedin, "https://hackaday.io/LidorShimoni"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${geistMono.variable} ${silkscreen.variable} ${spray.variable} antialiased bg-black text-white`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
