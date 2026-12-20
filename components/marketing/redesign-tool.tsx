"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { fitPptx } from "@/lib/fit-pptx";
import { localeDir } from "@/lib/locale-dir";
import type { Locale } from "@/lib/locales";
import type { RedesignBoxStrings, RedesignError } from "@/lib/redesign-tool";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.pitchboost.ai";
const API = `${APP_URL}/api/public/redesign`;
/** What the app takes in one request (its own limit is a little above). */
const LIMIT = 4_300_000;
const PPTX = "application/vnd.openxmlformats-officedocument.presentationml.presentation";

/** What the app says about a redesign (lib/free-redesign RedesignState). */
interface Redesign {
  id: string;
  status: "building" | "ready" | "failed";
  stage: "reading" | "brand" | "writing" | "done";
  slideNow: number;
  slides: Array<{ n: number; title: string | null }>;
  totalSlides: number;
  filename: string;
  thumbnail: string | null;
  shareUrl: string;
  keepUrl: string;
}

type Phase = { kind: "idle" } | { kind: "working"; what: "shrinking" | "sending" } | { kind: "building"; deck: Redesign } | { kind: "ready"; deck: Redesign };

const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (all, key: string) => (key in values ? String(values[key]) : all));

/** The new deck's own page at 1280 by 720, scaled into its box. `embed` leaves out that page's own bar: the same button is under the box. */
function DeckFrame({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / 1280);
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return (
    <div ref={ref} dir="ltr" style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 14, border: "1px solid var(--ds-border)", background: "#fff" }}>
      <iframe src={`${src}?embed=1`} title={title} style={{ position: "absolute", top: 0, left: 0, width: 1280, height: 720, border: 0, transform: `scale(${scale})`, transformOrigin: "0 0" }} />
    </div>
  );
}

const label = { fontSize: 12, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--ds-text-light)", marginBottom: 8 } as const;

/**
 * The free redesign: a PowerPoint goes in, the whole deck comes back, with no
 * account. The app reads the file, answers with the deck's link at once, and
 * writes it while this box asks how far it has got. The address keeps the
 * redesign's id, so the page can be left and come back to.
 */
export default function RedesignTool({ locale, strings: s }: { locale: Locale; strings: RedesignBoxStrings }) {
  const [file, setFile] = useState<File | null>(null);
  const [website, setWebsite] = useState("");
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [error, setError] = useState<RedesignError | null>(null);
  const [over, setOver] = useState(false);
  const [copied, setCopied] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rtl = localeDir(locale) === "rtl";
  const tool = locale === "en" ? "powerpoint-redesign" : `${locale}/powerpoint-redesign`;

  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const address = (id: string | null) => {
    try {
      window.history.replaceState(null, "", id ? `?id=${id}` : window.location.pathname);
    } catch {}
  };
  const fail = useCallback((code: RedesignError) => {
    stop();
    address(null);
    setError(code);
    setPhase({ kind: "idle" });
  }, []);

  /** Asks how far it has got, every three seconds, until it is ready or has failed. A lost connection is asked again. */
  const follow = useCallback((id: string) => {
    stop();
    const ask = async () => {
      try {
        const res = await fetch(`${API}?id=${encodeURIComponent(id)}`, { cache: "no-store" });
        if (res.status === 404) return fail("unknown");
        if (res.ok) {
          const deck = (await res.json()) as Redesign;
          if (deck.status === "failed") return fail("failed");
          if (deck.status === "ready") {
            setPhase({ kind: "ready", deck });
            trackEvent("tool_deck_ready", { tool });
            return;
          }
          setPhase({ kind: "building", deck });
        }
      } catch {}
      timer.current = setTimeout(ask, 3000);
    };
    void ask();
  }, [fail, tool]);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("id");
    if (id) follow(id);
    return stop;
  }, [follow]);

  function choose(f: File | undefined | null) {
    if (!f) return;
    if (!/\.pptx$/i.test(f.name)) {
      setFile(null);
      setError("not_pptx");
      return;
    }
    setError(null);
    setFile(f);
  }

  async function send(e: React.FormEvent) {
    e.preventDefault();
    // The button is never greyed out: pressed with no file, it says what is missing.
    if (!file) {
      setError("no_file");
      return;
    }
    setError(null);
    setPhase({ kind: "working", what: file.size > LIMIT ? "shrinking" : "sending" });
    const fitted = await fitPptx(file, LIMIT).catch(() => ({ ok: false }) as const);
    if (!fitted.ok) return fail("too_large");
    setPhase({ kind: "working", what: "sending" });
    try {
      const form = new FormData();
      form.set("file", new File([fitted.file], file.name, { type: PPTX }));
      if (website.trim()) form.set("website", website.trim());
      form.set("locale", locale);
      const res = await fetch(API, { method: "POST", body: form });
      const body = (await res.json().catch(() => ({}))) as Partial<Redesign> & { code?: string };
      if (!res.ok || !body.id) return fail(res.status === 413 ? "too_large" : body.code && body.code in s.errors ? (body.code as RedesignError) : "busy");
      trackEvent("tool_deck_made", { tool });
      address(body.id);
      setPhase({ kind: "building", deck: body as Redesign });
      follow(body.id);
    } catch {
      fail("unreachable");
    }
  }

  function again() {
    stop();
    address(null);
    setFile(null);
    setError(null);
    setPhase({ kind: "idle" });
  }

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  }

  if (phase.kind === "building") {
    const { deck } = phase;
    const total = deck.slides.length;
    const says = deck.stage === "reading" ? s.reading : deck.stage === "brand" ? s.brand : deck.slideNow > 0 ? fill(s.slideNow, { n: deck.slideNow, total }) : s.layout;
    const share = deck.stage === "reading" ? 4 : deck.stage === "brand" ? 10 : 16 + (80 * Math.max(0, deck.slideNow - 0.5)) / Math.max(1, total);
    return (
      <div style={{ maxWidth: 620, margin: "0 auto", background: "var(--ds-bg)", border: "1px solid var(--ds-border)", borderRadius: 18, padding: "28px 26px", textAlign: "start" }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: "var(--ds-text-primary)" }}>{s.building}</div>
        <p role="status" aria-live="polite" style={{ fontSize: 14, color: "var(--ds-text-light)", margin: "4px 0 14px" }}>{says}</p>
        <div role="progressbar" aria-label={s.building} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(share)} style={{ height: 6, borderRadius: 99, background: "var(--ds-border)", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${share}%`, borderRadius: 99, background: "#1F6B6B", transition: "width .8s ease" }} />
        </div>
        <ol style={{ listStyle: "none", padding: 0, margin: "18px 0 0" }}>
          {deck.slides.map((slide, i) => {
            const state = deck.slideNow > i + 1 ? "made" : deck.slideNow === i + 1 ? "now" : "waiting";
            return (
              <li key={slide.n} style={{ display: "flex", gap: 12, alignItems: "center", padding: "7px 0", fontSize: 14, color: state === "waiting" ? "var(--ds-text-light)" : "var(--ds-text-primary)", fontWeight: state === "now" ? 700 : 400 }}>
                <span aria-hidden="true" style={{ flexShrink: 0, width: 22, height: 22, borderRadius: 7, display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, background: state === "made" ? "#1F6B6B" : "transparent", color: state === "made" ? "#fff" : "var(--ds-text-light)", border: state === "made" ? 0 : `1.5px solid ${state === "now" ? "#1F6B6B" : "var(--ds-border)"}` }}>{state === "made" ? "\u2713" : slide.n}</span>
                <span dir="auto" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{slide.title || fill(s.untitled, { n: slide.n })}</span>
              </li>
            );
          })}
        </ol>
        <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--ds-border)", fontSize: 13.5, color: "var(--ds-text-light)", lineHeight: 1.6 }}>
          {s.leave}
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginTop: 8 }}>
            <a href={deck.shareUrl} target="_blank" rel="noopener" dir="ltr" style={{ color: "#1F6B6B", fontWeight: 600, overflowWrap: "anywhere" }}>{deck.shareUrl.replace(/^https?:\/\//, "")}</a>
            <button type="button" onClick={() => copy(deck.shareUrl)} style={{ background: "none", border: "1px solid var(--ds-border)", borderRadius: 8, padding: "5px 12px", fontSize: 13, fontWeight: 600, color: "var(--ds-text-primary)", cursor: "pointer" }}>{copied ? s.copied : s.copy}</button>
          </div>
        </div>
      </div>
    );
  }

  if (phase.kind === "ready") {
    const { deck } = phase;
    const made = deck.slides.length;
    const more = deck.totalSlides > made;
    return (
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        <p role="status" style={{ fontSize: 19, fontWeight: 800, color: "var(--ds-text-primary)", margin: "0 0 18px" }}>{more ? fill(s.firstOf, { n: made, total: deck.totalSlides }) : fill(s.done, { total: made })}</p>
        <div className="redesign-result" style={{ display: "grid", gridTemplateColumns: deck.thumbnail ? "minmax(0, 1fr) minmax(0, 3fr)" : "minmax(0, 1fr)", gap: 20, alignItems: "start", textAlign: "start" }}>
          {deck.thumbnail && (
            <div>
              <div style={label}>{s.before}</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={deck.thumbnail} alt={s.before} style={{ width: "100%", height: "auto", display: "block", borderRadius: 10, border: "1px solid var(--ds-border)", background: "#fff" }} />
            </div>
          )}
          <div>
            {deck.thumbnail && <div style={{ ...label, color: "#1F6B6B" }}>{s.after}</div>}
            <DeckFrame src={deck.shareUrl} title={s.frameTitle} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
          <a href={deck.keepUrl} className="btn btn-primary btn-lg" onClick={() => trackEvent("tool_keep_clicked", { tool })}>{s.keep}</a>
          <a href={deck.shareUrl} target="_blank" rel="noopener" className="btn btn-ghost btn-lg">{s.open}</a>
        </div>
        <p style={{ fontSize: 13.5, color: "var(--ds-text-light)", lineHeight: 1.6, maxWidth: 620, margin: "14px auto 0" }}>{s.keepNote}</p>
        {more && <p style={{ fontSize: 13.5, color: "var(--ds-text-light)", lineHeight: 1.6, maxWidth: 620, margin: "8px auto 0" }}>{fill(s.longer, { total: deck.totalSlides })}</p>}
        <div style={{ display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap", marginTop: 14 }}>
          <button type="button" onClick={() => copy(deck.shareUrl)} style={{ background: "none", border: 0, padding: 6, fontSize: 14, fontWeight: 600, color: "#1F6B6B", cursor: "pointer" }}>{copied ? s.copied : s.copy}</button>
          <button type="button" onClick={again} style={{ background: "none", border: 0, padding: 6, fontSize: 14, fontWeight: 600, color: "#1F6B6B", cursor: "pointer" }}>{s.again}</button>
        </div>
      </div>
    );
  }

  const working = phase.kind === "working";
  const says = phase.kind === "working" ? (phase.what === "shrinking" ? s.shrinking : fill(s.sending, { file: file?.name ?? "" })) : "";
  return (
    <form onSubmit={send} aria-busy={working} style={{ maxWidth: 620, margin: "0 auto", background: "var(--ds-bg)", border: "1px solid var(--ds-border)", borderRadius: 18, padding: 18, textAlign: "start" }}>
      <div
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!working) choose(e.dataTransfer.files?.[0]); }}
        style={{ border: `2px dashed ${over ? "#1F6B6B" : "var(--ds-border)"}`, borderRadius: 14, background: over ? "rgba(31,107,107,.06)" : "var(--ds-bg-light)", padding: file ? "20px 18px" : "38px 18px", textAlign: "center", transition: "background .15s, border-color .15s" }}
      >
        {file ? (
          <div style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
            <span dir="auto" style={{ fontSize: 15, fontWeight: 700, color: "var(--ds-text-primary)", overflowWrap: "anywhere" }}>{file.name}</span>
            {!working && <button type="button" onClick={() => input.current?.click()} style={{ background: "none", border: 0, padding: 4, fontSize: 13.5, fontWeight: 600, color: "#1F6B6B", cursor: "pointer" }}>{s.another}</button>}
          </div>
        ) : (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, color: "var(--ds-text-primary)" }}>{s.drop}</div>
            <button type="button" onClick={() => input.current?.click()} style={{ background: "none", border: 0, padding: 8, fontSize: 15, fontWeight: 600, color: "#1F6B6B", textDecoration: "underline", textUnderlineOffset: 3, cursor: "pointer" }}>{s.choose}</button>
          </>
        )}
        <input ref={input} type="file" aria-label={s.drop} accept={`.pptx,${PPTX}`} style={{ display: "none" }} onChange={(e) => { choose(e.target.files?.[0]); e.target.value = ""; }} />
      </div>
      <label htmlFor="redesign-website" style={{ display: "block", fontSize: 14, fontWeight: 600, color: "var(--ds-text-primary)", margin: "16px 0 6px" }}>{s.websiteLabel}</label>
      <input
        id="redesign-website"
        type="text"
        inputMode="url"
        autoComplete="url"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={200}
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        placeholder={s.websitePlaceholder}
        disabled={working}
        dir={rtl && !website ? "rtl" : "ltr"}
        className="topic-input"
        style={{ width: "100%", padding: "11px 14px", fontSize: 15, borderRadius: 12, border: "1px solid var(--ds-border)", background: "var(--ds-bg-light)", color: "var(--ds-text-primary)" }}
      />
      <p style={{ fontSize: 12.5, color: "var(--ds-text-light)", lineHeight: 1.55, margin: "6px 0 0" }}>{s.websiteHint}</p>
      <button type="submit" className="btn btn-primary btn-lg" disabled={working} style={{ width: "100%", justifyContent: "center", marginTop: 16 }}>{working ? says : s.button}</button>
      {error && <p role="alert" style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.55, color: "#b42318" }}>{s.errors[error]}</p>}
      <p style={{ fontSize: 12.5, color: "var(--ds-text-light)", textAlign: "center", lineHeight: 1.55, margin: "12px 0 0" }}>{s.note}</p>
    </form>
  );
}
