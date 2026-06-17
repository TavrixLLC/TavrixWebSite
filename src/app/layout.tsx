import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { company } from "@/config/company";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(company.baseUrl),
  title: {
    default: "Tavrix LLC | Technology Company",
    template: "%s | Tavrix LLC",
  },
  description:
    "Tavrix LLC builds software, digital platforms, mapping systems, infrastructure, and technology consulting solutions.",
  openGraph: {
    type: "website",
    url: company.baseUrl,
    siteName: company.name,
    images: ["/images/technology-platform.png"],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: company.baseUrl },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
