/**
 * Product changelog, newest first. Customer-facing changes only, in the
 * words a customer would use; internal refactors and admin tooling stay out.
 * One entry per shipped change or tight group of changes, dated the day it
 * reached production. Keep every line free of em dashes.
 */
export interface ChangelogEntry {
  date: string;
  title: string;
  body: string;
  area: "Redesign" | "Decks" | "Sharing" | "Email" | "Billing" | "Integrations" | "Languages" | "Site";
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2026-12-29",
    title: "AI photos in your decks, when you ask for them",
    body: "Ask for photos when you describe a deck, or ask the AI in the editor for one, and it makes them for the slides they belong on: up to five in a new deck, each in the shape of its place. They come with every paid plan. Your own pictures go in on every plan, and they are the way to show a real person, your office or your product.",
    area: "Decks",
  },
  {
    date: "2026-12-22",
    title: "The first 10 slides of a longer deck download free too",
    body: "On the free plan a deck of more than 10 slides used to give you no file at all. Now its first 10 slides download as a PowerPoint, a PDF or a Google Slides copy, with a small PitchBoost badge on each one. The whole deck comes with a plan or a one-time payment for that deck.",
    area: "Billing",
  },
  {
    date: "2026-12-22",
    title: "Keep this deck keeps the deck you are looking at",
    body: "Make a deck with the free presentation maker, press Keep this deck and sign up, and that same deck is in your account, ready to edit, share and download. It used to start a new one from your words. You can press it while the deck is still being written.",
    area: "Decks",
  },
  {
    date: "2026-12-22",
    title: "PitchBoost is in Claude's directory",
    body: "Open PitchBoost in Claude's connector directory, click Connect and sign in. Then attach a deck and ask for a redesign, or describe a new one, and the link comes back in the chat. It works on every Claude plan, Free included, and a free PitchBoost account is enough.",
    area: "Integrations",
  },
  {
    date: "2026-12-22",
    title: "The deck you make with no account is a better one",
    body: "The free presentation maker now draws your deck with the app's own layouts: a lesson looks like a lesson, a pitch like a pitch, and it is ready in about a minute. The box takes a whole brief, up to about 10,000 characters instead of 1,000. The same goes for the API that needs no key.",
    area: "Decks",
  },
  {
    date: "2026-12-22",
    title: "Big files and long requests get through",
    body: "A PowerPoint of up to 50 MB uploads in pieces and shows how far along it is, and a file that takes minutes to read is no longer cut off. In ChatGPT and Claude, a request can now be about 20,000 characters long.",
    area: "Redesign",
  },
  {
    date: "2026-12-20",
    title: "A whole PowerPoint redesigned, with no account",
    body: "The free redesign tool used to do two slides. Now it does the whole deck, up to 10 slides, in the colors, fonts and logo of your file or of your website. The new deck opens at a link you can share for 7 days; keep it in a free account to edit it and download the PowerPoint. In English, Spanish, Portuguese, French, German and Arabic.",
    area: "Redesign",
  },
  {
    date: "2026-12-20",
    title: "Free PowerPoint and PDF downloads, up to 10 slides",
    body: "A deck of up to 10 slides now downloads free as a PowerPoint, a PDF or a Google Slides file, with a small PitchBoost badge on each slide. Longer decks, and decks without the badge, come with a plan or a one-time payment for that deck.",
    area: "Billing",
  },
  {
    date: "2026-11-23",
    title: "Posts, ads and a website from one deck",
    body: "A finished deck can now become social posts for LinkedIn, Facebook and Instagram, an ad drawn at five sizes, a one-page website, and pictures of its slides, numbers and quotes, all in the deck's look. They are on the deck's share screen, under Make more from this deck. Downloading posts and ads, and publishing a website, comes with a plan.",
    area: "Decks",
  },
  {
    date: "2026-11-23",
    title: "More credits on Pro and Business",
    body: "Pro now comes with 1,500 credits a month and Business with 4,400, at the same prices.",
    area: "Billing",
  },
  {
    date: "2026-11-19",
    title: "Seven free tools, no account",
    body: "Free generators on the website for a pitch deck, a sales pitch, a proposal, a QBR and a board deck, plus text to presentation and PDF to presentation. Type a few lines and a deck appears at a link. In English, Spanish, Portuguese, French and Arabic.",
    area: "Site",
  },
  {
    date: "2026-11-19",
    title: "The editable PowerPoint carries its fonts",
    body: "The editable PowerPoint now holds the deck's fonts inside the file, so it opens looking the same on a computer that never had them. Right-to-left paragraphs read right to left there too.",
    area: "Decks",
  },
  {
    date: "2026-11-19",
    title: "Drag a corner to resize",
    body: "Click a picture or a box and drag one of its corners to make it bigger or smaller. The plus and minus keys do it too.",
    area: "Decks",
  },
  {
    date: "2026-11-19",
    title: "A whole-deck change that was not done costs nothing",
    body: "After a change across the whole deck, the AI looks at the slides. If the change is not there it tries once more for free, and if it still is not there your credits come back. Asking to go back puts the earlier version back exactly.",
    area: "Decks",
  },
  {
    date: "2026-11-19",
    title: "Thank-yous are free",
    body: "Typing \"thanks\" or \"excellent\" to the AI no longer uses a credit. And when the words you want changed are on another slide, it tells you the cheapest way to change them.",
    area: "Decks",
  },
  {
    date: "2026-11-18",
    title: "A new deck opens one slide at a time",
    body: "When a deck finishes you see it first, one slide at a time at full size, before the share screen.",
    area: "Decks",
  },
  {
    date: "2026-11-18",
    title: "A PDF brings its pictures",
    body: "Turn a PDF into a deck and the pictures in it come along, ready to place on the slides.",
    area: "Decks",
  },
  {
    date: "2026-11-07",
    title: "AI edits change what you asked and leave the rest alone",
    body: "The AI now names the exact pieces it's changing instead of rewriting the slide, on one slide or across the whole deck, so sizes, fonts and wording you didn't mention stay put. Moving a slide keeps it exactly as it was, \"put it back\" brings back the real earlier version, and whole-deck edits are about three times faster.",
    area: "Decks",
  },
  {
    date: "2026-11-06",
    title: "Drag anything on a slide",
    body: "Move a card, a picture or a block of text with the mouse. Edges and centres line up as you go, the arrow keys nudge it, and handouts work the same way.",
    area: "Decks",
  },
  {
    date: "2026-11-06",
    title: "The AI checks its work before it tells you it's done",
    body: "After an edit it looks at the real slide, before and after, and only tells you what it can see. If it missed, it tries again for free. If it still misses, it says so and you aren't charged.",
    area: "Decks",
  },
  {
    date: "2026-11-06",
    title: "Plan credits start fresh every month",
    body: "Your plan's credits now reset at each renewal, and unused ones don't carry over. Credits you buy in a pack do.",
    area: "Billing",
  },
  {
    date: "2026-11-05",
    title: "Full analytics and saved templates, on every plan",
    body: "Time per slide, drop-off, repeat visits and your Template Library are now on every plan, Free included. Nobody has to upgrade to find out which slides got read.",
    area: "Sharing",
  },
  {
    date: "2026-11-05",
    title: "Your team, on every plan",
    body: "Any plan can now invite teammates, Free included, at no charge per person. Everyone shares the workspace's AI credits. And if you move to a lower plan, we show you what it changes on your account before anything happens.",
    area: "Billing",
  },
  {
    date: "2026-10-28",
    title: "Type straight onto your slides",
    body: "The editor is rebuilt. Click any words on a slide and type, or click a picture to swap it from your deal, the image library or an upload. Everything saves as you go, Undo takes back any change (the AI's included), and the AI sits beside the slide while you work.",
    area: "Decks",
  },
  {
    date: "2026-10-28",
    title: "Searchable PDFs, and speaker notes in every PowerPoint",
    body: "Downloaded PDFs now carry the slide text, so you can select, copy and search it. The exact-look PowerPoint has your speaker notes too, and the two PowerPoints download under different names.",
    area: "Decks",
  },
  {
    date: "2026-10-27",
    title: "An editable PowerPoint that looks like your deck",
    body: "Editable PowerPoint now keeps the deck's own design, pictures and logos, with every word as real PowerPoint text you can change, in the deck's fonts, sizes and colors.",
    area: "Decks",
  },
  {
    date: "2026-10-27",
    title: "One place to share or download",
    body: "A deck's share screen shows the deck on the left and one panel on the right for the link and every download, with Edit deck at the top.",
    area: "Sharing",
  },
  {
    date: "2026-10-26",
    title: "Present from PitchBoost, with a presenter view",
    body: "Present opens the deck full window, one slide at a time. Presenter view opens a second window with the next slide, your speaker notes, a clock and a timer, and both windows stay on the same slide.",
    area: "Decks",
  },
  {
    date: "2026-10-26",
    title: "Check the outline before the deck is built",
    body: "Before a deck is built from a written brief, PitchBoost shows the slide-by-slide plan. Edit titles and points, reorder, add or remove slides, or ask for a revision, then build exactly that plan. Or skip it.",
    area: "Decks",
  },
  {
    date: "2026-10-26",
    title: "An AI chat beside the deck",
    body: "Ask for a change to the slide you're on or to the whole deck in one running conversation. Changes save themselves with Undo, questions get answers without changing anything, and you see the cost before you send.",
    area: "Decks",
  },
  {
    date: "2026-10-23",
    title: "Long PDFs read to the end",
    body: "Attach a long PDF, like a thesis or an annual report, and PitchBoost reads up to 120 pages, condensing each part and keeping every number, instead of stopping at page 40.",
    area: "Decks",
  },
  {
    date: "2026-10-23",
    title: "Make a presentation free, with no account",
    body: "On pitchboost.ai, type what your presentation is about and get a designed deck in about two minutes, free and with no sign-up.",
    area: "Site",
  },
  {
    date: "2026-10-22",
    title: "Presentations for every purpose",
    body: "PitchBoost now shapes a deck for its job: lessons end on takeaways and questions, reports lead with the result, talks build to a point, and only pitches end on an ask.",
    area: "Decks",
  },
  {
    date: "2026-10-22",
    title: "No PitchBoost credit on decks you paid for",
    body: "Decks on a paid plan, or bought once, carry no PitchBoost badge or credit line anywhere: the link, the downloads and Google Slides.",
    area: "Billing",
  },
  {
    date: "2026-10-21",
    title: "Right-to-left downloads",
    body: "Arabic, Hebrew, Persian and Urdu decks now download right to left in PowerPoint, the editable PowerPoint and Google Slides.",
    area: "Languages",
  },
  {
    date: "2026-10-20",
    title: "Starter at $7, and free links",
    body: "Starter is now $7 a month, for decks up to 25 slides, and every deck's link stays free to share and present. From this date the PowerPoint, PDF and Google Slides files came with a plan or $9 once for a single deck. That changed on December 20, 2026: a deck of up to 10 slides now downloads free on every plan. Accounts created before Oct 20 keep all their downloads.",
    area: "Billing",
  },
  {
    date: "2026-10-09",
    title: "Open any deck in Google Slides",
    body: "Open in Google Slides puts an editable copy of the deck in your own Google Drive and opens it there.",
    area: "Integrations",
  },
  {
    date: "2026-10-06",
    title: "Redesign a PDF, and \"Make it look like this\"",
    body: "Upload a deck saved as a PDF and PitchBoost rebuilds it like a PowerPoint, and a PDF attached for context is now read. \"Make it look like this\" takes a picture of a look you like (a slide, a website, a brand board) and builds the deck in its colors, fonts and layout.",
    area: "Decks",
  },
  {
    date: "2026-09-30",
    title: "Finish one deck for $13, no subscription",
    body: "If your upload is longer than the free plan builds, you can now finish that one deck with a one-time payment: every slide rebuilt, no PitchBoost badge, and 100 credits for edits ($13 up to 50 slides, $25 up to 60). The free choice comes first: condense to 10 slides and build. Starter now rebuilds decks up to 50 slides.",
    area: "Billing",
  },
  {
    date: "2026-09-30",
    title: "PitchBoost is in ChatGPT's plugin directory",
    body: "Add the PitchBoost plugin in ChatGPT, on a free account or a paid one, attach a .pptx and ask for a redesign, or describe a new deck. ChatGPT replies with the link; open it in PitchBoost for the full preview and the PowerPoint and PDF downloads.",
    area: "Integrations",
  },
  {
    date: "2026-09-17",
    title: "Help center in English, Spanish and Portuguese",
    body: "Ten short articles with real steps: redesigning a PowerPoint, Google Slides and Keynote, slide limits by plan, downloads, share links, connecting to ChatGPT and Claude, credits, how long a deck takes, and how your brand is captured.",
    area: "Site",
  },
  {
    date: "2026-09-16",
    title: "Emails in your language, with the deck up front",
    body: "Account emails now arrive in the language your dashboard is set to (English, Spanish, Portuguese). The deck-ready email leads with a picture of the title slide, an Open link and a PowerPoint download.",
    area: "Email",
  },
  {
    date: "2026-09-16",
    title: "Your uploaded slides fill the wait",
    body: "While a rebuild is drafting, the generating screen shows the slides you uploaded as small cards in your brand color, so the wait is not a blank screen.",
    area: "Redesign",
  },
  {
    date: "2026-09-16",
    title: "Custom domains on Pro",
    body: "Pro now includes custom domains for deck links, as the pricing page has said. Previously the setting was only enabled on Business.",
    area: "Billing",
  },
  {
    date: "2026-09-14",
    title: "Right-to-left decks and SmartArt",
    body: "Decks in Arabic, Hebrew, Persian and Urdu are laid out right to left. Text inside SmartArt diagrams is now read from uploaded PowerPoints instead of being dropped.",
    area: "Redesign",
  },
  {
    date: "2026-09-14",
    title: "A hard slide cap on every rebuild",
    body: "A rebuild never exceeds your plan's slide limit, including condensed rebuilds and the quality revision pass. The share screen says how many of your slides were kept and how to rebuild the rest.",
    area: "Redesign",
  },
  {
    date: "2026-09-12",
    title: "Rebuild a deck from ChatGPT or Claude",
    body: "The PitchBoost connector gained rebuild_deck, get_rebuild_status and publish_deck: attach a deck in ChatGPT or Claude, ask for it to be improved, and get the link when it is ready.",
    area: "Integrations",
  },
  {
    date: "2026-09-11",
    title: "Starter plan and the credit meter",
    body: "Starter is $9 a month: 800 credits, decks up to 25 slides, no PitchBoost badge, top-up packs. Every plan now shows a simple percentage of the monthly allowance instead of a running dollar figure.",
    area: "Billing",
  },
  {
    date: "2026-09-08",
    title: "Chart data carries into rebuilds",
    body: "Series and values inside PowerPoint charts are read with the slide text, so a data-heavy deck rebuilds with your real numbers and the fact check knows they are yours.",
    area: "Redesign",
  },
  {
    date: "2026-09-08",
    title: "Find and replace without the model",
    body: "Plain text replacements across a deck run instantly and cost no credits. Three AI edits a month are included on the free plan.",
    area: "Decks",
  },
  {
    date: "2026-09-08",
    title: "Local currency at checkout",
    body: "Stripe shows the price in your local currency at checkout.",
    area: "Billing",
  },
  {
    date: "2026-08-31",
    title: "Free deck evaluator",
    body: "Upload a deck and get a scored review of structure, clarity and design without an account.",
    area: "Site",
  },
  {
    date: "2026-08-24",
    title: "Unsourced numbers never ship",
    body: "The fact check now removes any quantitative claim that cannot be traced to your uploaded deck, your website or a cited source, and links each kept fact to where it came from. Keep, replace or drop each imported image before a rebuild.",
    area: "Decks",
  },
  {
    date: "2026-08-23",
    title: "Review-and-send screen in Spanish and Portuguese",
    body: "The screen where you review a deck, publish it and send it is now localized, with the rest of the dashboard.",
    area: "Languages",
  },
];
