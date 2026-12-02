import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/inter";
import "../globals.css";
import "../alignment.css";
import "../services.css";
import "../arabic-type.css";
import "../review-fixes.css";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Header, Social } from "@/components/ui";
import { site, t, pageNames, pathFor, metadataCopy } from "@/lib/content";
const siteUrl = process.env.SITE_URL || "https://www.todarabia.com";
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className="design-two">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: site.legalName,
              alternateName: site.brand,
              url: siteUrl + pathFor(locale),
              logo: siteUrl + site.brandAssets.darkLogo,
              image: siteUrl + "/social-preview.png?variant=logo",
              description: t(metadataCopy[""].description, locale),
              email: site.email,
              telephone: site.phone,
              address: {
                "@type": "PostalAddress",
                addressLocality: locale === "ar" ? "الرياض" : "Riyadh",
                addressCountry: "SA",
              },
              areaServed: "SA",
              sameAs: site.social.map((s: { url: string }) => s.url),
            }).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip" href="#main">
          {locale === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}
        </a>
        <Header locale={locale} />
        {children}
        <footer className="site-footer">
          <div className="footer-top">
            <div className="footer-brand"><Link className="footer-logo" href={pathFor(locale)}>
              <Image
                src={site.brandAssets.lightLogo}
                alt="TOD — Total Organization Development"
                width={174}
                height={120}
                sizes="210px"
              />
            </Link>
            <p>
              {locale === "ar"
                ? "القيادة. المؤسسات."
                : "Leadership. Organizations."}
              <br />
              <span>Human Systems</span>
            </p>
            </div><nav
              aria-label={
                locale === "ar" ? "روابط التذييل" : "Footer navigation"
              }
            >
              {[
                "", "about", "approach",
                "associates", "services",
                "library", "contact", "legal",
              ].map((p) => (
                <Link key={p} href={pathFor(locale, p)}>
                  {t(pageNames[p], locale)}
                </Link>
              ))}
            </nav>
          </div>
          <Social locale={locale} />
          <div className="footer-bottom">
            <span>
              © 2026 Total Organization Development.{" "}
              {locale === "ar"
                ? "الرياض، المملكة العربية السعودية"
                : "Riyadh, Kingdom of Saudi Arabia"}{" "}

             
            </span>
            <div>
              <Link href={pathFor(locale, "privacy")}>
                {t(pageNames.privacy, locale)}
              </Link>
              <Link href={pathFor(locale, "terms")}>
                {t(pageNames.terms, locale)}
              </Link>
              <Link href={pathFor(locale === "en" ? "ar" : "en")}>
                {locale === "en" ? "العربية" : "English"}
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
