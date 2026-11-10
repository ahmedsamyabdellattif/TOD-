import { PageHead, ImageSlot, Closing } from "./pages";
import { ApproachDiagramPreview } from "./approach-diagram-preview";
import { approach, intro, stages, t, type Locale } from "@/lib/content";
import styles from "./approach-preview.module.css";
const tx = (l: Locale, en: string, ar: string) => l === "en" ? en : ar;
export function ApproachPreview({ locale: l, centeredHeadings = false }: { locale: Locale; centeredHeadings?: boolean }) {
  return (
    <div className={`${styles.preview} ${centeredHeadings ? styles.mobileRestored : ""}`}>
      <PageHead
        className={styles.charcoalHero}
        locale={l}
        title={t(intro.understand, l)}
        eyebrow={tx(l, "OUR APPROACH", "منهجنا")}
        description={tx(
          l,
          "Our work begins with understanding the system more completely before deciding how to intervene. These are the ideas and disciplines that shape how we see, think and work.",
          "يبدأ عملنا بفهم النظام بصورة أشمل قبل تحديد كيفية التدخل. هذه هي الأفكار والتخصصات التي تشكل كيف نرى ونفكر ونعمل.",
        )}
      />
      <section className="section">
        <div className="container">
          <div className={centeredHeadings ? styles.editorial : "two-col"}>
            <h2>{tx(l, "Human Systems", "الأنظمة الإنسانية")}</h2>
            <div className="prose">
              <p>{tx(l,"Organizations are interconnected human systems: people, purpose, relationships, authority, identity, culture, decisions, behavior, meaning, structure, patterns and context continually influence one another. The diagram shows these connections. Before proposing a solution, we consider the different facets together to understand what is shaping the situation and where development is needed.","المؤسسات أنظمة إنسانية مترابطة: فالأفراد والغاية والعلاقات والسلطة والهوية والثقافة والقرارات والسلوك والمعنى والهيكل والأنماط والسياق تؤثر بعضها في بعض باستمرار. يوضح الرسم هذه الروابط. وقبل اقتراح أي حل، ننظر إلى هذه الجوانب معًا لفهم ما يشكل الموقف وأين تبرز الحاجة إلى التطوير.")}</p>
            </div>
          </div>
          <ApproachDiagramPreview kind="systems" locale={l} />
        </div>
      </section>
      <section className="section beige">
        <div className={`container ${centeredHeadings ? styles.editorial : "two-col"}`}>
          <h2>{tx(l, "Our Guiding Principles", "مبادئنا التوجيهية")}</h2>
          <div>
            <p>{t(approach.thinking[0], l)}</p>
            <ul className="ruled-list">
              {approach.thinking.slice(1, -1).map((p, i) => (
                <li key={i}>{t(p, l)}</li>
              ))}
            </ul>
            <p>{t(approach.thinking.at(-1)!, l)}</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2>{tx(l, "How TOD works", "كيف تعمل TOD")}</h2>
          <p className="measure">
            {tx(
              l,
              "These stages guide our work and adapt to each organization’s context. They are not a fixed sequence or an exhaustive list of activities.",
              "توجّه هذه المراحل عملنا وتتكيف مع سياق كل مؤسسة. وليست تسلسلًا ثابتًا أو قائمة شاملة بالأنشطة.",
            )}
          </p>
          <ol className="stages">{stages.map((stage,i)=><li key={stage.name.en}><span className="stage-number">{new Intl.NumberFormat(l==='ar'?'ar-SA-u-nu-arab':'en-US').format(i+1)}</span><h3>{t(stage.name,l)}</h3><p>{t(stage.description,l)}</p></li>)}</ol>
          <ImageSlot page="approach" locale={l} />
        </div>
      </section>
      <Closing locale={l} />
    </div>
  );
}
