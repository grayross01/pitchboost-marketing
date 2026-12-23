import type { Metadata } from "next";
import Link from "next/link";
import { ChatGptPluginButton } from "@/components/marketing/chatgpt-plugin-button";
import { ClaudeDirectoryButton } from "@/components/marketing/claude-directory-button";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.pitchboost.ai";
const SIGNUP_URL = `${APP_URL}/signup`;

export const metadata: Metadata = {
  alternates: { canonical: "/features/api-and-mcp" },
  title: "API & MCP: Build Decks from ChatGPT, Claude or Your AI Stack",
  description:
    "Add PitchBoost in ChatGPT or Claude from their own directories, connect the MCP server to Cursor, or call the REST API. Designed decks in your brand, on a link.",
  openGraph: {
    title: "API & MCP: Build Decks from ChatGPT, Claude or Your AI Stack",
    description:
      "Add PitchBoost in ChatGPT or Claude from their own directories, connect the MCP server to Cursor, or call the REST API. Designed decks in your brand, on a link.",
  },
};

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, flexShrink: 0, color: "#1F6B6B" }}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

const BENEFITS = [
  {
    title: "Your brand, automatically applied",
    body: "Every deck generated through the API or MCP uses your team's brand kit, logo, colors, fonts, and design system. You get a finished presentation, not a raw file you have to clean up.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /><path d="M4.93 4.93a10 10 0 0 0 0 14.14" />
      </svg>
    ),
  },
  {
    title: "Shaped for what the deck is for",
    body: "Say what the deck is about and who will see it. A sales pitch, a report, a lesson and a talk are each built differently, in the language you asked in.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    title: "Shared across your whole team",
    body: "Decks generated via API or MCP land in your team workspace, visible to admins, trackable in analytics, and sharable from a single place. Not siloed to whoever triggered the generation.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Published with viewer analytics",
    body: "Every generated deck gets a shareable link with full tracking, who opened it, which slides they spent time on, and when they came back. You close the loop on every deck you send.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    title: "Refined on real decks",
    body: "PitchBoost's prompts, structure, and output formats have been refined on real pitch decks, proposals, and presentations. You get that experience in every deck your AI asks for, not a generic slide template.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: "A free account is enough in ChatGPT and Claude",
    body: "One AI deck a month, new or redesigned, and a deck of up to 10 slides downloads free as a PowerPoint or a PDF, with a small PitchBoost badge. API keys for your own tools come with Pro.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

const API_VS_MCP = [
  {
    label: "REST API",
    who: "Developers and integrations",
    description: "A standard REST API for triggering deck generation from any system that can make HTTP requests, CRMs, automation tools, internal apps, or outbound sequences.",
    bullets: [
      "Trigger personalized deck generation from any system",
      "Pass prospect context, deal notes, and output format",
      "Get back the deck's share link and its edit link",
      "Call it from HubSpot, Salesforce, Clay, or your own tooling",
      "Try it with no key and no account: one request makes a deck on a link that works for 7 days",
    ],
  },
  {
    label: "ChatGPT, Claude and MCP",
    who: "Assistants and AI-native workflows",
    description: "Add PitchBoost in ChatGPT or Claude from their own directories (free accounts included), or connect the MCP server to any MCP-compatible tool, and redesign or build decks through natural language.",
    bullets: [
      "In ChatGPT as a plugin, in Claude as a connector; in Cursor, Windsurf and other MCP tools via the MCP server",
      "Generate decks through plain language, no structured inputs",
      "Claude picks output format, structure, and content automatically",
      "Nothing to configure in ChatGPT or Claude: add it, sign in, and ask",
    ],
  },
];

const BULLETS = [
  "REST API for programmatic deck and proposal generation",
  "A ChatGPT plugin, a Claude connector, and an MCP server for other tools",
  "Pitch decks, proposals, one-sheets, and buyer FAQs",
  "Generated decks use your team's brand kit automatically",
  "A no-key endpoint to try it: POST /api/v1/decks/sample",
  "Returns shareable links with full viewer analytics",
  "Decks visible to your whole team in the shared workspace",
  "PowerPoint, PDF, and Google Slides downloads in PitchBoost",
];

const FAQS = [
  {
    q: "Is PitchBoost available in ChatGPT?",
    a: "Yes. PitchBoost is a plugin in ChatGPT's plugin directory, and it works on free ChatGPT accounts. Add it, sign in to PitchBoost once, then attach a .pptx and ask for a redesign, or describe a new deck. ChatGPT replies with the link; open it in PitchBoost for the full preview and downloads. The help center has the steps.",
  },
  {
    q: "Is PitchBoost in Claude's connector directory?",
    a: "Yes, since December 22, 2026. Open claude.ai/directory/connectors/pitchboost, click Connect, and sign in to PitchBoost or create a free account. It works on every Claude plan, Free included. The help center has the steps.",
  },
  {
    q: "Is it free to use from ChatGPT or Claude?",
    a: "Yes. A free PitchBoost account is enough: one AI deck a month, new or redesigned, up to 10 slides. Share it as a link or download it free as a PowerPoint, a PDF or a Google Slides copy, with a small PitchBoost badge. Longer decks take a paid plan or a one-time payment for that deck.",
  },
  {
    q: "Why use PitchBoost's API instead of just prompting Claude directly?",
    a: "When you prompt Claude directly, you get text or a rough slide structure. When you use PitchBoost through the API or MCP, you get a finished, branded deck, with your logo and your colors, published to a shareable link with viewer analytics. The AI handles content; PitchBoost handles everything that makes it look and function like a real sales asset.",
  },
  {
    q: "Do generated decks use my team's brand kit?",
    a: "Yes. Every deck made through the API or MCP uses the brand kit saved in your workspace: your logo, your colors, and your fonts. Templates and saved slides are for decks you build in the app.",
  },
  {
    q: "Can I see analytics on decks generated through the API?",
    a: "Yes. Every generated deck gets a shareable link with full viewer tracking, opens, time per slide, return visits. Decks also appear in your team workspace so admins can see performance across everything that's been sent.",
  },
  {
    q: "Can I build a pitch deck using Claude?",
    a: "Yes. Add PitchBoost from Claude's connector directory, then ask for the deck in the chat. Describe the prospect, the opportunity, and what you want to achieve; Claude calls PitchBoost and returns a finished, branded deck you can share right away.",
  },
  {
    q: "Can I generate a client proposal using Claude or another AI tool?",
    a: "Yes. Ask for a proposal, a pitch deck, a one-sheet, or a buyer FAQ. Tell Claude or ChatGPT which one you need, and it passes that on to PitchBoost.",
  },
  {
    q: "Is there a REST API for generating pitch decks programmatically?",
    a: "Yes. Send your brief to POST https://app.pitchboost.ai/api/v1/decks with an API key (Pro and Business plans), and the answer holds the deck's share link and edit link. To try it first, POST https://app.pitchboost.ai/api/v1/decks/sample takes the same prompt with no key and no account: the deck is ready in about half a minute, on a link that works for 7 days, three a day. The reference is at pitchboost.ai/openapi.json.",
  },
  {
    q: "Can I trigger pitch deck generation from my CRM or sales automation tool?",
    a: "Yes, via the REST API. Pass prospect data from your CRM, company name, industry, deal context, contact details, and the API returns a finished, branded deck link you can drop into your outreach or share directly with the prospect.",
  },
  {
    q: "What AI tools work with the PitchBoost MCP server?",
    a: "Any AI assistant or development tool that supports the Model Context Protocol. That includes ChatGPT, Claude, Claude Code, Cursor, and Windsurf.",
  },
  {
    q: "Do I need to be a developer to use the API or MCP?",
    a: "For the REST API, basic API familiarity is helpful. In ChatGPT and Claude there is nothing to configure: add PitchBoost from the directory, sign in, and ask for a deck.",
  },
  {
    q: "Can I use the API to automate personalized outbound pitch decks at scale?",
    a: "Yes. Call the API for each new prospect with the context from your CRM, and it makes a deck or a proposal for that company before the first call.",
  },
];

const RELATED = [
  { label: "AI Deck Builder", desc: "Build personalized decks in the app", href: "/features/ai-deck-builder" },
  { label: "Team & Permissions", desc: "Manage team access and shared libraries", href: "/features/team-and-permissions" },
  { label: "Brand & Image Library", desc: "The brand kit that powers every generated deck", href: "/features/brand-and-images" },
  { label: "Viewer Analytics", desc: "Track who reads what and when", href: "/features/viewer-analytics" },
];

export default function ApiAndMcpPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    dateModified: "2026-12-22",
    name: "API & MCP: Build Decks from ChatGPT, Claude or Your AI Stack",
    description:
      "Add PitchBoost in ChatGPT or Claude from their own directories, connect the MCP server to Cursor, or call the REST API. Designed decks in your brand, on a link.",
    url: "https://pitchboost.ai/features/api-and-mcp",
    publisher: { "@type": "Organization", name: "PitchBoost", url: "https://pitchboost.ai" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://pitchboost.ai" },
      { "@type": "ListItem", position: 2, name: "Features", item: "https://pitchboost.ai/#features" },
      { "@type": "ListItem", position: 3, name: "API & MCP", item: "https://pitchboost.ai/features/api-and-mcp" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section style={{ padding: "120px 0 80px", background: "var(--ds-bg-light)", textAlign: "center" }}>
        <div className="mkt-container">
          <div style={{ marginBottom: 20, display: "flex", justifyContent: "center" }}>
            <div className="section-label" style={{ gap: 6 }}>
              <Link href="/#features" style={{ color: "inherit", textDecoration: "none" }}>Features</Link>
              <span style={{ opacity: 0.4 }}>→</span>
              <span>API &amp; MCP</span>
            </div>
          </div>
          <h1 style={{ fontSize: "clamp(1.9rem, 3.8vw, 2.75rem)", fontWeight: 800, color: "var(--ds-dark)", maxWidth: 820, margin: "0 auto 20px", lineHeight: 1.15, fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
            Use Claude or your AI stack to build decks. Get a finished sales asset back.
          </h1>
          <p style={{ color: "var(--ds-text-light)", fontSize: "1.1rem", maxWidth: 640, margin: "0 auto 36px", lineHeight: 1.7 }}>
            You already know you can build a pitch deck with Claude. The question is what you get back. With PitchBoost, the answer is a finished deck in your brand, on a link you can send, in a workspace your team shares, with viewer analytics on every open.
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            <ClaudeDirectoryButton via="api_page">Add it to Claude</ClaudeDirectoryButton>
            <ChatGptPluginButton via="api_page">Add it to ChatGPT</ChatGptPluginButton>
            <a href={SIGNUP_URL} className="btn btn-ghost btn-lg">Get an API key</a>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, marginTop: 48, flexWrap: "wrap" }}>
            {["Your brand on every generated deck", "Free ChatGPT and Claude accounts included", "Analytics on every deck you send"].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "var(--ds-text-secondary)", fontWeight: 500 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#1F6B6B", display: "inline-block", flexShrink: 0 }} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mkt-section">
        <div className="mkt-container">
          <div className="section-header wide-header fade-up">
            <div className="section-label"><span>Why PitchBoost</span></div>
            <h2>What you get that a raw AI output doesn&apos;t</h2>
            <p>Generating slide content with an AI is the easy part. PitchBoost adds everything that makes the output worth sending.</p>
          </div>
          <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginTop: 48 }}>
            {BENEFITS.map(({ title, body, icon }) => (
              <div key={title} style={{ background: "var(--ds-bg-light)", border: "1px solid var(--ds-border)", borderRadius: 16, padding: "28px 28px" }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "linear-gradient(135deg, rgba(31,107,107,0.1), rgba(232,102,90,0.08))", display: "flex", alignItems: "center", justifyContent: "center", color: "#1F6B6B", marginBottom: 16 }}>
                  {icon}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--ds-text-primary)", marginBottom: 10 }}>{title}</h3>
                <p style={{ fontSize: 14, color: "var(--ds-text-secondary)", lineHeight: 1.65, margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API vs MCP */}
      <section className="mkt-section" style={{ background: "var(--ds-bg-light)" }}>
        <div className="mkt-container">
          <div className="section-header wide-header fade-up">
            <div className="section-label"><span>Two ways to connect</span></div>
            <h2>REST API or MCP server, pick what fits your workflow</h2>
            <p>Both give you a finished deck on a link. The difference is how you connect and who&apos;s using it.</p>
          </div>
          <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24, marginTop: 48 }}>
            {API_VS_MCP.map(({ label, who, description, bullets }) => (
              <div key={label} style={{ background: "var(--ds-bg)", border: "1px solid var(--ds-border)", borderRadius: 16, padding: "32px 32px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#1F6B6B", background: "rgba(31,107,107,0.08)", padding: "4px 14px", borderRadius: 100 }}>{label}</span>
                  <span style={{ fontSize: 13, color: "var(--ds-text-tertiary)" }}>{who}</span>
                </div>
                <p style={{ fontSize: 14, color: "var(--ds-text-secondary)", lineHeight: 1.65, margin: "0 0 20px" }}>{description}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {bullets.map((b) => (
                    <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <CheckIcon />
                      <span style={{ fontSize: 13, color: "var(--ds-text-secondary)", lineHeight: 1.5 }}>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="mkt-section">
        <div className="mkt-container">
          <div className="section-header wide-header fade-up">
            <div className="section-label"><span>What&apos;s included</span></div>
            <h2>Everything in the API and MCP server</h2>
          </div>
          <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, marginTop: 40, maxWidth: 800, margin: "40px auto 0" }}>
            {BULLETS.map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 12, background: "var(--ds-bg-light)", border: "1px solid var(--ds-border)", borderRadius: 12, padding: "16px 20px" }}>
                <CheckIcon />
                <span style={{ fontSize: 14, color: "var(--ds-text-primary)", lineHeight: 1.6 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mkt-section" style={{ background: "var(--ds-bg-light)" }}>
        <div className="mkt-container">
          <div className="section-header wide-header fade-up">
            <div className="section-label"><span>FAQ</span></div>
            <h2>Common questions about the PitchBoost API and MCP server</h2>
          </div>
          <div className="fade-up" style={{ maxWidth: 760, margin: "48px auto 0", display: "flex", flexDirection: "column", gap: 16 }}>
            {FAQS.map(({ q, a }) => (
              <div key={q} style={{ background: "var(--ds-bg)", border: "1px solid var(--ds-border)", borderRadius: 14, padding: "24px 28px" }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--ds-text-primary)", marginBottom: 10 }}>{q}</h3>
                <p style={{ fontSize: 14, color: "var(--ds-text-secondary)", lineHeight: 1.7, margin: 0 }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="mkt-section">
        <div className="mkt-container">
          <div className="section-header wide-header fade-up">
            <div className="section-label"><span>Keep exploring</span></div>
            <h2>More ways PitchBoost helps you win</h2>
          </div>
          <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginTop: 40, maxWidth: 860, margin: "40px auto 0" }}>
            {RELATED.map(({ label, desc, href }) => (
              <Link key={label} href={href} style={{ textDecoration: "none" }}>
                <div style={{ background: "var(--ds-bg-light)", border: "1px solid var(--ds-border)", borderRadius: 14, padding: "20px 22px" }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ds-text-primary)", marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 13, color: "var(--ds-text-secondary)", lineHeight: 1.5 }}>{desc}</div>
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
            <h2>Your AI stack, with a real pitch deck at the end.</h2>
            <p>Get API access and connect PitchBoost to Claude, your CRM, or your own AI tooling.</p>
            <a href={SIGNUP_URL} className="btn btn-primary btn-lg">Get API Access</a>
          </div>
        </div>
      </section>
    </>
  );
}
