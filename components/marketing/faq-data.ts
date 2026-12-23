/**
 * Homepage FAQ content, in a plain (non-"use client") module so it can be
 * imported by both the client FAQ accordion and the server homepage (which
 * emits the FAQPage JSON-LD from it). Importing a value out of a "use client"
 * module into a server component yields a client reference, not the data, so
 * the shared array has to live here.
 */
export const FAQS = [
  {
    q: "How does PitchBoost use AI to create decks?",
    a: "You say what the presentation is for and who will see it (a class, a board, a conference, a prospect) and add any notes, numbers or documents you have. PitchBoost writes and designs a complete, branded deck shaped for that purpose: a lesson ends on takeaways and questions, a report on the decision needed, a pitch on a clear next step. You can edit every slide afterward.",
  },
  {
    q: "Can I upload my existing PowerPoint?",
    a: "Yes. Upload a .pptx up to 50 MB and PitchBoost rebuilds every slide in your brand, keeping your content and numbers. PDF decks work the same way, and Google Slides and Keynote decks work too: export them to .pptx first. You get the result back as a shareable link, a PDF, and an editable PowerPoint.",
  },
  {
    q: "Can I use my own branding?",
    a: "Yes. Point PitchBoost at your website (or your school's or company's) and it picks up the logo, colors and fonts, or set them yourself. Every deck uses that identity automatically.",
  },
  {
    q: "What format are the decks?",
    a: "Every deck comes as a link you can share, which shows you when it's opened and which slides got read, plus a PDF, an editable PowerPoint and a copy in Google Slides.",
  },
  {
    q: "How is pricing calculated?",
    a: "Each plan includes a monthly AI budget that resets automatically. The budget covers deck generation and AI-powered edits. If you need more, you can purchase top-up credit packs at any time.",
  },
  {
    q: "Can I track who views my deck?",
    a: "Yes. Every plan includes analytics, so you can see who opened your deck, which slides they viewed, and how long they spent on each one.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes. The Free plan includes one AI-generated deck a month, up to 10 slides, to share as a link or download as a PowerPoint or PDF with a small PitchBoost badge, plus full viewer analytics. No card needed.",
  },
  {
    q: "Can I build decks from Claude or my own tools?",
    a: "Yes. PitchBoost is in Claude's connector directory, and it has an MCP server and a REST API, so you can generate a finished, branded deck straight from Claude, Cursor, or your CRM and get back a shareable link with viewer analytics. See the API and MCP page for details.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. All paid plans are month-to-month (or annual with a discount). You can cancel at any time and your access continues through the end of your billing period.",
  },
];
