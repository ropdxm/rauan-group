import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { siteMetadata } from "@/components/site-document";
import { kz } from "@/lib/content";
import { serviceBySlug, slugs } from "@/lib/routes";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(slugs).map((service) => ({ service }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return siteMetadata(kz, serviceBySlug((await params).service));
}

export default async function Page({ params }: Props) {
  return <ServicePage t={kz} id={serviceBySlug((await params).service)} />;
}
