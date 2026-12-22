/* eslint-disable @next/next/no-img-element -- these pictures are pre-sized WebP files in /public, and the site serves images as they are */
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import DeckSet from "@/components/marketing/deck-set";
import ToolFaq from "@/components/marketing/tool-faq";

/**
 * What a finished deck can be turned into: social posts, ads, a one-page
 * website, pictures and a one-pager (the app's "Make more from this deck",
 * released to everyone on 2026-11-23). Every picture is real output for the
 * made-up company in public/home.
 *
 * Kept true here, and worth checking against the app before a change: we make
 * the posts and ads and never post or run them; we do host the website, on a
 * paid plan; the free plan makes and edits all of it, and downloading posts
 * and ads or publishing a site takes any paid plan.
 */
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.pitchboost.ai";
const SIGNUP_URL = `${APP_URL}/signup`;

const TITLE = "Turn a Presentation Into Social Posts, Ads and a Website";
const DESCRIPTION =
  "Turn a finished deck into social posts, ads in every size, a one-page website, pictures and a one-pager, all in the same look. See what one deck became.";

export const metadata: Metadata = {
  alternates: { canonical: "/features/posts-ads-and-websites" },
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION },
};

const POSTS = [
  { src: "/home/post-c1.webp", alt: "Carousel card 1: 412 residential installs, up 18% on Q2" },
  { src: "/home/post-c2.webp", alt: "Carousel card 2: 34 days, average install time in Q3" },
  { src: "/home/post-c3.webp", alt: "Carousel card 3: Customers are signing bigger and sticking around" },
];

const WEEK = [
  { src: "/home/post-w1.webp", alt: "Post 1 of the week: 412 residential installs in Q3" },
  { src: "/home/post-w2.webp", alt: "Post 2 of the week: 27%, the share of sales from referrals" },
  { src: "/home/post-w3.webp", alt: "Post 3 of the week: Where our operations stand after Q3" },
  { src: "/home/post-w4.webp", alt: "Post 4 of the week: The risks we are watching" },
  { src: "/home/post-w5.webp", alt: "Post 5 of the week: 30 days, the Q4 target" },
];

const AD_SIZES = [
  { src: "/home/ad-feed.webp", width: 720, height: 405, where: "Facebook feed", shape: "16:9" },
  { src: "/home/ad-linkedin.webp", width: 720, height: 376, where: "LinkedIn", shape: "1.91:1" },
  { src: "/home/ad-square.webp", width: 480, height: 480, where: "Square", shape: "1:1" },
  { src: "/home/ad-portrait.webp", width: 384, height: 480, where: "Instagram", shape: "4:5" },
  { src: "/home/ad-story.webp", width: 270, height: 480, where: "Stories", shape: "9:16" },
];

const SMALL_JOBS = [
  {
    color: "blue",
    title: "Pictures",
    body: "A slide, a chart, a number or a quote, saved as a picture for a post, an email or a blog.",
    icon: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></>,
  },
  {
    color: "purple",
    title: "A one-pager",
    body: "The pitch on one printable page, for the person who was never going to open the deck.",
    icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="13" y2="17" /></>,
  },
  {
    color: "pink",
    title: "A class handout",
    body: "When the deck is a lesson, you get a one-page summary to print for the class.",
    icon: <><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" /></>,
  },
];

const STEPS = [
  { title: "Make a deck, or upload one", body: "Start from a sentence, your notes, or the PowerPoint or PDF you already have." },
  { title: "Pick what comes next", body: "On the deck's share screen, choose posts, an ad, a website, pictures or a one-pager." },
  { title: "Change it, then use it", body: "Edit any word. Then download the posts and ads, or publish the website." },
];

const FAQS = [
  {
    q: "Can I turn a PowerPoint into social media posts?",
    a: "Yes. Upload the .pptx or a PDF and PitchBoost rebuilds it as a deck. From that deck you can make a carousel, a single post or five posts for the week, with a caption written for each of LinkedIn, Facebook and Instagram.",
  },
  {
    q: "Can I make a website from a presentation?",
    a: "Yes, a one-page site. PitchBoost writes it from your slides in the same colors, fonts and logo, and you change the words right on the page. It can live on our address or on your own domain, and we host it while you're on a paid plan.",
  },
  {
    q: "Does PitchBoost post for me, or run the ads?",
    a: "No. You download the pictures and the words, then post them or run the ads from your own accounts. The website is the one thing we put online for you.",
  },
  {
    q: "Is it free?",
    a: "You can make and edit all of it on the free plan, with a PitchBoost mark on it. Downloading posts and ads, and publishing a website, comes with any paid plan, from $7 a month. It all runs on the same monthly credits as your decks, and the free plan's credits cover about one deck, so the whole set takes a paid plan.",
  },
  {
    q: "Do I need a deck first?",
    a: "No. Posts, ads and websites can also start from a few sentences or a link. A deck is just the quickest way in, because the thinking is already done.",
  },
];

const RELATED = [
  { label: "Upload & Redesign", desc: "Start from the PowerPoint you have", href: "/features/upload-and-redesign" },
  { label: "Brand & Image Library", desc: "One look across everything you make", href: "/features/brand-and-images" },
  { label: "Publishing & Sharing", desc: "Links, PDF, PPT, custom domains", href: "/features/publishing-and-sharing" },
  { label: "Viewer Analytics", desc: "See who read the deck, slide by slide", href: "/features/viewer-analytics" },
];

function Points({ items, center = false }: { items: string[]; center?: boolean }) {
  return (
    <ul className={`deck-points${center ? " deck-points-center" : ""}`}>
      {items.map((item) => (
        <li key={item}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Words({ label, title, body, points }: { label: string; title: string; body: ReactNode; points?: string[] }) {
  return (
    <div className="deck-act-words">
      <div className="section-label"><span>{label}</span></div>
      <h2>{title}</h2>
      <p>{body}</p>
      {points && <Points items={points} />}
    </div>
  );
}

export default function PostsAdsAndWebsitesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    dateModified: "2026-12-22",
    name: TITLE,
    description: DESCRIPTION,
    url: "https://pitchboost.ai/features/posts-ads-and-websites",
    publisher: { "@type": "Organization", name: "PitchBoost", url: "https://pitchboost.ai" },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://pitchboost.ai" },
      { "@type": "ListItem", position: 2, name: "Features", item: "https://pitchboost.ai/features" },
      { "@type": "ListItem", position: 3, name: "Posts, Ads & Websites", item: "https://pitchboost.ai/features/posts-ads-and-websites" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section style={{ padding: "120px 0 80px", background: "var(--ds-bg-light)", textAlign: "center" }}>
        <div className="mkt-container">
          <div style={{ marginBottom: 20, display: "flex", justifyContent: "center" }}>
            <div className="section-label" style={{ gap: 6 }}>
              <Link href="/features" style={{ color: "inherit", textDecoration: "none" }}>Features</Link>
              <span style={{ opacity: 0.4 }}>→</span>
              <span>Posts, Ads &amp; Websites</span>
            </div>
          </div>
          <h1 style={{ fontSize: "clamp(1.9rem, 3.8vw, 2.75rem)", fontWeight: 800, color: "var(--ds-dark)", maxWidth: 780, margin: "0 auto 20px", lineHeight: 1.15, fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
            Turn your deck into posts, ads and a website
          </h1>
          <p style={{ color: "var(--ds-text-light)", fontSize: "1.1rem", maxWidth: 640, margin: "0 auto 36px", lineHeight: 1.7 }}>
            You already did the hard part. Take a finished deck and get the rest of the set from it: social posts, ads, a one-page website, pictures and a one-pager, all in the same look.
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, flexWrap: "wrap", marginBottom: 56 }}>
            <a href={SIGNUP_URL} className="btn btn-primary btn-lg">Start With a Deck</a>
            <Link href="/features/upload-and-redesign" className="btn btn-ghost btn-lg">Already have a PowerPoint?</Link>
          </div>
          <DeckSet eager />
          <p style={{ color: "var(--ds-text-light)", fontSize: "0.9rem", margin: "28px 0 0" }}>
            Real PitchBoost output, for a solar company that doesn&apos;t exist.
          </p>
        </div>
      </section>

      {/* Social posts */}
      <section className="mkt-section">
        <div className="mkt-container">
          <div className="deck-act fade-up">
            <Words
              label="Social posts"
              title="A week of posts from one deck"
              body="Make a carousel, a single post or five posts for the week, for LinkedIn, Facebook and Instagram. Each card says which slide it came from, so checking a number takes a second."
              points={["Portrait, square or story", "A caption written for each platform", "Yours to download and post, whenever you like"]}
            />
            <div className="deck-posts">
              <div className="deck-cards">
                {POSTS.map(({ src, alt }) => <img key={src} src={src} width={432} height={540} loading="lazy" decoding="async" alt={alt} />)}
              </div>
              <div className="deck-notes">
                <div className="deck-note">
                  <span className="deck-kicker">Its LinkedIn caption</span>
                  <p>Brightwell Solar finished Q3 2026 with 412 residential installs, up 18% on Q2. Revenue came in at $9.8M, 6% above plan.</p>
                </div>
                <div className="deck-note">
                  <span className="deck-kicker">Or five posts for the week</span>
                  <div className="deck-week">
                    {WEEK.map(({ src, alt }) => <img key={src} src={src} width={216} height={270} loading="lazy" decoding="async" alt={alt} />)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ads */}
      <section className="mkt-section" style={{ background: "var(--ds-bg-light)" }}>
        <div className="mkt-container">
          <div className="section-header fade-up" style={{ marginBottom: 44 }}>
            <div className="section-label"><span>Ads</span></div>
            <h2>Write the ad once, get every size</h2>
            <p>PitchBoost draws the ad at every size it runs at on Facebook, Instagram and LinkedIn, so no size is a bad crop of another.</p>
          </div>
          <div className="deck-ads fade-up">
            {AD_SIZES.map(({ src, width, height, where, shape }) => (
              <figure key={src} style={{ "--ratio": (width / height).toFixed(4) } as CSSProperties}>
                <img src={src} width={width} height={height} loading="lazy" decoding="async" alt={`The ad at ${shape}: ${where}`} />
                <figcaption>{where} <span>{shape}</span></figcaption>
              </figure>
            ))}
          </div>
          <Points center items={["Five sizes in one download", "Variations to test against each other", "A link to send for sign-off first"]} />
        </div>
      </section>

      {/* Website */}
      <section className="mkt-section">
        <div className="mkt-container">
          <div className="deck-act deck-act-flip fade-up">
            <Words
              label="Website"
              title="A website that says what the deck says"
              body="One page, written from your slides, in the same colors and fonts. Change the words right on the page, then publish. We host it."
              points={["Fits a phone without you touching it", "Live on our address, or on your own domain", "Got a site already? Start from that instead"]}
            />
            <div className="deck-site">
              <div className="deck-browser">
                <div className="deck-browser-bar" aria-hidden="true"><i /><i /><i /><span>yourbusiness.com</span></div>
                <img src="/home/site-top.webp" width={800} height={488} loading="lazy" decoding="async" alt="The top of a one-page website for Brightwell Solar: Solar for your home, installed in weeks" />
              </div>
              <img className="deck-phone" src="/home/site-phone.webp" width={585} height={1170} loading="lazy" decoding="async" alt="The same website on a phone" />
            </div>
          </div>
        </div>
      </section>

      {/* Smaller jobs */}
      <section className="mkt-section" style={{ background: "var(--ds-bg-light)" }}>
        <div className="mkt-container">
          <div className="section-header fade-up" style={{ marginBottom: 44 }}>
            <div className="section-label"><span>From the same deck</span></div>
            <h2>The small jobs, too</h2>
          </div>
          <div className="features-grid fade-up">
            {SMALL_JOBS.map(({ color, title, body, icon }) => (
              <div key={title} className="feature-card">
                <div className={`feature-icon ${color}`}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When the deck changes */}
      <section className="mkt-section">
        <div className="mkt-container">
          <div className="deck-act fade-up">
            <Words
              label="Stays in step"
              title="Change the deck, and we tell you what's out of date"
              body="Update a number on a slide, and PitchBoost lists the posts and ads that still say the old one. Update them in one press, or leave them as they are. Anything else you edited stays put."
            />
            <div className="deck-changed" role="img" aria-label="The notice in PitchBoost: your deck changed, and a post and an ad made from it still say 34 days, which is now 31 days. Two buttons: update both, or keep them as they are.">
              <p className="deck-changed-title">Your deck changed</p>
              <p className="deck-changed-sub">2 things made from it still say what the deck used to.</p>
              <div className="deck-changed-thing">
                <strong>Q3 highlights</strong>
                <span>Social posts</span>
                <p><b>Card 2</b> · <s>34 days</s> is now <b>31 days</b> (from slide 2)</p>
              </div>
              <div className="deck-changed-thing">
                <strong>Solar, installed fast</strong>
                <span>Ad</span>
                <p><b>Headline</b> · <s>34 days</s> is now <b>31 days</b> (from slide 2)</p>
              </div>
              <div className="deck-changed-buttons">
                <span>Update all 2</span>
                <span>Keep them as they are</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mkt-section" style={{ background: "var(--ds-bg-light)" }}>
        <div className="mkt-container">
          <div className="section-header fade-up" style={{ marginBottom: 44 }}>
            <div className="section-label"><span>How it works</span></div>
            <h2>Three steps, one of which you&apos;ve probably done</h2>
          </div>
          <ol className="fade-up" style={{ listStyle: "none", padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 24, maxWidth: 1040, margin: "0 auto" }}>
            {STEPS.map(({ title, body }, i) => (
              <li key={title} style={{ background: "#fff", border: "1px solid var(--ds-border)", borderRadius: 14, padding: "28px 26px" }}>
                <div aria-hidden="true" style={{ width: 34, height: 34, borderRadius: 999, background: "#1F6B6B", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, marginBottom: 16 }}>{i + 1}</div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--ds-dark)", margin: "0 0 10px" }}>{title}</h3>
                <p style={{ color: "var(--ds-text-light)", lineHeight: 1.7, fontSize: "0.97rem", margin: 0 }}>{body}</p>
              </li>
            ))}
          </ol>
          <p className="fade-up" style={{ textAlign: "center", color: "var(--ds-text-light)", fontSize: "0.95rem", lineHeight: 1.7, maxWidth: 620, margin: "32px auto 0" }}>
            You can make and edit all of it on the free plan. Downloading posts and ads, and publishing a website, comes with <Link href="/pricing" style={{ color: "#1F6B6B", fontWeight: 600 }}>any paid plan</Link>.
          </p>
        </div>
      </section>

      <ToolFaq faqs={FAQS} />

      {/* Related */}
      <section className="mkt-section" style={{ background: "var(--ds-bg-light)" }}>
        <div className="mkt-container">
          <div className="section-header wide-header fade-up">
            <div className="section-label"><span>Keep exploring</span></div>
            <h2>What goes with it</h2>
          </div>
          <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, maxWidth: 1040, margin: "0 auto" }}>
            {RELATED.map(({ label, desc, href }) => (
              <Link key={label} href={href} style={{ textDecoration: "none" }}>
                <div style={{ background: "var(--ds-bg)", border: "1px solid var(--ds-border)", borderRadius: 14, padding: "20px 22px", height: "100%" }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "var(--ds-text-primary)", marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 14, color: "var(--ds-text-secondary)", lineHeight: 1.5 }}>{desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mkt-section cta-section">
        <div className="mkt-container">
          <div className="cta-box fade-up">
            <h2>Give your deck a second job</h2>
            <p>Start from a sentence, or upload the PowerPoint you already have. No credit card needed.</p>
            <a href={SIGNUP_URL} className="btn btn-primary btn-lg">Start Building Free</a>
          </div>
        </div>
      </section>
    </>
  );
}
