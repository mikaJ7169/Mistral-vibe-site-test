import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Robostral — Trois robots. Une seule intelligence.",
    template: "%s — Robostral",
  },
  description:
    "Découvrez Robostral, concept fictif d’une flotte coordonnée de robots H1, R1 et Air pour transformer une consigne simple en mission physique supervisée.",
  keywords: ["Robostral", "robotique", "flotte de robots", "Mistral", "navigation RGB", "concept industriel"],
  applicationName: "Robostral",
  authors: [{ name: "Concept Robostral" }],
  creator: "Concept Robostral",
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Robostral — Trois robots. Une seule intelligence.",
    description: "Un concept de flotte coordonnée pour vos opérations physiques. Simulation et configurateur fictifs.",
    url: siteUrl,
    siteName: "Robostral",
    locale: "fr_FR",
    type: "website",
    images: [{ url: `${siteUrl}opengraph-image.png`, width: 1200, height: 630, alt: "Robostral — Trois robots. Une seule intelligence." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Robostral — Trois robots. Une seule intelligence.",
    description: "Découvrez le concept fictif d’une flotte de robots coordonnée.",
    images: [`${siteUrl}opengraph-image.png`],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111210",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <a href="#contenu" className="skip-link">Aller au contenu principal</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
