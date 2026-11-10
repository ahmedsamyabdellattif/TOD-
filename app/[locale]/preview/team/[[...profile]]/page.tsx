import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TeamPreview } from "@/components/team-preview/team-preview";
import people from "@/content/team.json";

export const metadata: Metadata = {
  title: "TOD | Team design preview",
  robots: { index: false, follow: false },
};

export default async function Page({ params, searchParams }: {
  params: Promise<{ locale: string; profile?: string[] }>;
  searchParams: Promise<{ layout?: string }>;
}) {
  const { locale, profile = [] } = await params;
  if (locale !== "ar" && locale !== "en") notFound();
  if (profile.length > 1) notFound();
  const person = profile.length ? people.find(p => p.slug === profile[0]) : undefined;
  if (profile.length && !person) notFound();
  const { layout } = await searchParams;
  return <TeamPreview locale={locale} person={person} profileDesign={layout === "1" ? "beside" : layout === "3" ? "overlap" : undefined} />;
}
