import type { Metadata } from "next";
import Link from "next/link";
import RedesignTool from "@/components/marketing/redesign-tool";
import { LocaleLinks } from "@/components/marketing/presentation-hub-view";
import { LOCALES, LOCALE_PREFIX, OG_LOCALE, hasPresentations, type Locale } from "@/lib/locales";
import { localeDir, sharedCard } from "@/lib/locale-dir";
import { REDESIGN_TOOL, REDESIGN_TOOL_PATH, REDESIGN_TOOL_UPDATED } from "@/lib/redesign-tool";
import { REDESIGN_UI } from "@/lib/redesign-i18n";
import { MAKER_UI } from "@/lib/makers-i18n";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.pitchboost.ai";
const BASE = "https://pitchboost.ai";

const pathOf = (locale: Locale) => `${LOCALE_PREFIX[locale]}${REDESIGN_TOOL_PATH}`;

export function redesignToolLanguages(base = ""): Record<string, string> {
  const out: Record<string, string> = { "x-default": `${base}${REDESIGN_TOOL_PATH}` };
  for (const l of LOCALES) out[l] = `${base}${pathOf(l)}`;
  return out;
}

export function redesignToolMetadata(locale: Locale): Metadata {
  const t = REDESIGN_TOOL[locale];
  return {
    title: { absolute: t.metaTitle },
    description: t.metaDescription,
    alternates: { canonical: pathOf(locale), languages: redesignToolLanguages() },
    openGraph: { title: t.ogTitle, description: t.metaDescription, url: `${BASE}${pathOf(locale)}`, locale: OG_LOCALE[locale], ...sharedCard(locale) },
  };
}

const card = { background: "var(--ds-bg-light)", border: "1px solid var(--ds-border)", borderRadius: 14, padding: "22px 24px", textAlign: "start" } as const;

/** The free redesign tool's page, the same in every language (lib/redesign-tool has the words). */
export default function RedesignToolView({ locale }: { locale: Locale }) {
  const t = REDESIGN_TOOL[locale];
  const ui = REDESIGN_UI[locale];
  const prefix = LOCALE_PREFIX[locale];
  const url = `${BASE}${pathOf(locale)}`;
  const publisher = { "@type": "Organization", name: "PitchBoost", url: BASE };
  const schemas = [
    {
      "@context": "https://schema.org", "@type": "WebApplication", name: `PitchBoost ${t.navLabel}`, applicationCategory: "BusinessApplication", operatingSystem: "Web",
      url, description: t.metaDescription, inLanguage: locale, dateModified: REDESIGN_TOOL_UPDATED, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher,
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage", inLanguage: locale,
      mainEntity: t.faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "PitchBoost", item: `${BASE}${prefix}` },
        { "@type": "ListItem", position: 2, name: ui.breadcrumbHub, item: `${BASE}${prefix}/redesign` },
        { "@type": "ListItem", position: 3, name: t.navLabel, item: url },
      ],
    },
  ];

  return (
    <div lang={locale} dir={localeDir(locale)}>
      {schemas.map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}

      <section style={{ padding: "120px 0 36px", background: "var(--ds-bg-light)", textAlign: "center" }}>
        <div className="mkt-container">
          <div style={{ marginBottom: 20, display: "flex", justifyContent: "center" }}>
            <div className="section-label"><span>{t.eyebrow}</span></div>
          </div>
          <h1 style={{ fontSize: "clamp(1.9rem, 3.8vw, 2.75rem)", fontWeight: 800, color: "var(--ds-dark)", maxWidth: 780, margin: "0 auto 18px", lineHeight: 1.15, textWrap: "balance", fontFamily: "var(--font-inter, 'Inter'), var(--font-arabic), sans-serif" }}>{t.h1}</h1>
          <p style={{ color: "var(--ds-text-light)", fontSize: "1.1rem", maxWidth: 640, margin: "0 auto", lineHeight: 1.7 }}>{t.sub}</p>
        </div>
      </section>

      {/* The box, above everything that explains it. */}
      <section style={{ padding: "0 0 64px", background: "var(--ds-bg-light)", textAlign: "center" }}>
        <div className="mkt-container">
          <RedesignTool locale={locale} strings={t.box} />
          <LocaleLinks locale={locale} path={REDESIGN_TOOL_PATH} available={LOCALES} />
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container">
          <div className="section-header wide-header fade-up">
            <div className="section-label"><span>{t.howLabel}</span></div>
            <h2>{t.howTitle}</h2>
          </div>
          <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18, marginTop: 40 }}>
            {t.how.map(({ title, body }) => (
              <div key={title} style={card}>
                <h3 style={{ fontSize: 15.5, fontWeight: 700, color: "var(--ds-text-primary)", marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: 14, color: "var(--ds-text-light)", lineHeight: 1.65, margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mkt-section" style={{ background: "var(--ds-bg-light)" }}>
        <div className="mkt-container" style={{ maxWidth: 760 }}>
          <div className="section-header wide-header fade-up">
            <div className="section-label"><span>{ui.faqLabel}</span></div>
            <h2>{t.faqTitle}</h2>
          </div>
          <div className="fade-up" style={{ marginTop: 40, display: "grid", gap: 12 }}>
            {t.faqs.map(({ q, a }) => (
              <details key={q} style={{ ...card, background: "var(--ds-bg)", borderRadius: 12, padding: "18px 22px" }}>
                <summary style={{ fontWeight: 600, fontSize: 15, color: "var(--ds-text-primary)", cursor: "pointer" }}>{q}</summary>
                <p style={{ fontSize: 14, color: "var(--ds-text-light)", lineHeight: 1.7, margin: "12px 0 0" }}>{a}</p>
              </details>
            ))}
          </div>
          <p className="fade-up" style={{ fontSize: 14, color: "var(--ds-text-light)", textAlign: "center", margin: "28px 0 0" }}>
            <Link href={`${prefix}/redesign`} style={{ color: "#1F6B6B", fontWeight: 600 }}>{ui.breadcrumbHub}</Link>
            {hasPresentations(locale) && (
              <>
                {" \u00b7 "}
                <Link href={locale === "en" ? "/tools" : `${prefix}/ai-presentation-maker`} style={{ color: "#1F6B6B", fontWeight: 600 }}>{MAKER_UI[locale].moreLabel}</Link>
              </>
            )}
          </p>
        </div>
      </section>

      <section className="mkt-section" style={{ background: "var(--ds-dark)", textAlign: "center" }}>
        <div className="mkt-container">
          <h2 style={{ color: "#fff", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, maxWidth: 700, margin: "0 auto 16px" }}>{t.ctaTitle}</h2>
          <p style={{ color: "rgba(255,255,255,.75)", maxWidth: 520, margin: "0 auto 32px", lineHeight: 1.7 }}>{t.ctaBody}</p>
          <a href={`${APP_URL}/signup?intent=rebuild`} className="btn btn-primary btn-lg">{t.ctaButton}</a>
        </div>
      </section>
    </div>
  );
}
