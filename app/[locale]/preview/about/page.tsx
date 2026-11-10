import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutTypographyPreview } from "@/components/about-typography-preview";
export const metadata: Metadata = { title: "TOD | About layout preview", robots: { index: false, follow: false } };
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "ar" && locale !== "en") notFound();
  return <main id="main"><AboutTypographyPreview locale={locale} /></main>;
}
