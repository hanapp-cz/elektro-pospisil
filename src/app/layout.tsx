import "./globals.css";

import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";

import { COMPANY, SITE_URL } from "@/config/config";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Elektrikář Brno a Vyškov – elektroinstalace, revize, alarmy",
    template: `%s | ${COMPANY}`,
  },
  description:
    "Elektroinstalace, revize, zabezpečovací a kamerové systémy v Brně, Vyškově a okolí. Dva elektrikáři s více než dvacetiletou praxí.",
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    siteName: COMPANY,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body className={`${workSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
