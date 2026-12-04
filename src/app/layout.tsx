import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import BackToTopButton from "../components/common/BackToTopButton";
import { ClientLayout } from "../components/layout/ClientLayout";
import Footer from "../components/common/Footer";
import "@styles/globals.css";
import SplashProvider from "@/src/providers/SplashProvider";
import { SITE_DATA } from "@/src/constants/content/site-data.constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: SITE_DATA.seo.defaultTitle,
  description: SITE_DATA.seo.defaultDescription,
  keywords: [...SITE_DATA.seo.keywords],
  icons: [
    { url: "/favicon.ico" },
    { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
  ],
  openGraph: {
    title: SITE_DATA.seo.defaultTitle,
    description: SITE_DATA.seo.defaultDescription,
    type: "website",
    locale: "pt_PT",
    siteName: SITE_DATA.brand.clubName,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-pt">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SplashProvider>
          <ClientLayout>{children}</ClientLayout>
          <BackToTopButton />
          <Footer />
        </SplashProvider>
      </body>
    </html>
  );
}
