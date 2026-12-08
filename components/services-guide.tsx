"use client";
// Services page, version B: one question → matching services, then all services as image cards (details in a popup).
// The previous version lives in services-explorer.tsx and is untouched.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { streams, t, pathFor, type Locale } from "@/lib/content";
import { Experience } from "./ui";
import { ServiceIcon } from "./service-icon";
import { ArrowIcon } from "./arrow-icon";
import s from "./services-guide.module.css";

type Text = { en: string; ar: string };
const challenges: { title: Text; body: Text; codes: string[]; image?: string }[] = [
  { title: { en: "Complex decisions and competing priorities", ar: "قرارات معقدة وأولويات متنافسة" }, body: { en: "Strengthen collective judgment, alignment and executive dialogue.", ar: "تعزيز حُسن التقدير الجماعي والتوافق والحوار التنفيذي." }, codes: ["oea-03", "oea-07"], image: "/uploads/Services-01-Complex-Decisions-Balance.png" },
  { title: { en: "Transitions in leadership and authority", ar: "انتقالات القيادة والسلطة" }, body: { en: "Navigate succession, new appointments and changing leadership relationships.", ar: "التعامل مع التعاقب والتعيينات الجديدة وتغير العلاقات القيادية." }, codes: ["oea-05", "eld-04"], image: "/uploads/Services-02-Leadership-Transitions-Doorway.png" },
  { title: { en: "Continuous transformation and uncertainty", ar: "التحول المستمر وعدم اليقين" }, body: { en: "Develop leadership capacity and organizational adaptability to sustain progress.", ar: "تطوير القدرات القيادية والقدرة المؤسسية على التكيف لاستدامة التقدم." }, codes: ["oea-06", "lex-02"], image: "/uploads/Services-03-Continuous-Transformation-Lantern.png" },
  { title: { en: "Fragmented teams and difficult dynamics", ar: "فرق متباعدة وديناميكيات صعبة" }, body: { en: "Build trust, constructive challenge and collective accountability.", ar: "بناء الثقة والتحدي البنّاء والمساءلة الجماعية." }, codes: ["eld-06", "oea-07"], image: "/uploads/Services-04-Fragmented-Teams-Connected-Stones.png" },
  { title: { en: "Developing future leaders", ar: "تطوير قادة المستقبل" }, body: { en: "Build leadership pipelines through development, coaching and professional mentoring pathways.", ar: "بناء مسارات لإعداد القيادات من خلال التطوير والكوتشينج ومسارات الإرشاد المهني." }, codes: ["eld-08", "eld-01"], image: "/uploads/Services-05-Future-Leaders-Palm.png" },
];
const short: Record<string, Text> = {
  "oea-01": { en: "Trust, dialogue and better decisions around the board table.", ar: "الثقة والحوار وقرارات أفضل حول طاولة المجلس." },
  "oea-02": { en: "Helping new and existing board members contribute effectively.", ar: "نساعد أعضاء المجلس الجدد والحاليين على الإسهام بفاعلية." },
  "oea-03": { en: "Shared priorities and collective accountability for senior teams.", ar: "أولويات مشتركة ومساءلة جماعية لمجموعات القيادة العليا." },
  "oea-04": { en: "Family, ownership and management, working in step.", ar: "العائلة والملكية والإدارة، بتوافق واستمرارية." },
  "oea-05": { en: "Planning succession and handling leadership transitions well.", ar: "تخطيط التعاقب وإدارة الانتقالات القيادية بنجاح." },
  "oea-06": { en: "Staying effective when change is continuous, not episodic.", ar: "العمل بفاعلية عندما يصبح التغيير مستمرًا لا مرحليًا." },
  "oea-07": { en: "A confidential space for executive groups facing hard choices.", ar: "مساحة سرية للمجموعات التنفيذية أمام الخيارات المؤثرة." },
  "eld-01": { en: "TOD’s flagship, accredited mentor-development journey.", ar: "رحلة TOD الرائدة والمعتمدة لتطوير المرشدين." },
  "eld-02": { en: "Building mentoring programs that last, from design to delivery.", ar: "بناء منظومات إرشاد مستدامة، من التصميم إلى التنفيذ." },
  "eld-03": { en: "Tailored development journeys for senior executives.", ar: "رحلات تطوير مخصصة للقيادات التنفيذية العليا." },
  "eld-04": { en: "Confidential one-to-one coaching for senior leaders.", ar: "كوتشينج فردي وسري للقيادات العليا." },
  "eld-05": { en: "Coaching the leader in relation to role, authority and system.", ar: "كوتشينج يستكشف علاقة القائد بالدور والسلطة والنظام." },
  "eld-06": { en: "Building trust and shared responsibility in leadership teams.", ar: "بناء الثقة والمسؤولية المشتركة في فرق القيادة." },
  "eld-07": { en: "Peer coaching across teams to learn from shared challenges.", ar: "كوتشينج بين الأقران للتعلم من التحديات المشتركة." },
  "eld-08": { en: "Preparing high-potential leaders for bigger responsibilities.", ar: "تهيئة أصحاب الإمكانات العالية لمسؤوليات قيادية أوسع." },
  "eld-09": { en: "Leadership identity, credible authority and influence.", ar: "الهوية القيادية والسلطة الموثوقة والتأثير." },
  "lex-01": { en: "Purposeful retreats for boards and senior leadership groups.", ar: "خلوات هادفة لمجالس الإدارة ومجموعات القيادة العليا." },
  "lex-02": { en: "Spaces to explore live questions and test new responses.", ar: "مساحات لاستكشاف أسئلة حية واختبار استجابات جديدة." },
  "lex-03": { en: "Simulations that strengthen judgment under pressure.", ar: "محاكاة تعزز حُسن التقدير واتخاذ القرار تحت الضغط." },
  "lex-05": { en: "Focused sessions on negotiation, conflict, feedback and more.", ar: "جلسات مركزة في التفاوض والخلاف والتغذية الراجعة وغيرها." },
  "lex-06": { en: "Interventions co-designed around your specific challenge.", ar: "تدخلات نصممها معك حول تحدٍّ محدد." },
};
const OTHER = challenges.length; // "Something else"
const otherImage = "/uploads/Services-06-Something-Else-Notebook.png";
// One quiet brand colour per stream (existing palette tokens).
const accent = ["var(--slate)", "var(--sage)", "var(--clay)"];
const FLAGSHIP = "eld-01";
const all = streams.flatMap((stream, si) => stream.services.map(service => ({ ...service, stream, color: accent[si % accent.length] })));
type Service = (typeof all)[number];


export function ServicesGuide({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const [picked, setPicked] = useState(0); // first challenge open on arrival
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<Service | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogBody = useRef<HTMLDivElement>(null);

  // Keep old links working: #stream-id selects a tab, #service-id opens its details.
  useEffect(() => {
    const sync = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (streams.some(item => item.id === hash)) { setFilter(hash); document.getElementById("all-services")?.scrollIntoView(); }
      const service = all.find(item => item.id === hash);
      if (service) { setFilter(service.stream.id); setOpen(service); }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    dialogBody.current?.scrollTo({ top: 0 });
    d.scrollTo?.({ top: 0 });
  }, [open]);

  const arrow = <ArrowIcon direction={ar ? "up-left" : "up-right"} />;
  const more = ar ? "اقرأ المزيد" : "Read more";
  const card = (item: Service, i: number, featured = false) => <button key={item.id} type="button" className={`${s.card} ${featured ? s.featured : ""}`} style={{ "--accent": item.color, animationDelay: `${i * 50}ms` } as CSSProperties} onClick={() => setOpen(item)}>
    <span className={s.body}>
      <span className={s.meta}><span className={s.icon}><ServiceIcon id={item.id} /></span>{featured ? <span className={s.flag}>{ar ? "برنامج TOD الرائد" : "TOD flagship program"}</span> : <span>{t(item.stream.name, locale)}</span>}</span>
      <h3>{t(item.title, locale)}</h3>
      <p>{t(short[item.id] ?? item.title, locale)}</p>
      <span className={s.more}>{more}{arrow}</span>
    </span>
  </button>;
  const visible = all.filter(item => filter === "all" || item.stream.id === filter);
  const related = open ? all.filter(item => item.stream.id === open.stream.id && item.id !== open.id).slice(0, 3) : [];

  return <main id="main" className={s.root}>
    <section className={s.hero} id="who-we-partner-with" data-picked={picked >= 0}><div className="container">
      <span className="eyebrow">{ar ? "الخدمات" : "Our services"}</span>
      <h1>{ar ? "بماذا يمكننا مساعدتك؟" : "What do you need help with?"}</h1>
      <p className={s.lead}>{ar ? "اختر ما يشبه وضعك" : "Choose what sounds like your situation"}<ArrowIcon direction="down" /></p>
      <div className={s.choices} role="group" aria-label={ar ? "اختر التحدي" : "Choose a challenge"}>
        {challenges.map((c, i) => <button key={c.title.en} type="button" className={s.choice} style={{ "--i": i } as CSSProperties} aria-pressed={picked === i} onClick={() => setPicked(picked === i ? -1 : i)}>{t(c.title, locale)}<span className={s.choiceArrow}><ArrowIcon direction={ar ? "left" : "right"} /></span></button>)}
        <button type="button" className={`${s.choice} ${s.ghost}`} style={{ "--i": OTHER } as CSSProperties} aria-pressed={picked === OTHER} onClick={() => setPicked(picked === OTHER ? -1 : OTHER)}>{ar ? "شيء آخر" : "Something else"}<span className={s.choiceArrow}><ArrowIcon direction={ar ? "left" : "right"} /></span></button>
      </div>
    </div></section>

    <div className={`container ${s.answer}`} data-open={picked >= 0} aria-live="polite"><div>
      {picked >= 0 && <div className={s.panel} key={picked}>
        {(picked === OTHER || challenges[picked].image) && <span className={s.panelMedia}><Image src={picked === OTHER ? otherImage : challenges[picked].image!} alt="" fill sizes="(max-width: 1300px) 100vw, 1240px" /></span>}
        <div className={s.panelText}>
          <span className="eyebrow">{ar ? "من أين تبدأ" : "Where to start"}</span>
          {picked === OTHER ? <>
            <h2>{ar ? "لم تجد ما يصف وضعك؟" : "Not seeing your situation?"}</h2>
            <p className={s.panelLead}>{ar ? "كل سياق مختلف. تصفّح جميع خدماتنا، أو أخبرنا بما تواجهه وسنساعدك في تحديد البداية المناسبة." : "Every context is different. Browse all our services, or tell us what you’re facing and we’ll help you find the right starting point."}</p>
            <div className={s.panelActions}>
              <button type="button" className={s.button} onClick={() => document.getElementById("all-services")?.scrollIntoView()}>{ar ? "تصفّح جميع الخدمات" : "Browse all services"}<ArrowIcon direction="down" /></button>
              <Link className={s.quiet} href={pathFor(locale, "contact")}>{ar ? "تواصل معنا" : "Talk to us"}{arrow}</Link>
            </div>
          </> : <>
            <h2>{t(challenges[picked].title, locale)}</h2>
            <p className={s.panelLead}>{t(challenges[picked].body, locale)}</p>
            <div className={s.matches}>{challenges[picked].codes.map((code, i) => card(all.find(item => item.id === code)!, i))}</div>
          </>}
        </div>
      </div>}
    </div></div>

    <section className={s.all} id="all-services"><div className="container">
      <span className="eyebrow">{ar ? "استكشف" : "Explore"}</span>
      <h2>{ar ? "جميع الخدمات" : "All services"}</h2>
      <div className={s.tabs} role="group" aria-label={ar ? "تصفية حسب المسار" : "Filter by stream"}>
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>{ar ? "الكل" : "All"}<span>{all.length}</span></button>
        {streams.map((item, si) => <button key={item.id} type="button" aria-pressed={filter === item.id} style={{ "--accent": accent[si % accent.length] } as CSSProperties} onClick={() => setFilter(item.id)}><i className={s.dot} aria-hidden="true" />{t(item.name, locale)}<span>{item.services.length}</span></button>)}
      </div>
      <div className={s.grid} key={filter}>{visible.map((item, i) => card(item, i, item.id === FLAGSHIP))}</div>
    </div></section>

    {/* Same "Selected Experience" block as the home page */}
    <div className="option-two-home"><section className="section experience-section"><div className="container"><Experience locale={locale} home /></div></section></div>

    <section className={s.cta}><div className="container">
      <h2>{ar ? "ما زلت غير متأكد؟" : "Still not sure?"}</h2>
      <p>{ar ? "أخبرنا بما تواجهه، وسنساعدك في إيجاد نقطة البداية المناسبة." : "Tell us what you’re facing. We’ll help you find the right starting point."}</p>
      <Link className={s.button} href={pathFor(locale, "contact")}>{ar ? "تواصل معنا" : "Talk to us"}{arrow}</Link>
    </div></section>

    <dialog ref={dialog} className={s.dialog} aria-labelledby="service-dialog-title" onClose={() => setOpen(null)} onClick={e => { if (e.target === e.currentTarget) setOpen(null); }}>
      {open && <div className={s.dialogBody} ref={dialogBody} key={open.id} style={{ "--accent": open.color } as CSSProperties}>
        <button type="button" className={s.close} aria-label={ar ? "إغلاق" : "Close"} onClick={() => setOpen(null)}>×</button>
        <div className={s.dialogText}>
          <span className={s.meta}><span className={s.icon}><ServiceIcon id={open.id} /></span>{open.id === FLAGSHIP ? <span className={s.flag}>{ar ? "برنامج TOD الرائد" : "TOD flagship program"}</span> : <span>{t(open.stream.name, locale)}</span>}</span>
          <h3 id="service-dialog-title">{t(open.title, locale)}</h3>
          <p>{t(open.description, locale)}</p>
          <Link className={s.button} href={pathFor(locale, "contact")}>{open.id === FLAGSHIP ? (ar ? "اطلب معلومات البرنامج" : "Request program information") : (ar ? "ناقش احتياجك معنا" : "Discuss your needs")}{arrow}</Link>
          {related.length > 0 && <div className={s.related}>
            <span className={s.relatedTitle}>{ar ? "خدمات أخرى في هذا المسار" : "Other services in this stream"}</span>
            {related.map(item => <button key={item.id} type="button" className={s.relatedItem} onClick={() => setOpen(item)}>
              <span className={s.icon}><ServiceIcon id={item.id} /></span>
              <span><strong>{t(item.title, locale)}</strong><small>{t(short[item.id] ?? item.title, locale)}</small></span>
            </button>)}
          </div>}
        </div>
      </div>}
    </dialog>
  </main>;
}
