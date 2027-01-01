import type { Metadata, Viewport } from "next";
import { Figtree, Literata } from "next/font/google";
import "./globals.css";

const sans = Figtree({ variable: "--font-sans", subsets: ["latin"] });
const serif = Literata({ variable: "--font-serif", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "THR: Jadwal Baca Alkitab Harian",
  description: "Teduh Harian Rutin, Seperikop Sehari.",
  appleWebApp: { capable: true, title: "THR", statusBarStyle: "default" },
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-180.png" },
};

export const viewport: Viewport = { themeColor: "#f6efe0" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
