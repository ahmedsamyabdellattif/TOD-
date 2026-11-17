import {notFound} from "next/navigation";
import {HomeTeamLinkPreview} from "@/components/home-team-link-preview";
export const metadata={title:"TOD | Team shortcut preview",robots:{index:false,follow:false}};
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(locale!=="en"&&locale!=="ar")notFound();return <main id="main"><HomeTeamLinkPreview locale={locale}/></main>;}
