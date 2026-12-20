import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NOTE: previously used `output: "export"` for static HTML export.
  // Removed to allow server routes such as app/pitch-deck/[[...slug]], which
  // proxies the app's programmatic sample pages onto this domain.
  // The marketing site stays visually static — Next.js will server-render
  // the pages fresh on each request but the content hasn't changed.
  images: {
    unoptimized: true,
  },
  async redirects() {
    // Short, ad-friendly aliases for the comparison pages. The canonical pages
    // live at /compare/pitchboost-vs-<name>; these let /compare/<name> (the form
    // used in Google Ads and often guessed by people and LLMs) resolve to them.
    return [
      { source: "/compare/gamma", destination: "/compare/pitchboost-vs-gamma", permanent: true },
      { source: "/compare/beautiful-ai", destination: "/compare/pitchboost-vs-beautiful-ai", permanent: true },
      { source: "/compare/pitch", destination: "/compare/pitchboost-vs-pitch", permanent: true },
      { source: "/compare/tome", destination: "/compare/pitchboost-vs-tome", permanent: true },
      // The proxied /pitch-deck pages link to /signup and /login relatively;
      // those live on the app. Query strings (e.g. ?targetUrl=) carry over.
      { source: "/signup", destination: "https://app.pitchboost.ai/signup", permanent: false },
      { source: "/login", destination: "https://app.pitchboost.ai/login", permanent: false },
      // Old slug of the sales-deck post; Search Console still shows it.
      { source: "/blog/sales-deck-vs-pitch-deck-key-differences-and-when-to-use-each", destination: "/blog/sales-deck-vs-pitch-deck", permanent: true },
      // The two-slide preview became the whole redesign. A link to a preview
      // somebody made (?id=) still opens it.
      { source: "/tools/redesign-preview", missing: [{ type: "query", key: "id" }], destination: "/tools/powerpoint-redesign", permanent: true },
      // The research pages were taken down; their old addresses lead to the
      // nearest live page (anything else under /research to the home page).
      { source: "/research", destination: "/", permanent: true },
      { source: "/research/chatgpt-signups-september-2026", destination: "/chatgpt", permanent: true },
      { source: "/research/uploaded-decks-september-2026", destination: "/redesign/powerpoint-redesign", permanent: true },
      { source: "/research/:path*", destination: "/", permanent: true },
      // /es, /pt, /fr, /ar and /de are the home page in those languages
      // (app/(es)/es/page.tsx and its siblings). The first four redirected to
      // /<language>/redesign before those pages existed; a redirect for one
      // of them here would hide its page.
    ];
  },
  async headers() {
    return [
      {
        // Security headers for every page (the app sets its own). Framing is
        // limited through CSP frame-ancestors and X-Frame-Options, so the idea
        // board and the free preview tool cannot be framed on another site; the
        // other directives stop type sniffing, cross-site referrers and device
        // features nothing here uses. Only frame-ancestors is set through CSP,
        // so scripts, styles and images are untouched.
        source: "/(.*)",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
      {
        // RFC 8288 Link headers so agents can discover the API catalog + docs
        // from the homepage response.
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              '</.well-known/api-catalog>; rel="api-catalog", </features/api-and-mcp>; rel="service-doc", </openapi.json>; rel="service-desc"',
          },
        ],
      },
      {
        // RFC 9727: the API catalog must be served as a linkset.
        source: "/.well-known/api-catalog",
        headers: [{ key: "Content-Type", value: "application/linkset+json" }],
      },
    ];
  },
};

export default nextConfig;
