import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Robostral",
  description: "Initialisation du site Robostral.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
