import {notFound} from "next/navigation";
import {HomeTeamPreview} from "@/components/home-team-preview";
export const metadata={title:"TOD | Home team preview",robots:{index:false,follow:false}};
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(locale!=="en"&&locale!=="ar")notFound();return <main id="main"><HomeTeamPreview locale={locale}/></main>;}
