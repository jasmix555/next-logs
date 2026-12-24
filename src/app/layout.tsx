import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { SITE_URL } from "@/config/site";
import { getSiteSettings } from "@/features/blog";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { siteName, description, defaultOgImage } = await getSiteSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: siteName, template: `%s | ${siteName}` },
    description,
    openGraph: { siteName, images: defaultOgImage && [defaultOgImage] },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} h-full antialiased`}
    >
      {/* Browser extensions add attributes to <body> before React loads. This covers only body's own attributes, not its children. */}
      <body
        className="flex min-h-full flex-col font-sans"
        suppressHydrationWarning
      >
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
