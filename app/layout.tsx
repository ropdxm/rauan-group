import type { Metadata, Viewport } from "next";
import { Commissioner, Montserrat } from "next/font/google";
import { company } from "@/lib/company";
import "./globals.css";

const commissioner = Commissioner({
  variable: "--font-commissioner",
  axes: ["FLAR"],
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

// The face closest to the lettering on the company banner.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  style: ["normal", "italic"],
  subsets: ["latin", "cyrillic"],
});

const title = `${company.name}: битум, грузоперевозки, опт`;
const description =
  "Группа компаний из Туркестанской области. Продажа битума, грузоперевозки, обработка грузов и оптовая торговля.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "ru_KZ", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0b1029" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" data-scroll-behavior="smooth" className={`${commissioner.variable} ${montserrat.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
