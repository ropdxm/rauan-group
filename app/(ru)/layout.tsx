import type { Viewport } from "next";
import { SiteDocument, siteMetadata } from "@/components/site-document";
import { ru } from "@/lib/content";

export const metadata = siteMetadata(ru);
export const viewport: Viewport = { themeColor: "#0b1029" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang={ru.lang}>{children}</SiteDocument>;
}
