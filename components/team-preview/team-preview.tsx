import { SmartImage } from "@/components/smart-image";
import { ArrowIcon } from "@/components/arrow-icon";
import Link from "next/link";
import people from "@/content/team.json";
import { t, pathFor, type Locale } from "@/lib/content";
import { Closing } from "@/components/pages";
import s from "./team-preview.module.css";
import { TeamCardMotion } from "./team-card-motion";
import { ExpertiseIcon } from "./expertise-icon";

type Person = (typeof people)[number];
const copy = (l: Locale, en: string, ar: string) => l === "ar" ? ar : en;
const base = (l: Locale, preview: boolean) => pathFor(l, preview ? "preview/team" : "associates");

function Portrait({ person, locale }: { person: Person; locale: Locale }) {
  return <div className={`${s.portrait} ${person.slug === "aref-al-mubarak" ? s.arefPortrait : person.slug === "mensur-burhan" ? s.mensurPortrait : ""}`}>
    {person.photo ? <SmartImage src={person.photo} alt={t(person.name, locale)} width="600" height="750" sizes="(max-width: 900px) 100vw, 50vw" loading="eager" /> : <>
      <span className={s.monogram} aria-hidden="true">{person.name.en.replace('Dr. ', '').split(' ').map(v => v[0]).slice(0, 2).join('')}</span>
      <span className={s.portraitNote}>{copy(locale, "Portrait to follow", "الصورة الشخصية قريبًا")}</span>
    </>}
  </div>;
}
function Card({ person, locale: l, preview }: { person: Person; locale: Locale; preview: boolean }) {
  return <TeamCardMotion className={s.card}>
    <Link href={`${base(l, preview)}/${person.slug}`} className={s.portraitLink} aria-label={copy(l, `View ${person.name.en}'s profile`, `عرض الملف الشخصي: ${person.name.ar}`)} tabIndex={-1} aria-hidden="true"><Portrait person={person} locale={l} /></Link>
    <div className={s.cardBody}>
      <h3>{t(person.name, l)}</h3>
      <p className={s.role}>{t(person.role, l)}</p>
      <p className={s.cardStatement}>{t(person.statement, l)}</p>
      <div className={s.cardFooter}>{person.location.en && <p className={s.location}><Pin />{t(person.location, l)}</p>}
      <Link className={s.profileLink} href={`${base(l, preview)}/${person.slug}`}>{copy(l, "View profile", "عرض الملف الشخصي")}<span aria-hidden="true"><ProfileIcon /></span></Link></div>
    </div>
  </TeamCardMotion>;
}
function ProfileIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></svg>;
}
function LinkedInIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96C2 21.32 2.69 22 3.55 22h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.89a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.86H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.36-1.53 2.79-1.53 2.98 0 3.58 1.96 3.58 4.51v5.27Z"/></svg>;
}
function Pin() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>; }

export function TeamPreview({ locale: l, person, preview = true, profileDesign }: { locale: Locale; person?: Person; preview?: boolean; profileDesign?: "beside" | "overlap" }) {
  const design = person ? (preview ? profileDesign : "overlap") : undefined;
  const otherLocale = l === "ar" ? "en" : "ar";
  return <main id="main" className={`${s.preview} ${s.refinement} ${design ? s.profileDesign : ""} ${design === "overlap" ? s.overlapDesign : ""}`}>
    {preview && <div className={s.reviewBar}><div className={s.wrap}><span>{copy(l, "Design preview · For review", "معاينة التصميم · للمراجعة")}</span><Link href={`${base(otherLocale, preview)}${person ? `/${person.slug}` : ''}${design ? `?layout=${design === 'beside' ? '1' : '3'}` : ''}`} lang={otherLocale}>{l === 'ar' ? 'English' : 'العربية'} <span aria-hidden="true"><ArrowIcon /></span></Link></div></div>}
    {person ? <>
      {design ? <section className={s.designHero}><div className={s.wrap}>
        <Link className={s.back} href={base(l, preview)}><ArrowIcon direction={l === "ar" ? "right" : "left"}/>{copy(l,"Meet our team","تعرّف على فريقنا")}</Link>
        {preview && <nav className={s.designSwitch} aria-label={copy(l,"Compare profile designs","مقارنة تصميم البروفايل")}>
          <Link aria-current={design === 'beside' ? 'page' : undefined} href={`?layout=1`}>{copy(l,'Option 1 · Beside the name','الاختيار ١ · بجانب الاسم')}</Link>
          <Link aria-current={design === 'overlap' ? 'page' : undefined} href={`?layout=3`}>{copy(l,'Option 3 · Overlapping portrait','الاختيار ٣ · الصورة المتداخلة')}</Link>
        </nav>}
        <div className={s.designHeroGrid}>
          <div className={s.designIdentity}>
            <span className="eyebrow">{copy(l,"Our Team","فريقنا")}</span>
            <h1>{t(person.name,l)}</h1><p className={s.profileRole}>{t(person.role,l)}</p>
            {person.location.en && <p className={s.location}><Pin/>{t(person.location,l)}</p>}
            <div className={s.designActions}>
              <Link href={pathFor(l,'contact')}>{copy(l,'Start a Conversation','ابدأ حوارًا')}<ArrowIcon direction={l === 'ar' ? 'up-left' : 'up-right'}/></Link>
              <a href={person.linkedin || undefined} aria-disabled={!person.linkedin} title={!person.linkedin ? copy(l,"LinkedIn link not yet available","رابط لينكدإن غير متاح بعد") : undefined} target="_blank" rel="noopener noreferrer"><LinkedInIcon/>{copy(l,'Connect on LinkedIn','تواصل عبر لينكدإن')}</a>
            </div>
          </div>
          <div className={s.designPortrait}><Portrait person={person} locale={l}/></div>
        </div>
      </div></section> : <>
      <section className={s.profileHero}><div className={s.wrap}>
        <Link className={s.back} href={base(l, preview)}><span aria-hidden="true"><ArrowIcon direction={l === "ar" ? "right" : "left"} /></span> {copy(l, "Meet our team", "تعرّف على فريقنا")}</Link>
        <span className="eyebrow">{copy(l, "Our Team", "فريقنا")}</span>
        <h1>{t(person.name, l)}</h1><p className={s.profileRole}>{t(person.role, l)}</p>
      </div></section>
      </>}
      <article className={`${s.wrap} ${s.profileGrid}`}>
        {!design && <aside className={s.profileAside}><Portrait person={person} locale={l}/>{person.location.en && <p className={s.location}><Pin/>{t(person.location, l)}</p>}<Link href={pathFor(l, 'contact')} className={s.contact}>{copy(l, "Start a Conversation", "ابدأ حوارًا")}<span aria-hidden="true"><ArrowIcon direction={l === "ar" ? "up-left" : "up-right"} /></span></Link><a className={s.linkedin} href={person.linkedin || undefined} aria-disabled={!person.linkedin} title={!person.linkedin ? copy(l,"LinkedIn link not yet available","رابط لينكدإن غير متاح بعد") : undefined} target="_blank" rel="noopener noreferrer">{copy(l, 'Connect on LinkedIn', 'تواصل عبر لينكدإن')} <span aria-hidden="true"><LinkedInIcon /></span></a></aside>}
        <div className={s.profileContent}>
          <div className={s.profileQuote}><svg className={s.quoteMark} width="200" height="200" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M10 55c0-25 12-39 34-43v13C30 29 25 36 24 47h20v37H10V55Zm48 0c0-25 12-39 34-43v13C78 29 73 36 72 47h20v37H58V55Z"/></svg><p className={s.statement}>{t(person.statement, l)}</p></div>
          <section className={`${s.profileSection} ${s.backgroundSection}`}><h2>{copy(l, "Professional background", "الخبرة المهنية")}</h2><div className={s.profileSectionBody}>{person.bio.map((p,i) => <p key={i}>{t(p,l)}</p>)}</div></section>
          <section className={s.profileSection}><h2>{copy(l, "Areas of expertise", "مجالات الخبرة")}</h2><div className={s.profileSectionBody}><ul className={s.expertise}>{person.expertise.map(v => <li key={v.en}><ExpertiseIcon expertise={v.en}/><span>{t(v,l)}</span></li>)}</ul></div></section>
          {person.coachingApproach && <section className={s.profileSection}><h2>{copy(l,"Coaching Approach","نهج الكوتشينج")}</h2><div className={s.profileSectionBody}><p>{t(person.coachingApproach,l)}</p></div></section>}
          {person.recentAssignments && <section className={s.profileSection}><h2>{copy(l,"Recent Coaching Assignments","مهام كوتشينج حديثة")}</h2><div className={s.profileSectionBody}>{person.recentAssignments.map((item,i)=><p key={i}>{t(item,l)}</p>)}</div></section>}
          <section className={s.profileSection}><h2>{copy(l, "Selected credentials", "مؤهلات واعتمادات مختارة")}</h2><div className={s.profileSectionBody}><ul className={s.credentials}>{person.credentials.map(v => <li key={v.en}><svg width="32" height="40" viewBox="0 0 32 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><circle cx="16" cy="14" r="11"/><circle cx="16" cy="14" r="7"/><path d="m9 23-3 14 10-5 10 5-3-14M12 14l3 3 6-7"/></svg><span>{t(v,l)}</span></li>)}</ul></div></section>
        </div>
      </article>
      <section className={`${s.teamSection} ${s.associates}`} aria-labelledby="other-team-heading"><div className={s.wrap}>
        <div className={`${s.sectionHeading} ${s.unifiedHeading}`}><h2 id="other-team-heading">{copy(l,'Meet the rest of our team','تعرّف على بقية الفريق')}</h2></div>
        <div className={s.cards}>{people.filter(p => p.slug !== person.slug).map(p => <Card key={p.slug} person={p} locale={l} preview={preview}/>)}</div>
      </div></section>
    </> : <>
      <section className={s.hero}><div className={s.heroImage} aria-hidden="true"/><div className={s.wrap}>
        <span className="eyebrow">{copy(l,"TOD / Our people","TOD / فريقنا")}</span>
        <h1>{copy(l,"Our Team", "فريقنا")}</h1>
        <p>{copy(l,"Practitioners who bring leadership, organisational understanding and specialist expertise to each engagement.","ممارسون يجمعون بين الخبرة القيادية والفهم المؤسسي والمعرفة المتخصصة في كل تعاون.")}</p>

      </div></section>
      <section id="team" className={`${s.teamSection} ${s.associates}`} aria-label={copy(l, "Our Team", "فريقنا")}><div className={s.wrap}>
        <div className={`${s.sectionHeading} ${s.unifiedHeading}`}><p>{copy(l,'Practitioners who bring leadership, organisational understanding and specialist expertise to each engagement.','ممارسون يجمعون بين الخبرة القيادية والفهم المؤسسي والمعرفة المتخصصة في كل تعاون.')}</p></div>
        <div className={s.cards}>{people.map(p => <Card key={p.slug} person={p} locale={l} preview={preview}/>)}</div>
      </div></section>
    </>}
    <Closing locale={l}/>
  </main>;
}
