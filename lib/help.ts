/**
 * Help center articles (English source of truth).
 *
 * Why this exists: when someone asks ChatGPT or Perplexity "how do I redesign
 * a PowerPoint with AI", the answer cites help-center pages, because they are
 * short, literal and step-shaped. Every competitor that gets cited has one.
 * These pages are written to be quoted: the first paragraph is the answer,
 * the steps are real UI steps, the numbers are the product's real numbers.
 *
 * Spanish and Portuguese live in generated siblings (help.es.ts, help.pt.ts),
 * produced by the translation job in the app repo. Slugs match one to one so
 * hreflang works. Keep facts in sync with the app; if the app changes, the
 * article changes and `updated` moves.
 */

export type HelpCategory = "redesign" | "output" | "sharing" | "assistants" | "integrations" | "account";

export interface HelpArticle {
  slug: string;
  category: HelpCategory;
  title: string;
  metaDescription: string;
  /** The direct answer, first paragraph. Written to be quoted whole. */
  answer: string;
  /** A button under the answer that opens PitchBoost where the article is about it: its page in ChatGPT's or
   *  Claude's directory. `label` is what it says. */
  open?: { where: "chatgpt" | "claude"; label: string };
  /** Real UI steps. When present the page carries HowTo schema. */
  steps?: { title: string; body: string }[];
  sections?: { heading: string; paragraphs: string[] }[];
  faqs: { q: string; a: string }[];
  /** Slugs of related articles. */
  related: string[];
  /** ISO date the copy last changed (sitemap lastmod, dateModified). */
  updated: string;
}

export const HELP_ARTICLES: HelpArticle[] = [
  {
    slug: "redesign-a-powerpoint",
    category: "redesign",
    title: "How to redesign a PowerPoint with PitchBoost",
    metaDescription:
      "Upload a .pptx, point PitchBoost at your website, and get the deck back redesigned in your brand in a few minutes. Step by step, with what happens to your content.",
    answer:
      "To redesign a PowerPoint in PitchBoost, choose \"Redesign a deck\" after signing in, upload the .pptx or a PDF of the deck (up to 50 MB and 75 slides), enter your company website so it can pick up your logo and colors, and start the rebuild. The rebuilt deck arrives in about 2 to 5 minutes as a web deck you can edit, share as a link, download as PowerPoint or PDF, or open in Google Slides. Your slide content is kept; the layout, typography, spacing and brand are rebuilt.",
    steps: [
      {
        title: "Sign in and choose \"Redesign a deck\"",
        body: "Create a free account or sign in. A new account's first screen asks for the deck right away; after that, it is the \"Redesign a deck\" card on Home. If you arrived from a redesign page on this site, you land there automatically.",
      },
      {
        title: "Upload the .pptx or PDF",
        body: "Drop in the PowerPoint file, or a PDF of the deck, or click to browse. Files up to 50 MB and 75 slides are accepted. Keynote and Google Slides users export to .pptx first (one menu click in either app).",
      },
      {
        title: "Enter your company website",
        body: "PitchBoost scans it for about 15 seconds and captures your logo, brand colors, fonts and tone of voice. No website? Leave the box empty. If it picked the wrong logo, you can add the right one beside your finished first deck, and any time in the brand kit.",
      },
      {
        title: "Decide what to do with a long deck",
        body: "If the deck has more slides than your plan opens, PitchBoost still builds it and locks the extra slides until you unlock them, or you can choose to condense it to fit. Most decks under the limit skip this step.",
      },
      {
        title: "Start the rebuild and wait, or leave",
        body: "On Home, press the arrow in the prompt box; on a new account's first screen, press \"Make my deck\". The rebuild usually takes 2 to 5 minutes including a quality review. You can watch the slides land, or close the tab: PitchBoost emails you a link to the finished deck.",
      },
      {
        title: "Review, edit, share",
        body: "Open any slide in the editor to type on it, drag things around or ask the AI for a change, publish the deck as an unlisted link, or download it as PowerPoint or PDF or open it in Google Slides from the share screen.",
      },
    ],
    sections: [
      {
        heading: "What changes and what does not",
        paragraphs: [
          "The content of each slide is preserved: titles, body text, numbers, chart values and speaker-facing structure. What gets rebuilt is everything visual: layout, hierarchy, typography, color, spacing and imagery, all in the brand captured from your website.",
          "Dense slides are restructured rather than shrunk. A wall of bullets becomes a layout that matches its content (steps, a comparison, a grid). A fact check compares the rebuilt deck to your original.",
        ],
      },
      {
        heading: "Slide limits by plan",
        paragraphs: [
          "The free plan opens the first 10 slides of a deck, Starter up to 25 and Pro up to 60. A longer deck is still built (up to 20 slides on the free plan) with the extra slides locked, or it can be condensed to fit before the rebuild starts. The share screen shows which slides are locked and how to open them.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does it work with .ppt files?",
        a: "Upload .pptx. Open a legacy .ppt in PowerPoint and use Save As to convert it; nothing is lost.",
      },
      {
        q: "Can I redesign only some slides?",
        a: "The rebuild runs on the whole deck. Afterwards every slide is editable, and you can regenerate or restore individual slides in the editor.",
      },
      {
        q: "What does it cost?",
        a: "The free plan includes one AI deck a month, up to 10 slides, with a small PitchBoost badge, and its PowerPoint, PDF and Google Slides downloads are free. Starter is $7 a month for up to 25 slides and no badge; Pro is $29 a month for up to 60 slides and custom domains.",
      },
    ],
    related: ["google-slides-and-keynote", "slide-limits-by-plan", "download-powerpoint-or-pdf", "how-long-does-a-deck-take"],
    updated: "2026-12-28",
  },

  {
    slug: "google-slides-and-keynote",
    category: "redesign",
    title: "How to redesign Google Slides or Keynote decks",
    metaDescription:
      "PitchBoost reads PowerPoint and PDF files. Export your Google Slides or Keynote deck to PowerPoint in one step, upload it, and get it back redesigned in your brand.",
    answer:
      "PitchBoost accepts PowerPoint (.pptx) and PDF files, and both Google Slides and Keynote export to .pptx in one step with the text, images and charts intact. Export the file, upload it to PitchBoost, and the redesign works exactly as it does for a PowerPoint deck.",
    steps: [
      {
        title: "Google Slides: File > Download > Microsoft PowerPoint (.pptx)",
        body: "The download is a full copy of the deck. Speaker notes and charts come along; embedded videos do not.",
      },
      {
        title: "Keynote: File > Export To > PowerPoint",
        body: "Keep the default settings. Keynote converts its layouts and text to PowerPoint objects that PitchBoost can read.",
      },
      {
        title: "Upload the .pptx to PitchBoost",
        body: "Sign in, choose \"Redesign a deck\", and drop the exported file in. Then add your website so the rebuild uses your brand.",
      },
    ],
    sections: [
      {
        heading: "Going back to Google Slides or Keynote afterwards",
        paragraphs: [
          "On the share screen, the Google Slides row under Download puts an editable copy of the deck in your Google Drive, ready to open in Google Slides (the first time, Google asks you to allow it). For Keynote, download the editable PowerPoint: Keynote opens .pptx directly. Every word stays editable. The web deck link also works on its own, without any app.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will my Google Slides fonts survive?",
        a: "The redesign replaces the deck's fonts with your brand's typography, taken from your website, so the original fonts are not needed.",
      },
      {
        q: "Can I upload a PDF instead?",
        a: "Yes. Upload a PDF of the deck the same way: PitchBoost reads every page, including charts, tables and slides that are only pictures, and rebuilds it in your brand. A password-protected PDF has to be unlocked first.",
      },
    ],
    related: ["redesign-a-powerpoint", "download-powerpoint-or-pdf", "brand-from-your-website"],
    updated: "2026-11-10",
  },

  {
    slug: "slide-limits-by-plan",
    category: "redesign",
    title: "How many slides PitchBoost rebuilds on each plan",
    metaDescription:
      "Free opens the first 10 slides of a deck, Starter up to 25, Pro and Business up to 60. A longer deck is still built: the extra slides are locked until you unlock them.",
    answer:
      "The free plan opens the first 10 slides of a deck, Starter up to 25, and Pro and Business up to 60. A longer deck is still built, up to 20 slides on the free plan: the slides past your limit are finished but locked. They open with a plan, or with a one-time payment for that deck ($9 for decks up to 25 slides, $19 up to 60). If you would rather have a shorter deck, PitchBoost can condense it to fit your limit instead. The first 10 slides also download free, as a PowerPoint, PDF or Google Slides copy.",
    sections: [
      {
        heading: "The limits",
        paragraphs: [
          "Free: the first 10 slides of each deck are open, a deck can have up to 20 slides, one AI deck a month. Starter ($7 a month): up to 25 slides. Pro ($29 a month) and Business ($79 a month): up to 60 slides. The limit applies to the deck PitchBoost produces, not the file you upload; you can upload a 45-slide deck on any plan. The file itself can have up to 75 slides.",
        ],
      },
      {
        heading: "Locked slides, or a shorter deck",
        paragraphs: [
          "When a deck is over your limit, PitchBoost builds it anyway. The slides inside your limit are open; the rest are finished too, and shown blurred with a lock. The free link shows the open slides to anyone, and every slide from the moment you unlock. On the free plan the open slides also download free, as a PowerPoint, PDF or Google Slides copy with a small badge. You unlock the rest from the share screen, with a plan whose limit covers the deck or with a one-time payment for that deck, which also brings the download of the whole deck and removes the badge.",
          "Prefer a shorter deck? Before it builds you can choose to condense it to your limit instead. Condensing keeps the story and rewrites slides to fit, which suits a pitch: most strong pitch decks are 10 to 15 slides. Keep every slide when the deck is a sequence (a training module, a step-by-step process) where the order matters more than the length.",
        ],
      },
      {
        heading: "Very long decks",
        paragraphs: [
          "PitchBoost accepts PowerPoints of up to 75 slides and reads the first 60, so a 70-slide deck on Pro comes back as 60 slides at most. On the free plan a deck stops at 20 slides: from a longer file PitchBoost builds the first 20, or you upgrade first and it rebuilds up to your plan's limit. A file over 75 slides is turned away at upload with a note saying so. Split very long decks into modules and rebuild each one.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do locked slides open when I upgrade?",
        a: "Yes, at once: they are already built. A deck that was condensed, or cut at 20 slides on the free plan, is different: after upgrading, open the deal and run the rebuild again; the share screen has a button for it.",
      },
      {
        q: "Does the limit apply to new decks too?",
        a: "Yes. A deck built from a brief uses the same per-plan slide limit.",
      },
      {
        q: "Does a condensed deck count as a full deck?",
        a: "Yes. A rebuild is one AI deck, priced by its length: 100 credits up to 10 slides, plus 8 for each slide after that.",
      },
    ],
    related: ["redesign-a-powerpoint", "credits-and-plans", "download-powerpoint-or-pdf"],
    updated: "2026-12-22",
  },

  {
    slug: "download-powerpoint-or-pdf",
    category: "output",
    title: "How to download your deck as PowerPoint or PDF",
    metaDescription:
      "Download a deck as an editable PowerPoint, an exact-look PowerPoint, or a PDF, free up to 10 slides. Where the buttons are and which file to pick.",
    answer:
      "Open the deck's share screen and use the download buttons: \"Download PowerPoint\" gives you an exact-look .pptx where each slide is an image of the web deck, \"Editable PowerPoint\" gives you a .pptx that looks like the web deck, with every word as a real PowerPoint text box you can change, and \"PDF\" gives you one page per slide. On the free plan the first 10 slides of a deck download free, with a small PitchBoost badge on each one. Paid plans download the whole deck with no badge, and so does a one-time payment for one deck ($9 up to 25 slides, $19 up to 60).",
    steps: [
      {
        title: "Open the deck",
        body: "From your dashboard, open the deal and click the deck. The share screen shows the preview with the download and publish controls beside it.",
      },
      {
        title: "Pick the file you need",
        body: "Editable PowerPoint for anything you will keep working on. Exact-look PowerPoint when the deck must look identical to the web version on someone else's machine. PDF for email attachments and printing.",
      },
      {
        title: "Wait for the file",
        body: "The button shows \"Preparing\" while the file renders, usually a few seconds. The download starts automatically.",
      },
    ],
    sections: [
      {
        heading: "Editable versus exact-look",
        paragraphs: [
          "The editable PowerPoint looks like the web deck: every word is a real PowerPoint text box you can edit, move or restyle, and most boxes and panels are real shapes whose fill, outline and size you can change. The rest of each slide's design (photos, drawings and charts) comes in as a picture behind them. The file carries the deck's fonts inside it, so PowerPoint shows it the same on a computer that never had them. The exact-look file is pixel-identical because each slide is a single high-resolution image, which also means its text cannot be edited. When in doubt, take both; once a deck's downloads are unlocked, each file costs nothing extra.",
        ],
      },
      {
        heading: "The badge",
        paragraphs: [
          "On the free plan, every slide carries a small \"Powered by PitchBoost\" badge, including the live link. Starter ($7 a month) removes it from every deck and export, and you can also remove it from a single deck with a one-time $9 purchase from the share screen, which also opens every slide of a longer deck, downloads included.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I download a deck of more than 10 slides for free?",
        a: "Yes, its first 10 slides, as a PowerPoint, PDF or Google Slides copy with a small badge on each one. The whole deck comes with a paid plan, or with a one-time payment for that deck.",
      },
      {
        q: "Can I download without publishing?",
        a: "Yes. Downloads work on a private draft. Publishing only matters for the web link.",
      },
      {
        q: "Are the fonts embedded in the editable PowerPoint?",
        a: "Yes. The editable PowerPoint carries the deck's fonts inside the file, so it looks the same on a computer that does not have them installed. The exact-look file never needed them, because its slides are images.",
      },
      {
        q: "Is there a Google Slides export?",
        a: "Yes. On the share screen, the Google Slides row under Download puts an editable copy of the deck in your Google Drive, ready to open in Google Slides. It works like the PowerPoint and PDF downloads: the first 10 slides free, and a longer deck in full with a paid plan or a one-time payment.",
      },
    ],
    related: ["share-a-deck-link", "google-slides-and-keynote", "credits-and-plans"],
    updated: "2026-12-22",
  },

  {
    slug: "share-a-deck-link",
    category: "sharing",
    title: "How to share a deck as a link and see who opened it",
    metaDescription:
      "Every finished deck has an unlisted link. Send it to a prospect and get notified the moment they open it. What the link tracks, on every plan.",
    answer:
      "A finished deck is published for you: open its share screen and click \"Copy link\". The link is unlisted (anyone with it can view; nobody can find it otherwise). When a prospect opens the link, PitchBoost emails you. Every plan shows which slides each viewer read and for how long.",
    steps: [
      {
        title: "Copy the link",
        body: "When a deck finishes building, PitchBoost publishes it as an unlisted link. On the share screen click \"Copy link\". A deck you have made private shows \"Publish & copy link\" instead.",
      },
      {
        title: "Send the link, or add recipients",
        body: "Paste the link anywhere. For named tracking, add recipients on the deal: each one gets a private link so you know exactly who opened what.",
      },
      {
        title: "Watch the deal",
        body: "You get an email the moment the deck is opened. The deal page shows every visit, with time per slide and which slides were skipped.",
      },
      {
        title: "Take it offline when you want",
        body: "\"Make private\" on the share screen stops the link from working until you publish again.",
      },
    ],
    sections: [
      {
        heading: "The deal room",
        paragraphs: [
          "The link opens a page that holds the deck plus anything else you attached to the deal (a one-sheet, a Q&A). Viewers can ask a question from the page; it lands in your inbox with their email if they left one. A viewer sees the deck, never your notes or the rest of your account.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use my own domain for the link?",
        a: "Custom domains are included on Pro and Business. Free and Starter share links on app.pitchboost.ai.",
      },
      {
        q: "Do I need the viewer's email to track them?",
        a: "No. Every open is tracked on the link itself. Adding recipients gives each person their own link so the analytics are named.",
      },
      {
        q: "Does the link expire?",
        a: "No. It works until you make the deck private or delete the deal.",
      },
    ],
    related: ["download-powerpoint-or-pdf", "credits-and-plans", "redesign-a-powerpoint"],
    updated: "2026-11-25",
  },

  {
    slug: "connect-chatgpt",
    category: "assistants",
    title: "How to use PitchBoost in ChatGPT",
    metaDescription:
      "Add the PitchBoost plugin in ChatGPT, sign in once, then ask ChatGPT to redesign a deck you attach or build a new one. Works on free ChatGPT accounts. The exact steps.",
    answer:
      "PitchBoost is a plugin in ChatGPT's plugin directory, and it works on free ChatGPT accounts. Add it, sign in to PitchBoost once (a free account is enough), then talk to ChatGPT normally: attach a .pptx and say \"make this look professional\", or describe the presentation you need. ChatGPT sends the job to PitchBoost and replies with a link to the finished deck; open it in PitchBoost for the full preview and the PowerPoint and PDF downloads.",
    open: { where: "chatgpt", label: "Open PitchBoost in ChatGPT" },
    steps: [
      {
        title: "Add the PitchBoost plugin",
        body: "In ChatGPT, open the plugin directory, search for PitchBoost and add it. It is available on free ChatGPT accounts as well as paid plans.",
      },
      {
        title: "Sign in to PitchBoost",
        body: "The first time you use it, ChatGPT opens a PitchBoost sign-in window. Sign in or create a free account. You do this once; ChatGPT remembers the connection.",
      },
      {
        title: "Attach a deck and ask",
        body: "In a chat, attach your .pptx (Google Slides and Keynote export to .pptx in one step) and say what you want: \"redesign this in our brand\", \"make my class presentation look professional\", or describe a new deck from scratch. Redesigns use the brand saved in your PitchBoost account.",
      },
      {
        title: "Open the deck in PitchBoost",
        body: "A few minutes later ChatGPT replies with the link. Click Open the deck in PitchBoost to see the full preview, download the editable PowerPoint or a PDF, and share the tracked link.",
      },
    ],
    sections: [
      {
        heading: "What ChatGPT can do with PitchBoost",
        paragraphs: [
          "Rebuild a deck you attach, check whether a rebuild has finished, build a new deck from a brief, list your recent decks, get the link for one, and publish a draft. It can also make a sample deck before you sign in, with a badge, that you can claim later.",
          "It cannot change your plan, delete anything, or see decks outside your account. Rebuilds and new decks use the same monthly allowance as the app: one deck a month on the free plan, up to 10 slides.",
        ],
      },
      {
        heading: "If you would rather use the MCP address",
        paragraphs: [
          "The plugin runs on PitchBoost's MCP server. Developers who want to connect another MCP client by hand can use https://app.pitchboost.ai/api/mcp with an API key; the Claude article has the details.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does the plugin work on a free ChatGPT account?",
        a: "Yes. Add it from the plugin directory like any other plugin. A free PitchBoost account works too: one deck a month, and a deck of up to 10 slides downloads free as a PowerPoint or a PDF.",
      },
      {
        q: "Where does the rebuilt deck go?",
        a: "Into your PitchBoost account, under a deal named after the deck. The link ChatGPT gives you opens it directly; you can edit, download and share from there like any other deck.",
      },
      {
        q: "Is my deck content sent to PitchBoost?",
        a: "Yes, the slide content ChatGPT extracts is sent to PitchBoost to rebuild the deck, and stored in your account with the result. The privacy policy explains retention and deletion.",
      },
    ],
    related: ["connect-claude", "redesign-a-powerpoint", "credits-and-plans"],
    updated: "2026-12-22",
  },

  {
    slug: "connect-claude",
    category: "assistants",
    title: "How to use PitchBoost in Claude",
    metaDescription:
      "Add PitchBoost from Claude's connector directory, sign in, and ask Claude to redesign a deck or build a new one. The exact steps for claude.ai and Claude Code.",
    answer:
      "PitchBoost is in Claude's connector directory. Open its page there, click Connect, sign in to PitchBoost or create a free account, and then ask Claude to redesign a deck you attach or to build a new one. Claude sends the work to PitchBoost and returns the link to the finished deck. It works on every Claude plan, Free included.",
    open: { where: "claude", label: "Open PitchBoost in Claude" },
    steps: [
      {
        title: "Open PitchBoost in Claude's directory",
        body: "Go to claude.ai/directory/connectors/pitchboost, or search for PitchBoost in the connector directory from claude.ai/customize/connectors. On a Team or Enterprise plan, an Owner adds it once for everyone, under Organization settings, then Connectors. After that, each person only has to connect.",
      },
      {
        title: "Connect your account",
        body: "Click Connect (it can also say Add). A PitchBoost sign-in window opens; sign in or create a free account. Claude stays connected, and asks you to sign in again from time to time.",
      },
      {
        title: "Ask for a deck",
        body: "In a chat, click the + button and check that PitchBoost is on, under Connectors or Plugins. Attach a .pptx and say \"rebuild this in our brand\", or describe the prospect and the offer and ask for a pitch deck. Claude reports back with the link when it is ready.",
      },
    ],
    sections: [
      {
        heading: "Adding it by its address instead",
        paragraphs: [
          "If your Claude does not show the directory, add PitchBoost as a custom connector: at claude.ai/customize/connectors, click Add, then Add custom connector, paste https://app.pitchboost.ai/api/mcp as the URL and click Continue. Name it PitchBoost, leave the sign-in settings as Claude set them, and click Add. The Free plan allows one custom connector.",
        ],
      },
      {
        heading: "Claude Code and other MCP clients",
        paragraphs: [
          "In Claude Code, add it with the CLI (claude mcp add --transport http pitchboost https://app.pitchboost.ai/api/mcp), then run claude mcp login pitchboost and complete the sign-in in the browser window it opens.",
          "Any other client that speaks MCP over Streamable HTTP can use the same address with an API key. Create one in PitchBoost under Settings, then API keys, and have the client send it in an Authorization header: the word Bearer, a space, then the key.",
        ],
      },
      {
        heading: "What Claude can do with PitchBoost",
        paragraphs: [
          "Rebuild an uploaded deck, poll the rebuild until it is ready, build a new deck from a brief, list your recent decks, fetch one by id, and turn a private deck's share link back on. It works in your own PitchBoost account, so you sign in first; a free account is enough. Nothing it does is destructive, and it never changes your plan.",
          "A rebuild works from the text of your slides. Pictures in the file are not carried over, so add them back in the PitchBoost editor.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is PitchBoost in the Claude connector directory?",
        a: "Yes, since December 22, 2026. Its page is claude.ai/directory/connectors/pitchboost. Connectors from the directory work on every Claude plan, Free included.",
      },
      {
        q: "Does it use my credits?",
        a: "Yes, the same as the app: a rebuild or a new deck is 100 credits up to 10 slides, plus 8 for each slide after that. Listing and fetching decks is free. The free plan's credits cover one deck a month, and a deck of up to 10 slides downloads free as a PowerPoint or a PDF.",
      },
    ],
    related: ["connect-chatgpt", "redesign-a-powerpoint", "credits-and-plans"],
    updated: "2026-12-22",
  },

  {
    slug: "credits-and-plans",
    category: "account",
    title: "How credits and plans work",
    metaDescription:
      "Monthly credits on every plan: a deck of up to 10 slides costs 100, each slide past 10 adds 8. What each plan includes, what resets each month, and how to buy more.",
    answer:
      "Every PitchBoost plan includes a monthly credit allowance and every AI action has a fixed price: a deck (new or rebuilt) of up to 10 slides costs 100 credits, each slide past 10 adds 8 (4 on the new deck engine), an AI image is 10, a slide edit 10, a full-deck edit 50, a website scan 10 (on Free, your first scan costs nothing). Free includes 150 credits a month (one deck), Starter 300, Pro 1,500 and Business 4,400. Plan credits reset every month; credits bought in a top-up pack (paid plans) carry over. In the app you see the percentage of your allowance used, never a running dollar figure.",
    sections: [
      {
        heading: "The plans",
        paragraphs: [
          "Free: 150 credits a month, one deal, decks up to 10 slides with a small badge, a shareable live link with full viewer analytics and saved templates. The PowerPoint, PDF and Google Slides downloads are included, with the badge. No card required.",
          "Starter, $7 a month: more AI credits, 300 a month, unlimited deals, decks up to 25 slides, no badge anywhere, AI photos in your decks, PowerPoint, PDF and Google Slides downloads, top-up packs.",
          "Pro, $29 a month: even more AI credits, 1,500 a month, decks up to 60 slides, custom domains, API and MCP access.",
          "Business, $79 a month: our largest AI credit allowance, 4,400 a month, analytics export, and sending from your own domain.",
          "Full viewer analytics, saved templates and teammates are on every plan, Free included, at no charge per person. Everyone shares the workspace's AI credits.",
          "Annual billing is cheaper: Starter $70 a year (about $5.83 a month), Pro $24 and Business $66 a month when paid yearly.",
        ],
      },
      {
        heading: "What a deck costs",
        paragraphs: [
          "A deck is priced by its size, from this list, with no quote before it builds: up to 10 slides is 100 credits; each slide past 10 is 8 more (4 on the new deck engine in Settings); each AI image is 10. Attached documents are included up to about 10 pages of text, then add about 1 credit a page.",
          "When a deck starts, the credits for the size it is expected to be are set aside, and it settles to what it delivers: a deck that comes out shorter gives the difference back. A 24-slide deck is 212 credits; a 60-slide deck is 500. If you are short, the message says what the deck needs and what you have left.",
        ],
      },
      {
        heading: "Rollover and packs",
        paragraphs: [
          "Plan credits reset every month, on every plan, and unused ones don't carry over. Credits you buy in a pack do. Top-up packs of 200 ($5), 700 ($15) and 1,900 ($40) credits are available on paid plans and never expire while you are subscribed.",
        ],
      },
      {
        heading: "What is free",
        paragraphs: [
          "Fact checking, chart extraction, publishing, sharing, viewing analytics and downloading files never cost credits. Only AI generation does. On the Free plan, your first website scan is free too.",
        ],
      },
    ],
    faqs: [
      {
        q: "What happens when I run out?",
        a: "AI actions pause until the next period, or immediately after you buy a pack or upgrade. Everything already generated stays available; downloads and links keep working.",
      },
      {
        q: "How do I change or cancel my plan?",
        a: "In the app, open Settings and go to \"Plan & Billing\". Changes apply immediately; cancelling keeps the paid plan until the end of the period you already paid for.",
      },
      {
        q: "Can the AI make photos for my deck?",
        a: "Yes, on every paid plan. Ask for them when you describe the deck (\"with realistic photos of each climate\") and up to five go in, each made for its slide. In the editor, ask for one on the slide you are on. Your own pictures go in on every plan, Free included, and to show a real person, your office or your product they are the only way: an AI photo cannot.",
      },
      {
        q: "Can I remove the badge without a subscription?",
        a: "Yes. The share screen offers a one-time removal for that deck. Starter removes it from every deck.",
      },
    ],
    related: ["slide-limits-by-plan", "download-powerpoint-or-pdf", "share-a-deck-link"],
    updated: "2026-12-29",
  },

  {
    slug: "how-long-does-a-deck-take",
    category: "redesign",
    title: "How long a deck takes, and what to do while you wait",
    metaDescription:
      "A rebuild or a new deck usually takes 2 to 5 minutes including the quality review. You can close the tab: PitchBoost emails you a link when the deck is ready.",
    answer:
      "A rebuild or a new deck usually takes 2 to 5 minutes, including a quality review and fact check that run after the slides are drafted. You do not have to wait on the page: close the tab and PitchBoost emails you a link to the finished deck, with a preview and a PowerPoint download. The deck also appears in your dashboard as soon as it is done.",
    sections: [
      {
        heading: "What happens during those minutes",
        paragraphs: [
          "First PitchBoost reads your file and captured brand and drafts every slide; the first draft appears on screen within a minute or two. Then a reviser tightens layouts and copy, a critique pass checks the deck against your original for anything invented or dropped, and images are generated where the design calls for them. Longer decks and decks with many charts take longer.",
        ],
      },
      {
        heading: "If it seems stuck",
        paragraphs: [
          "Refresh the page; the progress screen resumes from the current state. If ten minutes pass with no draft, the rebuild failed and no credits are charged. Try again, and if it fails twice email support@pitchboost.ai with the deal link so we can look at the exact file.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will I get an email even on the free plan?",
        a: "Yes. Every account gets the deck-ready email, in the language the app was set to when the deck was created.",
      },
      {
        q: "Can I start another deck while one is generating?",
        a: "On paid plans, yes. The free plan includes one deal, so finish the first deck before starting another.",
      },
    ],
    related: ["redesign-a-powerpoint", "download-powerpoint-or-pdf", "share-a-deck-link"],
    updated: "2026-11-10",
  },

  {
    slug: "brand-from-your-website",
    category: "redesign",
    title: "How PitchBoost gets your brand, and how to change it",
    metaDescription:
      "PitchBoost captures your logo, colors, fonts and tone from your website in about 15 seconds. How to check it, replace the logo, and add product images.",
    answer:
      "PitchBoost takes your brand from your website: enter the address and a 15-second scan captures your logo, brand colors, fonts and tone of voice. Beside your finished first deck you can replace the logo, pick another color or add pictures, and the brand kit keeps your logo and colors for every deck after it. The redesign is built from that brand, not from a template, so the deck looks like your company rather than like a slide tool.",
    steps: [
      {
        title: "Enter your website",
        body: "Paste your homepage address into the box \"Your website\" on a new account's first screen. Later, the brand kit does it with \"Read it from our website\". PitchBoost fetches the page, reads your services and value proposition, and pulls colors, fonts and the logo.",
      },
      {
        title: "Check the captured brand",
        body: "The brand kit, under \"Brand & library\" in the menu, shows what was found. If the logo is wrong (a partner's badge, an icon instead of the wordmark), upload your own there as a PNG or SVG. On your first deck you can also do it right beside the finished slides, under \"Make it yours\".",
      },
      {
        title: "Add images if you have them",
        body: "Drop in product shots, headshots or screenshots. They are the biggest upgrade to how a deck looks. Anything that does not fit the generated layout is kept in the deal's brand assets for use in the editor.",
      },
    ],
    sections: [
      {
        heading: "No website yet",
        paragraphs: [
          "Leave the website box empty and say in a few words what your business does. PitchBoost picks a palette and typography that suit it, and you can upload a logo by hand.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I change the colors after the deck is generated?",
        a: "Yes, in the editor, per slide or for the whole deck. The next deck for the same company reuses the corrected brand.",
      },
      {
        q: "Does it copy text from my website into the deck?",
        a: "For a rebuild, no: the content comes from your uploaded slides. The website is used for brand and context. For a new deck built from a brief, your site's positioning informs the copy.",
      },
    ],
    related: ["redesign-a-powerpoint", "google-slides-and-keynote", "how-long-does-a-deck-take"],
    updated: "2026-12-28",
  },
  {
    "slug": "crm-workflow-decks",
    "category": "integrations",
    "title": "How to build decks from your CRM workflows",
    "metaDescription": "Install PitchBoost in your CRM, connect the PitchBoost account that pays for the decks, and add the Create PitchBoost deck step to any workflow. What lands on the contact, how the deck link flows into the next steps, and the two triggers.",
    "answer": "To build decks from your CRM workflows, install PitchBoost into the sub-account from the install link, connect the PitchBoost account that will pay for the decks on the page that opens, then add the step Create PitchBoost deck to any workflow. The step answers at once with the deck's link, the deck itself is finished in about two to four minutes, and the link is written to the contact's PitchBoost deck field and to a note. Two triggers, Deck ready and Deck viewed, start follow-up workflows.",
    "steps": [
      {
        "title": "Install PitchBoost in your CRM",
        "body": "Open the install link you were given (or the PitchBoost listing in your CRM's app marketplace), click Install, pick the sub-accounts, and allow the requested permissions. PitchBoost asks only for contacts, custom fields, opportunities, location details and workflow access."
      },
      {
        "title": "Connect the PitchBoost account that pays",
        "body": "After the install, a PitchBoost page opens and asks which PitchBoost account the decks are billed to. Sign in (a free account works) and click Connect. Decks made by any workflow in the installed accounts use that account's deck allowance."
      },
      {
        "title": "Check the PitchBoost page in the left menu",
        "body": "Inside the sub-account, the left menu now has a PitchBoost entry. It shows Connected with the account's name, lists the decks made from workflows, and has the Disconnect and Remove options."
      },
      {
        "title": "Add the step Create PitchBoost deck to a workflow",
        "body": "In the workflow builder, add an action, open the Apps tab and pick Create PitchBoost deck. Choose the deck kind (pitch deck or one-page sales sheet), write a short brief such as \"Lead with pricing\", and leave the prospect company and website fields mapped to the contact's company and website unless you want to override them."
      },
      {
        "title": "Use the deck link in the next steps",
        "body": "The step returns deck_url right away. Add it to the email, SMS or task that follows; the link opens a placeholder page while the deck builds and the finished deck when it is done. The step also returns status (building, not_linked or error) and deck_title, so a workflow can branch on a failed run."
      },
      {
        "title": "Start follow-ups from the two triggers",
        "body": "Create a workflow with the trigger Deck ready to send the deck when it is finished, and one with Deck viewed to follow up when the prospect opens it. Deck viewed fires at most once every ten minutes per deck."
      }
    ],
    "sections": [
      {
        "heading": "What lands on the contact",
        "paragraphs": [
          "When the build finishes, PitchBoost writes the deck's link to a custom field named PitchBoost deck (created on first use) and adds a note on the contact with the link and the deck's title. The deck is also listed on the PitchBoost page in the left menu.",
          "The deck is built from the contact's company name and website and from your brief. If the contact has no website, PitchBoost works from the company name and the brief alone, so a sentence about what you sell and who the contact is makes a real difference."
        ]
      },
      {
        "heading": "Billing and limits",
        "paragraphs": [
          "Decks are built and hosted by PitchBoost and billed to the PitchBoost account you connected: a free account includes one deck a month and paid plans add more. Your CRM may count workflow steps from installed apps as premium executions and bill them separately after its free allowance.",
          "If the step answers with status not_linked, nobody has connected a PitchBoost account to that sub-account or its agency yet: open the PitchBoost page in the left menu and click Connect."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can several sub-accounts share one PitchBoost account?",
        "a": "Yes. When the app is installed for the whole agency, every sub-account bills the agency's connected PitchBoost account unless that sub-account connects its own, which takes precedence."
      },
      {
        "q": "Does the deck change when the contact changes?",
        "a": "No. A deck is built once from the contact's details at the time the step runs. Run the step again to build a new deck; the field and note on the contact are updated to the newest one."
      },
      {
        "q": "What is the difference between Disconnect and Remove?",
        "a": "Disconnect keeps the app installed but detaches the PitchBoost account, so workflow steps answer not_linked until someone connects again. Remove uninstalls the app from the sub-account, and workflows that still contain its steps skip them."
      },
      {
        "q": "Can I download the decks?",
        "a": "Yes. Every deck opens in PitchBoost, where it can be edited and downloaded as PowerPoint, PDF or Google Slides like any other PitchBoost deck."
      }
    ],
    "related": [
      "share-a-deck-link",
      "download-powerpoint-or-pdf",
      "credits-and-plans"
    ],
    "updated": "2026-10-20"
  },
];

export const HELP_CATEGORY_ORDER: HelpCategory[] = ["redesign", "output", "sharing", "assistants", "integrations", "account"];

export function getHelpArticle(slug: string): HelpArticle | undefined {
  return HELP_ARTICLES.find((a) => a.slug === slug);
}

// ---- locale access (the other languages live in siblings: help.es.ts and so on)
import { HELP_ARTICLES_ES } from "./help.es";
import { HELP_ARTICLES_PT } from "./help.pt";
import { HELP_ARTICLES_FR } from "./help.fr";
import { HELP_ARTICLES_AR } from "./help.ar";
import { HELP_ARTICLES_DE } from "./help.de";
import type { Locale } from "./redesign-i18n";

/** Each language's articles, listed so that a language added to Locale has to say what it has (never English by default). */
const ARTICLES: Record<Locale, HelpArticle[]> = { en: HELP_ARTICLES, es: HELP_ARTICLES_ES, pt: HELP_ARTICLES_PT, fr: HELP_ARTICLES_FR, ar: HELP_ARTICLES_AR, de: HELP_ARTICLES_DE };

export function getHelpArticles(locale: Locale): HelpArticle[] {
  return ARTICLES[locale];
}
export function getHelpArticleFor(locale: Locale, slug: string): HelpArticle | undefined {
  return getHelpArticles(locale).find((a) => a.slug === slug);
}
