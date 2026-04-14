import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Visunyx — Création de branding premium et professionnel en 72h",
  description:
    "Création de logo haut de gamme à partir de 199€, uniquement pour les indépendants et TPE. Réservez votre branding dès maintenant.",
  openGraph: {
    title: "Visunyx — Branding premium en 72h",
    description:
      "Création de logo haut de gamme à partir de 199€, uniquement pour les indépendants et TPE.",
    url: "https://visunyx.com",
    siteName: "Visunyx",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
