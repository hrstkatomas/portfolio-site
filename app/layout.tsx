import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Tomas Hrstka | Developer Portfolio",
    template: "%s | Tomas Hrstka"
  },
  description: "Full-stack developer portfolio featuring interactive 3D experiences, technical blog, and professional experience. Specializing in React, TypeScript, and modern web development.",
  keywords: ["developer", "portfolio", "React", "TypeScript", "Three.js", "full-stack", "web development", "software engineer"],
  authors: [{ name: "Tomas Hrstka" }],
  creator: "Tomas Hrstka",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://tomashrstka.dev",
    title: "Tomas Hrstka | Developer Portfolio",
    description: "Full-stack developer portfolio featuring interactive 3D experiences, technical blog, and professional experience.",
    siteName: "Tomas Hrstka Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tomas Hrstka | Developer Portfolio",
    description: "Full-stack developer portfolio featuring interactive 3D experiences, technical blog, and professional experience.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL("https://tomashrstka.dev"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Navigation />
        <div className="pt-16">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
