import type { Metadata } from "next";
import { Fraunces, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GitBake — Commit to Something Delicious",
  description:
    "GitBake is a premium developer-themed bakery. Fresh commits, merge croissants, bug-fix brownies, and more — baked for developers who commit to something delicious.",
  keywords: [
    "GitBake",
    "developer bakery",
    "premium bakery",
    "developer treats",
    "commit cookies",
  ],
  openGraph: {
    title: "GitBake — Commit to Something Delicious",
    description:
      "The bakery built for developers. Premium treats crafted with clean code precision.",
    type: "website",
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
      className={`${fraunces.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
