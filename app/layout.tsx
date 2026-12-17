import type { Metadata } from "next";
import { Fraunces, Manrope, Space_Mono } from "next/font/google";
import { ThemeProvider } from "../components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Fraunces pour les titres, Manrope pour le texte, Space Mono pour les libellés.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const title = "Christopher Crépin — Développeur Full-Stack Freelance";
const description =
  "Développeur full-stack freelance (React, Next.js, Node.js, PHP, Python) disponible pour vos missions. Du front à l'infrastructure auto-hébergée (Docker, Coolify, Traefik), à travers mon projet phare Staylow.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Christopher Crépin",
  },
  description,
  keywords: [
    "développeur full-stack freelance",
    "freelance développeur web",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "DevOps",
    "Staylow",
  ],
  authors: [{ name: "Christopher Crépin" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Christopher Crépin",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${manrope.variable} ${spaceMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {children}
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
