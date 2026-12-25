import type { Viewport } from "next";
import { SiteDocument, siteMetadata } from "@/components/site-document";
import { kz } from "@/lib/content";

export const metadata = siteMetadata(kz);
export const viewport: Viewport = { themeColor: "#0b1029" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang={kz.lang}>{children}</SiteDocument>;
}
