import { SmartImage } from "@/components/smart-image";
import Link from "next/link";
import team from "@/content/team.json";
import {t,pathFor,type Locale} from "@/lib/content";
import styles from "./home-team-preview.module.css";
export function HomeTeamSection({locale}:{locale:Locale}) {
 return <section className={styles.section} id="home-team"><div className="container">
 <h2 className={styles.heading}>{locale==='ar'?'فريقنا':'Our Team'}</h2>
 <div className={styles.grid}>{team.map(person=><Link className={styles.person} data-person={person.slug} href={pathFor(locale,'associates/'+person.slug)} key={person.slug}>
 <div className={styles.portrait}><SmartImage src={person.photo} alt={t(person.name,locale)} width="480" height="480" sizes="(max-width: 900px) 100vw, 50vw"/></div>
 <h3>{t(person.name,locale)}</h3><p>{t(person.role,locale)}</p>
 </Link>)}</div></div></section>;
}
