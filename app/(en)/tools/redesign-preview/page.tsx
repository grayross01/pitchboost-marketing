import type { Metadata } from "next";
import PreviewClient from "./preview-client";

/**
 * The two-slide redesign previews people made until Dec 2026 (?id=). The tool
 * does whole decks now, at /tools/powerpoint-redesign, and this address leads
 * there without an id (next.config.ts).
 */
export const metadata: Metadata = {
  title: "Your redesign preview",
  alternates: { canonical: "/tools/powerpoint-redesign" },
  robots: { index: false, follow: true },
};

export default function RedesignPreviewPage() {
  return (
    <section style={{ padding: "120px 0 80px", background: "var(--ds-bg-light)" }}>
      <div className="mkt-container">
        <PreviewClient />
      </div>
    </section>
  );
}
