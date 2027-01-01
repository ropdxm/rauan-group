import type { Metadata } from "next";
import { ContactsPage } from "@/components/contacts-page";
import { ServicePage } from "@/components/service-page";
import { siteMetadata } from "@/components/site-document";
import { ru } from "@/lib/content";
import { pageBySlug, slugs } from "@/lib/routes";

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(slugs).map((page) => ({ page }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return siteMetadata(ru, pageBySlug((await params).page));
}

export default async function Page({ params }: Props) {
  const id = pageBySlug((await params).page);
  return id === "contacts" ? <ContactsPage t={ru} /> : <ServicePage t={ru} id={id} />;
}
