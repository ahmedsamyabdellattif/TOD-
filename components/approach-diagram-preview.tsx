"use client";
import { useState, useId, type CSSProperties } from "react";
import { ArrowIcon } from "./arrow-icon";
import { ValueIcon, SystemIcon } from "./icons";
import {
  values,
  systems,
  stages,
  approach,
  t,
  type Locale,
} from "@/lib/content";
export function ApproachDiagramPreview({
  kind,
  locale,
}: {
  kind: "values" | "systems";
  locale: Locale;
}) {
  const data = kind === "values" ? values : systems;
  const [hover, setHover] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const id = useId();
  const active = pinned ?? hover ?? focus;
  const current = active === null ? null : data[active];
  const centerY=kind==='values'?47.5:48.5;
  const approvedValues=[[50,10],[81,24],[87,55],[68,82],[32,82],[13,55],[19,24]];
  const points=data.map((_,i)=>{if(kind==='values')return {x:approvedValues[i][0],y:approvedValues[i][1]};const angle=(-90+i*360/data.length)*Math.PI/180;return {x:50+35*Math.cos(angle),y:centerY+35*Math.sin(angle)}});
  const iconMap = [0, 10, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11];
  return (
    <div
      className={`infographic ${kind}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setPinned(null);
          setHover(null);
          setFocus(null);
        }
      }}
    >
      <div className="infographic-help">
        <p>
          {locale === "ar"
            ? "مرّر أو اضغط على عنصر لاكتشاف معناه. استخدم Tab للتنقل وEscape لإلغاء الاختيار."
            : "Hover, tap or tab to discover each element. Press Escape to clear your selection."}
        </p>
        <button
          className="quiet-button"
          onClick={() => {
            setPinned(null);
            setHover(null);
            setFocus(null);
          }}
        >
          {locale === "ar" ? "إعادة العرض" : "Reset view"} ↺
        </button>
      </div>
      <div
        className="constellation"
        aria-label={
          kind === "values" ? "CIRCLES — TOD Values" : "Human Systems"
        }
        dir="ltr"
      >
        <svg className="connections" viewBox="0 0 1000 1000" aria-hidden="true">
          <circle cx="500" cy={centerY*10} r={kind==='values'?230:350} />
          {kind === "systems" &&
            points.map((_, i) => (
              <ellipse
                key={i}
                cx="500"
                cy={centerY*10}
                rx="265"
                ry="100"
                transform={`rotate(${(i * 360) / points.length} 500 ${centerY*10})`}
              />
            ))}
          {points.map((p, i) => (
            <g key={i} className={active === i ? "lit" : ""}>
              <path className="spoke" d={`M500 ${centerY*10}L${p.x * 10} ${p.y * 10}`} />
              <circle
                cx={500+(p.x*10-500)*(kind==='values'?230/Math.hypot(p.x*10-500,p.y*10-centerY*10):.61)}
                cy={centerY*10+(p.y*10-centerY*10)*(kind==='values'?230/Math.hypot(p.x*10-500,p.y*10-centerY*10):.61)}
                r="4"
              />
              {kind === "values" && active === i && <path className="reference-signal" d={`M${p.x*10} ${p.y*10}L500 ${centerY*10}`} />}
            </g>
          ))}
        </svg>
        <div
          className="diagram-core"
          dir={locale === "ar" ? "rtl" : "ltr"}
          id={`${id}-core`}
          aria-live="polite"
        >
          <div key={active ?? "overview"} className="core-content"><span className="eyebrow">
            {kind === "values"
              ? locale === "ar"
                ? "قيم TOD"
                : "TOD VALUES"
              : locale === "ar"
                ? "منظورنا"
                : "OUR PERSPECTIVE"}
          </span>
          <h3>
            {current && kind === "values"
              ? t(current.name, locale)
              : kind === "values"
                ? "CIRCLES"
                : locale === "ar"
                  ? "الأنظمة الإنسانية"
                  : "Human Systems"}
          </h3>
          {current ? (
            <>
              <em>
                {"motto" in current
                  ? t(current.motto as { en: string; ar: string }, locale)
                  : ""}
              </em>
              <p>{t(current.description, locale)}</p>
            </>
          ) : (
            <p>
              {kind === "values"
                ? locale === "ar"
                  ? "سبع قيم تشكل كيف نفكر ونعمل ونصنع الأثر."
                  : "Seven values that shape how we think, work and create impact."
                : locale === "ar"
                  ? "كل عنصر جزء من منظومة مترابطة."
                  : "Every element is part of an interconnected whole."}
            </p>
          )}{kind === "values" && <span className="core-cue">{locale === "ar" ? "اكتشف الترابط" : "DISCOVER THE CONNECTION"}</span>}</div>
        </div>
        {data.map((v, i) => (
          <div
            key={v.name.en}
            className={`diagram-node ${active === i ? "selected" : ""}`}
            style={
              {
                "--x": `${points[i].x}%`,
                "--y": `${points[i].y}%`,
                "--delay": `${i*65}ms`,
              } as CSSProperties
            }
            dir={locale === "ar" ? "rtl" : "ltr"}
          >
            <button
              aria-pressed={pinned === i}
              aria-controls={`${id}-description-${i}`}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setHover(i);
              }}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setFocus(i)}
              onBlur={() => setFocus(null)}
              onClick={() => setPinned(pinned === i ? null : i)}
            >
              <span className="medallion">
                {kind === "values" ? (
                  <ValueIcon index={i} />
                ) : iconMap[i] === 11 ? (
                  <svg
                    viewBox="0 0 64 64"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <circle cx="32" cy="32" r="23" />
                    <ellipse cx="32" cy="32" rx="11" ry="23" />
                    <path d="M9 32h46M13 20h38M13 44h38" />
                  </svg>
                ) : (
                  <SystemIcon index={iconMap[i]} />
                )}
                <span className="node-plus" aria-hidden="true">
                  {active === i ? "−" : "+"}
                </span>
              </span>
              <span className="node-name">{t(v.name, locale)}</span>
              {"motto" in v && (
                <em>{t(v.motto as { en: string; ar: string }, locale)}</em>
              )}
            </button>
            <p className="node-description" id={`${id}-description-${i}`}>
              {t(v.description, locale)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
