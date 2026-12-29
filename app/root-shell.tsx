import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import "./globals.css";
import MarketingNavbar from "@/components/marketing/navbar";
import MarketingFooter from "@/components/marketing/footer";
import ChromeGate from "@/components/marketing/chrome-gate";
import FadeUpObserver from "@/components/marketing/fade-up-observer";
import { AttributionCapture } from "@/components/marketing/attribution-capture";
import { SignupLanguage } from "@/components/marketing/signup-language";
import { Analytics } from "@vercel/analytics/next";
import type { Locale } from "@/lib/locales";
import { PAGE_LANGUAGES } from "@/lib/page-languages";

const GTM_ID = "GTM-TGJD79J4";

/** Google Ads account 853-189-7580 (PitchBoost, from Sep 23 2026). Its
 *  conversions are reported server-side by the app; this tag lets it see
 *  landings and build audiences. */
const ADS_ID = "AW-18454213526";

/** Where Google's EU user consent policy applies (EEA, UK, Switzerland).
 *  Same list as the app's lib/consent-regions: with no consent banner, ad
 *  storage and ad data start denied there and granted elsewhere. Analytics
 *  storage is granted everywhere (Kurt's call, 2026-10-27): with it denied,
 *  GA4 did not report EU, UK and Swiss visitors at all, about half of the
 *  ChatGPT traffic. */
const CONSENT_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT",
  "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO",
  "GB", "CH",
];
const CONSENT_DEFAULTS_JS =
  `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}` +
  `gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted',region:${JSON.stringify(CONSENT_REGIONS)}});` +
  `gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Arabic letters, which Inter does not have. It follows Inter in the font
// stacks (globals.css), so it is used only for Arabic, and a browser fetches it
// only on a page that shows Arabic.
const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/** The site-wide metadata every root layout exports (one per language). */
export const rootMetadata: Metadata = {
  title: {
    default: "PitchBoost: AI Presentation Maker",
    template: "%s | PitchBoost",
  },
  description:
    "Make a presentation from a prompt, or redesign the PowerPoint you already have. Lessons, lectures, reports, talks and pitches, designed in your brand, in any language.",
  metadataBase: new URL("https://pitchboost.ai"),
  // NOTE: no site-wide `alternates.canonical` here. In Next, a canonical set on
  // the root layout is inherited by every page that doesn't override it, which
  // silently canonicalizes the whole site to the homepage. Each page sets its
  // own canonical (or, absent one, self-canonicalizes to its URL).
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "PitchBoost",
    title: "PitchBoost: AI Presentation Maker",
    description:
      "Make a presentation from a prompt, or redesign the PowerPoint you already have. Lessons, lectures, reports, talks and pitches, designed in your brand, in any language.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PitchBoost",
  url: "https://pitchboost.ai",
  logo: "https://pitchboost.ai/icon.png",
  description: "AI presentation maker. Builds new presentations from a prompt and redesigns existing PowerPoint, PDF and Google Slides decks in your brand, for students, teachers, teams, founders and sales.",
  sameAs: [
    "https://www.linkedin.com/company/pitchboost-ai",
    "https://www.instagram.com/pitchboost.ai/",
    "https://www.facebook.com/people/PitchBoost/61574324925190/",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "PitchBoost",
  url: "https://pitchboost.ai",
  publisher: { "@type": "Organization", name: "PitchBoost", url: "https://pitchboost.ai" },
};

/**
 * The page around every page: html, head scripts, navbar, footer and
 * analytics. Each language has its own root layout (app/(en), app/(es) and so
 * on) so the html tag says the page's real language: search engines read it,
 * Bing (and with it ChatGPT search) among them. Pages in one language share
 * this shell; moving between languages reloads the page. The top bar has a
 * language menu (components/marketing/language-menu.tsx) and the footer lists
 * every language (components/marketing/language-list.tsx); nobody is sent to
 * one automatically.
 */
export function RootShell({
  lang,
  children,
}: Readonly<{
  lang: Locale;
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${arabic.variable}`}
    >
      <head>
        {/* Consent mode defaults first, before GTM or gtag can fire. */}
        <script id="consent-defaults" dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULTS_JS }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
        }}
      />
      <Script id="google-ads-gtag" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} />
      <Script
        id="google-ads-gtag-config"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ADS_ID}');`,
        }}
      />
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <AttributionCapture />
        {/* German and French only: the other languages are a decision of their own. */}
        {(lang === "de" || lang === "fr") && <SignupLanguage locale={lang} />}
        <div className="marketing">
          <ChromeGate>
            <MarketingNavbar pages={PAGE_LANGUAGES} />
          </ChromeGate>
          <main id="main">{children}</main>
          <ChromeGate>
            <MarketingFooter locale={lang} />
          </ChromeGate>
          <FadeUpObserver />
        </div>
        {/* Vercel Web Analytics: visits, pages and referrers (ChatGPT's share
            of visitors as well as of signups). Cookieless, first-party. */}
        <Analytics />
      </body>
    </html>
  );
}
