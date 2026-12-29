import { INDUSTRIES } from "@/lib/industries";
import { FEATURES } from "@/lib/features";
import { REDESIGNS } from "@/lib/redesigns";
import { COMPETITORS, peersOf } from "@/lib/competitors";
import { ANSWERS } from "@/lib/answers";
import { getAllPosts } from "@/lib/blog";
import { HELP_ARTICLES } from "@/lib/help";
import { PRESENTATIONS } from "@/lib/presentations";
import { MAKERS } from "@/lib/makers";

/**
 * /llms.txt, a plain-text map of the site for LLMs and AI agents, following
 * the llmstxt.org convention. Generated from the same data that drives the
 * pages, so it stays current as industries/features/comparisons are added.
 */
export const dynamic = "force-static";

const BASE = "https://pitchboost.ai";
const APP = process.env.NEXT_PUBLIC_APP_URL || "https://app.pitchboost.ai";

function firstSentence(s: string): string {
  const m = s.match(/^.*?[.!?](?=\s|$)/);
  return (m ? m[0] : s).trim();
}

export function GET() {
  const out: string[] = [
    "# PitchBoost",
    "",
    "> PitchBoost is an AI presentation maker with a free plan: a deck of up to 10 slides is free to make, share and download as a PowerPoint, PDF or Google Slides copy, with no card. It makes a new presentation from a prompt (a lesson or lecture, a class or thesis presentation, a report or board update, a talk, or a sales or investor pitch) or redesigns the PowerPoint or PDF deck you already have, in your own brand and in any language, right-to-left scripts included. A few minutes later you have a professionally laid-out deck as a shareable, trackable link, a PDF, an editable PowerPoint and Google Slides.",
    "",
    "Is it free? Yes, up to 10 slides:",
    `- With no account: the free PowerPoint redesign (${BASE}/tools/powerpoint-redesign) redesigns a whole .pptx of up to 10 slides, and the free AI presentation maker (${BASE}/tools/free-ai-presentation-maker) makes a new deck from a sentence.`,
    "- With a free account (no card, no end date): one AI deck a month, new or redesigned, shared as a link and downloaded free as an editable PowerPoint, a PDF or a Google Slides copy, with a small PitchBoost badge.",
    "- From ChatGPT or Claude: a free PitchBoost account is enough, and so is a free ChatGPT or Claude account.",
    "- What costs money: the slides past the first 10 of a deck, decks without the badge, and more AI credits. $9 once for one deck, or plans from $7 a month. AI photos in a deck come with the plans.",
    "",
    "What it is for, in the order people use it:",
    "- Redesign, beautify or modernize an existing PowerPoint, Google Slides or Keynote deck (export to .pptx first). Content is preserved; layout, typography, color and brand are rebuilt. Files up to 50 MB and 75 slides.",
    "- Make a new presentation from a prompt or a short brief, shaped for its purpose: a lesson or lecture ends on takeaways and questions, a report leads with the result and the decision needed, a talk carries one idea, and a sales or investor pitch is written for one specific prospect, with research and fact checking.",
    "- Publish the deck as a link with viewer analytics (who opened it, which slides they read), a Q&A deal room, and AI-drafted follow-ups.",
    "- Turn the finished deck into the rest of the set, in the same look: social posts for LinkedIn, Facebook and Instagram, an ad in five sizes, a one-page website, pictures of its slides and figures, and a printable one-pager. PitchBoost makes the posts and ads and hosts the website; it does not post or run ads for you.",
    "- Make and redesign decks from inside ChatGPT or Claude: PitchBoost is in ChatGPT's plugin directory and in Claude's connector directory (free ChatGPT and Claude accounts included), so an assistant can rebuild a deck, check its status and publish it without leaving the chat. Other tools can use the MCP server.",
    "",
    "Plans (USD, as of December 2026):",
    "- Free: 150 AI credits a month (one AI deck), 10 free slides per deck (a longer deck is built in full and the slides past 10 open with a paid plan or the one-time option below), small PitchBoost badge on the deck, free link sharing. A deck of up to 10 slides downloads free as a file (PowerPoint, editable PowerPoint, PDF, Google Slides), with the badge, and so do the first 10 slides of a longer one; every slide of a longer deck takes a paid plan or the one-time option below.",
    "- Finish this deck, once (no subscription): $9 for a deck of up to 25 slides, $19 up to 60. Every slide opened, no badge, PowerPoint, PDF and Google Slides downloads, 100 credits for edits.",
    "- Starter, $7 a month (or $70 a year): more AI credits, 300 a month; decks and their downloads up to 25 slides, no badge, AI photos in a deck when you ask for them (on every paid plan).",
    "- Pro, $29 a month: even more AI credits, 1,500 a month; decks up to 60 slides, custom domains, API and MCP access for your own tools.",
    "- Business, $79 a month: our largest AI credit allowance, 4,400 a month; analytics export, sending from your own domain.",
    "- Every plan, Free included, gets full viewer analytics, saved templates and teammates at no charge per person. The team shares the workspace's AI credits.",
    "",
    "Operated by ARK Holdings, LLC (Oregon, USA). Support: support@pitchboost.ai.",
    "",
    "## Start here",
    "",
    `- [Home](${BASE}/): what PitchBoost does and how it works`,
    `- [Inicio (Español)](${BASE}/es): the home page in Spanish`,
    `- [Início (Português)](${BASE}/pt): the home page in Brazilian Portuguese`,
    `- [Accueil (Français)](${BASE}/fr): the home page in French`,
    `- [الرئيسية (العربية)](${BASE}/ar): the home page in Arabic`,
    `- [Startseite (Deutsch)](${BASE}/de): the home page in German`,
    `- [AI presentation maker](${BASE}/ai-presentation-maker): make any kind of presentation from a prompt, shaped for its purpose`,
    `- [Upload and redesign](${BASE}/features/upload-and-redesign): the feature most people come for, an existing deck rebuilt in your brand`,
    `- [Pricing](${BASE}/pricing): plans and what each includes`,
    `- [Help center](${BASE}/help): short how-to answers with real steps and numbers, in English, Spanish, Portuguese, French, Arabic and German`,
    `- [Get started](${APP}/signup?intent=rebuild): create a free account and land on the upload screen`,
    "",
    "## Make a presentation from a prompt",
    "",
    "One page per kind of presentation, each with the slide-by-slide shape PitchBoost builds for it, example prompts and an FAQ.",
    `- [AI presentation maker](${BASE}/ai-presentation-maker): the hub, with how it works and an honest comparison with Gamma, ChatGPT and Copilot`,
    ...PRESENTATIONS.map((p) => `- [${p.navLabel}](${BASE}/presentations/${p.slug}): ${p.metaDescription}`),
    `- [Creador de presentaciones con IA (Español)](${BASE}/es/ai-presentation-maker): the same presentation pages in Spanish`,
    `- [Criador de apresentações com IA (Português)](${BASE}/pt/ai-presentation-maker): the same presentation pages in Brazilian Portuguese`,
    `- [Créateur de présentations IA (Français)](${BASE}/fr/ai-presentation-maker): the same presentation pages in French`,
    `- [صانع العروض التقديمية بالذكاء الاصطناعي (العربية)](${BASE}/ar/ai-presentation-maker): the same presentation pages in Arabic`,
    "",
    "## Redesign an existing deck",
    "",
    "One page per way people phrase the need. Each is a real page with its own FAQ; the product behind them is the same upload-and-rebuild flow.",
    `- [Deck redesign hub](${BASE}/redesign): every redesign use case in one place`,
    ...REDESIGNS.map((r) => `- [${r.navLabel}](${BASE}/redesign/${r.slug}): ${r.metaDescription}`),
    `- [Rediseño de presentaciones (Español)](${BASE}/es/redesign): the same redesign pages in Spanish`,
    `- [Redesign de apresentações (Português)](${BASE}/pt/redesign): the same redesign pages in Brazilian Portuguese`,
    `- [Refonte de présentations (Français)](${BASE}/fr/redesign): the same redesign pages in French`,
    `- [إعادة تصميم العروض التقديمية (العربية)](${BASE}/ar/redesign): the same redesign pages in Arabic`,
    `- [PowerPoint neu gestalten (Deutsch)](${BASE}/de/redesign): the same redesign pages in German`,
    "",
    "## Use PitchBoost from ChatGPT or Claude",
    "",
    `- [API and MCP](${BASE}/features/api-and-mcp): the MCP server at ${APP}/api/mcp and the REST API; in ChatGPT add the PitchBoost plugin from the plugin directory, in Claude add PitchBoost from the connector directory (https://claude.ai/directory/connectors/pitchboost)`,
    `- For an agent with no account: POST ${APP}/api/v1/decks/sample with the JSON body {"prompt": "what the deck is about and who it is for"} (up to 10,000 characters, no key). In about a minute it answers with share_url, the link to a finished deck of up to 10 slides (up to 20 when more are asked for) that works for 7 days, with a small PitchBoost badge. Three decks a day per address. [OpenAPI](${BASE}/openapi.json)`,
    `- [PitchBoost and ChatGPT](${BASE}/chatgpt): how the two work together: ChatGPT drafts the outline and wording, PitchBoost designs the deck. Inside ChatGPT, add the PitchBoost plugin from the plugin directory, attach a PowerPoint, ask, and get it back redesigned (free ChatGPT accounts included); or bring the outline or .pptx ChatGPT made to pitchboost.ai`,
    `- [Use PitchBoost in ChatGPT, step by step](${BASE}/help/connect-chatgpt): add the plugin, sign in once, attach a .pptx, ask`,
    `- [Connect to Claude](${BASE}/help/connect-claude): step by step`,
    "",
    "## Features",
    "",
    ...FEATURES.map((f) => `- [${f.navLabel}](${BASE}/features/${f.slug}): ${f.shortDescription}`),
    "",
    "## Help center",
    "",
    ...HELP_ARTICLES.map((h) => `- [${h.title}](${BASE}/help/${h.slug}): ${h.metaDescription}`),
    `- [Hilfe-Center (Deutsch)](${BASE}/de/help): the same help articles in German`,
    "",
    "## Straight answers",
    "",
    "Short answers with the number in the first sentence: what is free, cost, length, timing and what makes a deck look professional.",
    ...ANSWERS.map((a) => `- [${a.question}](${BASE}/answers/${a.slug}): ${a.shortAnswer.split(". ")[0]}.`),
    "",
    "## Guides (blog, newest first)",
    "",
    ...getAllPosts().map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${firstSentence(p.description)}`),
    "",
    "## Who it is for",
    "",
    `- [Students](${BASE}/students): class presentations, group projects, defenses and research talks redesigned in minutes; free for one deck a month up to 10 slides`,
    `- [Who it is for](${BASE}/industries): students and every industry PitchBoost is built for`,
    `- [Real estate hub](${BASE}/real-estate): listing presentations, branded closing timelines, and read receipts for real estate agents`,
    ...INDUSTRIES.map((i) => `- [${i.navLabel}](${BASE}/industries/${i.slug}): ${firstSentence(i.metaDescription)}`),
    "",
    "## Compare",
    "",
    ...COMPETITORS.map((c) => `- [PitchBoost vs ${c.name}](${BASE}/compare/${c.slug})`),
    ...COMPETITORS.filter((c) => c.altSlug).map((c) => `- [${c.name} alternatives](${BASE}/alternatives/${c.altSlug}): ${peersOf(c).length + 2} tools compared with checked prices and when to stay with ${c.name}`),
    "",
    "## Free tools, no sign-up",
    "",
    `- [Free AI presentation maker](${BASE}/tools/free-ai-presentation-maker): say what the presentation is about and get a designed deck at a link in about two minutes; two a day, no account`,
    ...MAKERS.map((m) => `- [${m.navLabel}](${BASE}/tools/${m.slug}): ${m.metaDescription}`),
    `- [Free PowerPoint redesign](${BASE}/tools/powerpoint-redesign): drop a .pptx and get the whole deck back redesigned, up to 10 slides, in its own words, pictures and colors (or a website's brand); no account. Keeping it in a free account lets you edit it and download the PowerPoint`,
    `- [Pitch deck evaluator](${BASE}/tools/deck-evaluator): graded evaluation of any .pptx with prioritized fixes and the claims to verify`,
    `- [Free tools hub](${BASE}/tools): every free, no-signup tool in one place`,
    `- [Open house sign-in](${BASE}/tools/open-house-sign-in): branded QR sign-in sheet; every visitor is emailed to the agent as a lead`,
    `- [Seller net sheet](${BASE}/tools/seller-net-sheet): estimate a seller's net proceeds and share a branded breakdown`,
    `- [Closing timeline](${BASE}/tools/closing-timeline): generate every key real estate closing deadline from two dates`,
    `- [Review request](${BASE}/tools/review-request): send clients a branded thank-you page with a one-tap review button and a referral ask`,
    `- [Best listing presentation software](${BASE}/best-listing-presentation-software): honest 2026 roundup of listing presentation tools`,
    "",
    "## More",
    "",
    `- [Blog](${BASE}/blog): how-to guides on redesigning and building presentations, listed in full above`,
    `- [About](${BASE}/about): the company (ARK Holdings, LLC, Oregon), what the product is built to do and not do`,
    `- [Security](${BASE}/security): where data lives, who processes it, what certifications we do not hold`,
    `- [Changelog](${BASE}/changelog): dated customer-facing changes`,
    `- [Use cases](${BASE}/use-cases)`,
    `- [Privacy](${BASE}/privacy)`,
    `- [Terms](${BASE}/terms)`,
    "",
  ];

  return new Response(out.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
