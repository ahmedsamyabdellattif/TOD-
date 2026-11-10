import { PurposeMap } from "./purpose-map";
import { PageHead, ImageSlot, Closing } from "./pages";
import { Constellation, PracticeCycle } from "./diagrams";
import { about, t, type Locale } from "@/lib/content";
import styles from "./about-typography-preview.module.css";
const tx = (l: Locale, en: string, ar: string) => l === "en" ? en : ar;

function CopySection({
  section,
  locale,
}: {
  section: (typeof about)[number];
  locale: Locale;
}) {
  return (
    <section className="section">
      <div className="container two-col image-copy-row">
        <div className="copy-visual"><ImageSlot page={`about-detail-${about.indexOf(section)}`} locale={locale}/></div>
        <div className="prose"><h2>{t(section.title, locale)}</h2>
          {section.paragraphs.map((p, i) => (
            <p key={i}>{t(p, locale)}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
export function AboutTypographyPreview({ locale: l }: { locale: Locale }) {
  return (
    <div className={styles.preview}>
      <PageHead
        locale={l}
        title={tx(l, "Who we are", "من نحن")}
        eyebrow={tx(l, "ABOUT TOD", "عن TOD")}
        description={t(about[0].paragraphs[0], l)}
      />
      <div className="purpose-preview-crop"><PurposeMap locale={l} /></div>
      <section className={`section ${styles.introduction}`}>
        <div className="container two-col image-copy-row">
          <ImageSlot page="about" locale={l} />
          <div className="prose">
            {about[0].paragraphs.slice(1).map((p, i) => (
              <p key={i}>{t(p, l)}</p>
            ))}
          </div>
        </div>
      </section>
      <CopySection section={about[1]} locale={l} />
      <section className={`section beige ${styles.purpose}`} aria-labelledby="purpose-heading">
        <div className="container">
          <h2 id="purpose-heading">{tx(l, "Our Purpose", "غايتنا")}</h2>
          <p className={styles.statement}>{t(about[2].paragraphs[0], l)}</p>
          <p className={styles.explanation}>{t(about[2].paragraphs[1], l)}</p>
        </div>
      </section>
      <section className="section"><div className="container"><PracticeCycle locale={l} /></div></section>
      <section className="section values-section">
        <div className="container">
          <div className="center-heading">
            <span className="eyebrow">CIRCLES / TOD VALUES</span>
            <h2>{tx(l, "Our Values", "قيمنا")}</h2>
            <p>
              {tx(
                l,
                "CIRCLES is a set of seven values that shape how TOD thinks, works and creates impact. A circle represents connection, wholeness, continuity and interdependence, all central to a Human Systems perspective.",
                "CIRCLES هي مجموعة من سبع قيم تشكل كيف تفكر TOD وتعمل وتصنع الأثر. وتمثل الدائرة الاتصال والتكامل والاستمرارية والاعتماد المتبادل، وهي عناصر جوهرية في منظور الأنظمة الإنسانية.",
              )}
            </p>
          </div>
          <Constellation kind="values" locale={l} />
          <p className="measure">
            {tx(
              l,
              "CIRCLES gives TOD a behavioral language: not simply what we value, but how those values influence judgment and action.",
              "تمنح CIRCLES مؤسسة TOD لغة سلوكية: لا تقتصر على ما نقدّره، بل توضح كيف تؤثر القيم في حُسن التقدير والعمل.",
            )}
          </p>
        </div>
      </section>
      <CopySection section={about[3]} locale={l} />
      <CopySection section={about[4]} locale={l} />
      <Closing locale={l} />
    </div>
  );
}
