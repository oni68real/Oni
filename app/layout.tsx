import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Syne } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Graphixia | مولد شعار وهوية بصرية",
  description:
    "ولّد شعار SVG، ألوان، خطوط، كروت عمل، أغلفة سوشيال، ودليل استخدام — بضغطة واحدة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${arabic.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <div className="shell">
          <SiteHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
