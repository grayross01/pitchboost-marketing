import type { MetadataRoute } from "next";
import { INDUSTRIES } from "@/lib/industries";
import { COMPETITORS } from "@/lib/competitors";
import { comparisonModified } from "@/lib/comparison-tests";
import { FEATURES } from "@/lib/features";
import { CITIES } from "@/lib/cities";
import { NET_SHEET_STATES } from "@/lib/net-sheet-states";
import { REDESIGNS, getRedesigns } from "@/lib/redesigns";
import { ANSWERS } from "@/lib/answers";
import { HELP_ARTICLES, getHelpArticleFor } from "@/lib/help";
import { CHANGELOG } from "@/lib/changelog";
import { PRESENTATIONS } from "@/lib/presentations";
import { MAKERS } from "@/lib/makers";
import { getMakerFor, makerLocales } from "@/lib/makers-i18n";
import { getPresentationFor } from "@/lib/presentations-i18n";
import { redesignToolLanguages } from "@/components/marketing/redesign-tool-view";
import { REDESIGN_TOOL_UPDATED } from "@/lib/redesign-tool";
import { LOCALES, LOCALE_PREFIX, PRESENTATION_LOCALES } from "@/lib/redesign-i18n";
import { getAllPosts } from "@/lib/blog";
import { STATIC_PAGE_DATES, FEATURE_PAGE_DATES, INDUSTRIES_UPDATED, COMPETITORS_UPDATED, REDESIGNS_UPDATED, HELP_UPDATED, CITIES_UPDATED, NET_SHEET_UPDATED } from "@/lib/page-dates";

const BASE = "https://pitchboost.ai";

/**
 * Dynamic sitemap, served at /sitemap.xml.
 *
 * Derived from the same data libs the pages render from, so every industry,
 * feature, competitor comparison, and blog post is always included and can
 * never drift out of date. (The previous hand-maintained public/sitemap.xml
 * had already dropped an industry.) Search engines and AI crawlers read this
 * to discover everything we publish.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: Array<{ path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/industries", changeFrequency: "monthly", priority: 0.9 },
    { path: "/students", changeFrequency: "monthly", priority: 0.9 },
    { path: "/chatgpt", changeFrequency: "monthly", priority: 0.9 },
    { path: "/compare", changeFrequency: "monthly", priority: 0.8 },
    { path: "/pricing", changeFrequency: "monthly", priority: 0.8 },
    { path: "/use-cases", changeFrequency: "monthly", priority: 0.6 },
    { path: "/real-estate", changeFrequency: "monthly", priority: 0.9 },
    { path: "/best-listing-presentation-software", changeFrequency: "monthly", priority: 0.8 },
    { path: "/tools", changeFrequency: "monthly", priority: 0.7 },
    { path: "/tools/free-ai-presentation-maker", changeFrequency: "monthly", priority: 0.9 },
    { path: "/tools/deck-evaluator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/tools/open-house-sign-in", changeFrequency: "monthly", priority: 0.7 },
    { path: "/tools/closing-timeline", changeFrequency: "monthly", priority: 0.7 },
    { path: "/tools/seller-net-sheet", changeFrequency: "monthly", priority: 0.7 },
    ...NET_SHEET_STATES.map((s) => ({ path: `/tools/seller-net-sheet/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.65 })),
    { path: "/tools/review-request", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
    { path: "/support", changeFrequency: "yearly", priority: 0.3 },
    { path: "/about", changeFrequency: "monthly", priority: 0.5 },
    { path: "/security", changeFrequency: "monthly", priority: 0.5 },
    { path: "/changelog", changeFrequency: "weekly", priority: 0.5 },
    { path: "/ideas", changeFrequency: "monthly", priority: 0.4 },
  ];

  // The home page is published in every language (English at the root, the
  // others at /es, /pt, /fr, /ar and /de); each address lists all six.
  const homeAlternates: Record<string, string> = { "x-default": BASE };
  for (const l of LOCALES) homeAlternates[l] = `${BASE}${LOCALE_PREFIX[l]}`;

  const entries: MetadataRoute.Sitemap = staticPages.map((p) => ({
    url: `${BASE}${p.path}`,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
    lastModified: p.path === "/changelog" ? CHANGELOG[0].date : (STATIC_PAGE_DATES[p.path.startsWith("/tools/seller-net-sheet/") ? "/tools/seller-net-sheet" : p.path] ?? NET_SHEET_UPDATED),
    ...(p.path === "" ? { alternates: { languages: homeAlternates } } : {}),
  }));
  for (const l of LOCALES) {
    if (l !== "en") entries.push({ url: homeAlternates[l], changeFrequency: "weekly", priority: 0.9, lastModified: STATIC_PAGE_DATES[""], alternates: { languages: homeAlternates } });
  }

  // Presentation use cases (class presentations, lecture slides, ...): the
  // family under the /ai-presentation-maker hub, in every language that has
  // it (not German yet: PRESENTATION_LOCALES). As with the redesign cluster,
  // a page lists only the locales it actually exists in.
  const hubLanguages: Record<string, string> = { "x-default": `${BASE}/ai-presentation-maker` };
  for (const l of PRESENTATION_LOCALES) hubLanguages[l] = `${BASE}${LOCALE_PREFIX[l]}/ai-presentation-maker`;
  for (const l of PRESENTATION_LOCALES) {
    entries.push({ url: hubLanguages[l], changeFrequency: "monthly", priority: l === "en" ? 0.95 : 0.85, lastModified: STATIC_PAGE_DATES["/ai-presentation-maker"], alternates: { languages: hubLanguages } });
  }
  for (const p of PRESENTATIONS) {
    const locales = PRESENTATION_LOCALES.filter((l) => !!getPresentationFor(l, p.slug));
    const languages: Record<string, string> = { "x-default": `${BASE}/presentations/${p.slug}` };
    for (const l of locales) languages[l] = `${BASE}${LOCALE_PREFIX[l]}/presentations/${p.slug}`;
    for (const l of locales) {
      entries.push({ url: languages[l], changeFrequency: "monthly", priority: l === "en" ? 0.85 : 0.75, lastModified: getPresentationFor(l, p.slug)?.updated ?? p.updated, alternates: { languages } });
    }
  }
  // Free makers (lib/makers): generators and converters under /tools, in each language that has them.
  for (const m of MAKERS) {
    const locales = makerLocales(m.slug);
    const languages: Record<string, string> = { "x-default": `${BASE}/tools/${m.slug}` };
    for (const l of locales) languages[l] = `${BASE}${LOCALE_PREFIX[l]}/tools/${m.slug}`;
    for (const l of locales) {
      entries.push({ url: languages[l], changeFrequency: "monthly", priority: l === "en" ? 0.9 : 0.8, lastModified: getMakerFor(l, m.slug)?.updated ?? m.updated, alternates: { languages } });
    }
  }

  // The free redesign tool, in every language.
  const toolLanguages = redesignToolLanguages(BASE);
  for (const l of LOCALES) entries.push({ url: toolLanguages[l], changeFrequency: "monthly", priority: l === "en" ? 0.95 : 0.85, lastModified: REDESIGN_TOOL_UPDATED, alternates: { languages: toolLanguages } });

  entries.push({ url: `${BASE}/features`, changeFrequency: "monthly", priority: 0.85, lastModified: STATIC_PAGE_DATES["/features"] });
  for (const f of FEATURES) {
    entries.push({ url: `${BASE}/features/${f.slug}`, changeFrequency: "monthly", priority: 0.8, lastModified: FEATURE_PAGE_DATES[f.slug] ?? STATIC_PAGE_DATES["/features"] });
  }
  // The redesign cluster exists in English and every translated locale
  // (/es, /pt, /fr, /ar, /de); every URL lists its siblings as hreflang alternates.
  // Only locales that actually have the page are listed as alternates: a new
  // English entry whose translation has not landed yet must not advertise a
  // translated URL that 404s.
  const translated = LOCALES.filter((l) => l !== "en");
  const slugsByLocale = Object.fromEntries(translated.map((l) => [l, new Set(getRedesigns(l).map((r) => r.slug))]));
  const redesignPaths = ["/redesign", ...REDESIGNS.map((r) => `/redesign/${r.slug}`)];
  for (const path of redesignPaths) {
    const slug = path.replace("/redesign/", "");
    const has = translated.filter((l) => path === "/redesign" || slugsByLocale[l].has(slug));
    const languages: Record<string, string> = { en: `${BASE}${path}`, "x-default": `${BASE}${path}` };
    for (const l of has) languages[l] = `${BASE}${LOCALE_PREFIX[l]}${path}`;
    const entry = REDESIGNS.find((r) => r.slug === slug);
    const lastModified = entry?.updated ?? REDESIGNS_UPDATED;
    for (const prefix of ["", ...has.map((l) => LOCALE_PREFIX[l])]) {
      entries.push({
        url: `${BASE}${prefix}${path}`,
        changeFrequency: "monthly",
        priority: path === "/redesign" ? (prefix ? 0.8 : 0.85) : prefix ? 0.75 : 0.8,
        lastModified,
        alternates: { languages },
      });
    }
  }
  // Help center: each URL lists the languages its article exists in. The
  // translation job writes whole files for the first five languages; German
  // is kept by hand, so a new English article may not have it yet.
  for (const path of ["/help", ...HELP_ARTICLES.map((a) => `/help/${a.slug}`)]) {
    const has = LOCALES.filter((l) => path === "/help" || !!getHelpArticleFor(l, path.slice("/help/".length)));
    const languages: Record<string, string> = { "x-default": `${BASE}${path}` };
    for (const l of has) languages[l] = `${BASE}${LOCALE_PREFIX[l]}${path}`;
    const lastModified = HELP_ARTICLES.find((a) => `/help/${a.slug}` === path)?.updated ?? HELP_UPDATED;
    for (const prefix of has.map((l) => LOCALE_PREFIX[l])) {
      entries.push({ url: `${BASE}${prefix}${path}`, changeFrequency: "monthly", priority: prefix ? 0.7 : 0.8, lastModified, alternates: { languages } });
    }
  }
  entries.push({ url: `${BASE}/answers`, changeFrequency: "monthly", priority: 0.8, lastModified: STATIC_PAGE_DATES["/answers"] });
  for (const a of ANSWERS) {
    entries.push({ url: `${BASE}/answers/${a.slug}`, changeFrequency: "monthly", priority: 0.8, lastModified: a.updated });
  }
  for (const i of INDUSTRIES) {
    entries.push({ url: `${BASE}/industries/${i.slug}`, changeFrequency: "monthly", priority: 0.8, lastModified: INDUSTRIES_UPDATED });
  }
  for (const c of COMPETITORS) {
    entries.push({ url: `${BASE}/compare/${c.slug}`, changeFrequency: "monthly", priority: 0.8, lastModified: comparisonModified(c) });
  }
  for (const c of COMPETITORS) {
    if (c.altSlug) entries.push({ url: `${BASE}/alternatives/${c.altSlug}`, changeFrequency: "monthly", priority: 0.75, lastModified: c.updated ?? COMPETITORS_UPDATED });
  }
  for (const post of getAllPosts()) {
    entries.push({ url: `${BASE}/blog/${post.slug}`, changeFrequency: "monthly", priority: 0.6, lastModified: post.date || undefined });
  }
  for (const c of CITIES) {
    entries.push({ url: `${BASE}/real-estate/${c.slug}`, changeFrequency: "monthly", priority: 0.7, lastModified: CITIES_UPDATED });
  }

  return entries;
}
