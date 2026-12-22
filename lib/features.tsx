export interface FeatureMeta {
  slug: string;
  navLabel: string;
  shortDescription: string;
}

export interface FeatureGroup {
  label: string;
  slugs: string[];
}

export const FEATURES: FeatureMeta[] = [
  {
    slug: "ai-deck-builder",
    navLabel: "AI Deck Builder",
    shortDescription: "Make a presentation from a prompt: a lesson, a report, a talk or a pitch, in minutes",
  },
  {
    slug: "research-and-fact-checking",
    navLabel: "Research & Fact-Checking",
    shortDescription: "Live research with cited sources on the slide, and a fact audit before you send",
  },
  {
    slug: "upload-and-redesign",
    navLabel: "Upload & Redesign",
    shortDescription: "Polish and personalize your existing PPT or PPTX, and export it back as editable PowerPoint",
  },
  {
    slug: "bulk-rebuild",
    navLabel: "Bulk Rebuild",
    shortDescription: "Rebuild a folder of old PowerPoints in one run, and get editable .pptx files back",
  },
  {
    slug: "output-types",
    navLabel: "Output Types",
    shortDescription: "Presentations, pitch decks, one-sheets, buyer FAQs, and more",
  },
  {
    slug: "posts-ads-and-websites",
    navLabel: "Posts, Ads & Websites",
    shortDescription: "Turn a finished deck into social posts, ads, a one-page website, pictures and a one-pager",
  },
  {
    slug: "templates-and-slides",
    navLabel: "Templates & Saved Slides",
    shortDescription: "Build, save, and reuse your best decks and slides",
  },
  {
    slug: "brand-and-images",
    navLabel: "Brand & Image Library",
    shortDescription: "Keep your brand consistent across every deck",
  },
  {
    slug: "publishing-and-sharing",
    navLabel: "Publishing & Sharing",
    shortDescription: "Links, PDF, PPT export, custom domains, and privacy controls",
  },
  {
    slug: "viewer-analytics",
    navLabel: "Viewer Analytics",
    shortDescription: "Track who reads what, which slides land, and when they come back",
  },
  {
    slug: "team-and-permissions",
    navLabel: "Team & Permissions",
    shortDescription: "Roles, access levels, and unlimited team members",
  },
  {
    slug: "api-and-mcp",
    navLabel: "API & MCP",
    shortDescription: "Make presentations from ChatGPT, Claude or your own AI stack",
  },
];

/** Pages that belong in the Features menu but are not /features/[slug]
 *  pages. Rendered at the end of their group (desktop) and after the
 *  feature list (mobile). */
export const FEATURE_EXTRA_LINKS: { group: string; label: string; href: string }[] = [
  { group: "Build", label: "Works with ChatGPT", href: "/chatgpt" },
];

export const FEATURE_GROUPS: FeatureGroup[] = [
  { label: "Build", slugs: ["ai-deck-builder", "research-and-fact-checking", "upload-and-redesign", "bulk-rebuild", "output-types", "api-and-mcp"] },
  { label: "Brand & Content", slugs: ["posts-ads-and-websites", "templates-and-slides", "brand-and-images"] },
  { label: "Share & Scale", slugs: ["publishing-and-sharing", "viewer-analytics", "team-and-permissions"] },
];
