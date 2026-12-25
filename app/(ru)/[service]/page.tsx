import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { siteMetadata } from "@/components/site-document";
import { ru } from "@/lib/content";
import { serviceBySlug, slugs } from "@/lib/routes";

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(slugs).map((service) => ({ service }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return siteMetadata(ru, serviceBySlug((await params).service));
}

export default async function Page({ params }: Props) {
  return <ServicePage t={ru} id={serviceBySlug((await params).service)} />;
}
