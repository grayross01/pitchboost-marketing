/* eslint-disable @next/next/no-img-element -- these pictures are pre-sized WebP files in /public, and the site serves images as they are */

/**
 * One deck and what was made from it: a post, an ad and a website, side by
 * side. Every picture is real PitchBoost output for the same made-up company
 * (public/home), and the figures on the slide in front, 412 installs and 34
 * days, are the ones the other three carry. On
 * /features/posts-ads-and-websites and the English home page; the styles are
 * in app/globals.css (.deck-set).
 */
export default function DeckSet({ eager = false }: { eager?: boolean }) {
  const loading = eager ? ("eager" as const) : ("lazy" as const);
  return (
    <div className="deck-set">
      <figure className="deck-set-deck">
        <div className="deck-set-stack">
          <img src="/home/deck-cover.webp" width={1000} height={563} loading={loading} decoding="async" alt="A deck's cover: Brightwell Solar, Q3 2026 Business Review" />
          <img src="/home/deck-highlights.webp" width={800} height={450} loading={loading} decoding="async" alt="A slide from the same deck: 412 residential installs, and an average install time of 34 days" />
        </div>
        <figcaption>Your deck</figcaption>
      </figure>
      <svg className="deck-set-arrow" aria-hidden="true" viewBox="0 0 48 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h40" /><path d="M34 3l9 9-9 9" />
      </svg>
      <div className="deck-set-pieces">
        <figure className="deck-set-post">
          <img src="/home/post-c1.webp" width={432} height={540} loading={loading} decoding="async" alt="A social post made from it: 412 residential installs, up 18% on Q2" />
          <figcaption>A post</figcaption>
        </figure>
        <figure className="deck-set-ad">
          <img src="/home/ad-square.webp" width={480} height={480} loading={loading} decoding="async" alt="An ad made from it: Solar installed in 34 days, not 41" />
          <figcaption>An ad</figcaption>
        </figure>
        <figure className="deck-set-site">
          <img src="/home/site-phone.webp" width={585} height={1170} loading={loading} decoding="async" alt="A website made from it, on a phone: Solar for your home, installed in weeks" />
          <figcaption>A website</figcaption>
        </figure>
      </div>
    </div>
  );
}
