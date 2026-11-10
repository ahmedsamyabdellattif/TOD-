import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApproachPreview } from "@/components/approach-preview";
export const metadata: Metadata = { title: "TOD | Approach preview", robots: { index: false, follow: false } };
export default async function Page({params}:{params:Promise<{locale:string}>}) {
 const {locale}=await params;
 if(locale!=="en"&&locale!=="ar")notFound();
 return <main id="main"><ApproachPreview locale={locale} centeredHeadings/></main>;
}
