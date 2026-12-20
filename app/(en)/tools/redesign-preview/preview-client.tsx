"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.pitchboost.ai";
const PREVIEW_API = `${APP_URL}/api/public/redesign-preview`;
/** What the two slides were a preview of. */
const TOOL = "/tools/powerpoint-redesign";

interface SourceSlide { slideNumber: number; title: string | null; body: string; bullets: string[] }
interface Preview {
  id: string;
  status: "pending" | "ready" | "failed";
  sourceSlides: SourceSlide[];
  thumbnail: string | null;
  totalSlides: number;
  filename: string;
  error?: string | null;
}

/** A 1920x1080 slide page, scaled to whatever width it gets. */
function SlideFrame({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / 1920);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ position: "relative", width: "100%", minWidth: 0, maxWidth: "100%", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 12, border: "1px solid var(--ds-border)", background: "#0f1220" }}>
      <iframe
        src={src}
        title={label}
        loading="lazy"
        // Absolutely positioned so the 1920px intrinsic width never feeds the
        // grid's min-content size (which is how slide 1 rendered unscaled).
        style={{ position: "absolute", top: 0, left: 0, width: 1920, height: 1080, border: 0, transform: `scale(${scale})`, transformOrigin: "top left", pointerEvents: "none", display: "block" }}
      />
    </div>
  );
}

/** A two-slide preview somebody made before the tool did whole decks, by the id in its address. */
export default function PreviewClient() {
  const [preview, setPreview] = useState<Preview | null>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("id") ?? "";
    fetch(`${PREVIEW_API}?id=${encodeURIComponent(id)}`)
      .then((r) => r.json())
      .then((data: Preview) => (data.status === "ready" ? setPreview(data) : setGone(true)))
      .catch(() => setGone(true));
  }, []);

  if (!preview) {
    return (
      <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: "var(--ds-text-primary)" }}>{gone ? "This preview is no longer here" : "Opening your preview"}</h1>
        {gone && <Link href={TOOL} className="btn btn-primary btn-lg" style={{ marginTop: 20 }}>Redesign a PowerPoint, free</Link>}
      </div>
    );
  }

  const content = preview.sourceSlides[1];
  const slideUrl = (n: number) => `${APP_URL}/api/public/redesign-preview/${preview.id}/slide/${n}`;

  return (
    <div style={{ maxWidth: 1040, margin: "0 auto" }}>
      <div style={{ background: "var(--ds-bg)", border: "1px solid var(--ds-border)", borderRadius: 18, padding: "28px 24px" }}>
        <div style={{ fontSize: 13, color: "var(--ds-text-secondary)", marginBottom: 18 }}>
          {`${preview.filename} \u00b7 ${preview.totalSlides} slides \u00b7 two rebuilt as a preview`}
        </div>

        {/* slide 1: before (the file's own thumbnail when it has one) and after */}
        <div style={{ display: "grid", gridTemplateColumns: preview.thumbnail ? "repeat(auto-fit, minmax(300px, 1fr))" : "1fr", gap: 18, alignItems: "start" }}>
          {preview.thumbnail && (
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--ds-text-secondary)", marginBottom: 8 }}>Slide 1, as uploaded</div>
              <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 12, border: "1px solid var(--ds-border)", background: "#fff" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview.thumbnail} alt="Your first slide, as saved in the file" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
              </div>
            </div>
          )}
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "#1F6B6B", marginBottom: 8 }}>Slide 1, redesigned</div>
            <SlideFrame src={slideUrl(1)} label="Slide 1, redesigned" />
          </div>
        </div>

        {/* slide 2: what was on it, and after */}
        {content && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18, alignItems: "start", marginTop: 26 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--ds-text-secondary)", marginBottom: 8 }}>Slide {content.slideNumber}, what it said</div>
              <div style={{ border: "1px solid var(--ds-border)", borderRadius: 12, padding: "16px 18px", background: "var(--ds-bg-light)", fontSize: 14, color: "var(--ds-text-primary)", lineHeight: 1.6, maxHeight: 320, overflow: "auto" }}>
                {content.title && <div style={{ fontWeight: 700, marginBottom: 8 }}>{content.title}</div>}
                {content.bullets.length > 1 ? (
                  <ul style={{ margin: 0, paddingLeft: 18 }}>
                    {content.bullets.slice(0, 12).map((b, i) => <li key={i} style={{ marginBottom: 4 }}>{b}</li>)}
                  </ul>
                ) : (
                  <div style={{ whiteSpace: "pre-wrap" }}>{content.body.slice(0, 1200)}</div>
                )}
              </div>
              <p style={{ fontSize: 12.5, color: "var(--ds-text-secondary)", margin: "8px 0 0" }}>Every word and number carried over; only the design changed.</p>
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "#1F6B6B", marginBottom: 8 }}>Slide {content.slideNumber}, redesigned</div>
              <SlideFrame src={slideUrl(2)} label={`Slide ${content.slideNumber}, redesigned`} />
            </div>
          </div>
        )}

        <div style={{ marginTop: 28, padding: "22px 20px", borderRadius: 14, background: "linear-gradient(135deg, #12121f 0%, #1a1a2e 60%, #1F6B6B 100%)", color: "#fff", display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ minWidth: 240, flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>The tool does whole decks now</div>
            <div style={{ fontSize: 14, opacity: 0.8, lineHeight: 1.5 }}>Up to 10 slides, in your own colors, free and with no account. Drop the file again and get the rest.</div>
          </div>
          <Link href={TOOL} className="btn btn-primary btn-lg" style={{ whiteSpace: "nowrap" }}>Redesign the whole deck</Link>
        </div>
      </div>
    </div>
  );
}
