import Link from "next/link";
import {HomeTeamSection} from "./home-team-section";
import {site,t,intro,stages,articles,pathFor,type Locale} from "@/lib/content";
import {ImageGallery,Experience,ArticleCard} from "./ui";
import {ImageSlot,Closing} from "./pages";
import {HomeAudiences} from "./home-audiences";
import {HomeServices} from "./home-services";
import {ArrowIcon} from "./arrow-icon";
import {WayOfWorking} from "./diagrams";
import {LineIcon} from "./pages";

const tx=(l:Locale,en:string,ar:string)=>l==='en'?en:ar;
export function HomeTeamPreview({locale:l}:{locale:Locale}) {return <div className="option-two-home"><ImageGallery locale={l}/><HomeAudiences locale={l}/><section className="about-band"><div className="brand-panel">{site.pageImages.find(x=>x.page==='home-about')?.src?<ImageSlot page="home-about" locale={l}/>:<><img src={site.brandAssets.icon} alt="" width="260" height="260"/><span>HUMAN SYSTEMS</span></>}</div><div className="about-copy"><span className="eyebrow">{tx(l,'ABOUT TOD','عن TOD')}</span><h2>{t(intro.understand,l)}</h2><p>{t(intro.who,l)}</p><Link className="outline-link" href={pathFor(l,'about')}>{tx(l,'About TOD','عن TOD')} <ArrowIcon /></Link></div><div className="principle-stack">{stages.slice(0,3).map((step,i)=><div key={step.name.en}><LineIcon kind={i}/><div><h3>{t(step.name,l)}</h3><p>{t(step.description,l)}</p></div></div>)}<Link className="learn-more" href={pathFor(l,'approach')}>{tx(l,'Our Approach','منهجنا')} <ArrowIcon /></Link></div></section><HomeTeamSection locale={l}/><HomeServices locale={l}/><section className="section experience-section"><div className="container"><Experience locale={l} home/></div></section><section className="section beige"><div className="container"><h2>{tx(l,'How we work','كيف نعمل')}</h2><WayOfWorking locale={l} compact/></div></section><section className="section white"><div className="container"><h2>{tx(l,'The Development Library','مكتبة التطوير')}</h2>{articles.length?<div className="article-grid">{articles.slice(0,3).map(a=><ArticleCard key={a.slug} article={a} locale={l}/>)}</div>:<div className="library-slots">{[1,2,3].map(i=><div key={i}><ImageSlot page={`home-library-${i}`} locale={l}/><span className="eyebrow">0{i}</span><p>{tx(l,'Article awaiting publication','مقالة بانتظار النشر')}</p></div>)}</div>}<Link className="text-link" href={pathFor(l,'library')}>{tx(l,'Visit the Library','تصفح المكتبة')} <ArrowIcon /></Link></div></section><Closing locale={l}/></div>}
