"use client";

import { useEffect } from "react";
import { rememberIfNonePicked } from "@/lib/language-choice";
import type { Locale } from "@/lib/locales";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.pitchboost.ai";
const SIGNUP = `${APP_URL}/signup`;

/**
 * Someone who signs up from a page in this language gets the app in it, from
 * the sign-up screen on. The app shows that screen in the language a visitor
 * picked and in English when they picked none, so the page's language is
 * remembered at the press that leaves for it, unless one was picked before.
 *
 * One listener for the whole page, because the ways to sign up are many: the
 * buttons, the "what is it about?" boxes and the box a file is dropped on.
 * Nothing is remembered for reading a page, and logging in is left alone: an
 * account has its language already.
 */
export function SignupLanguage({ locale }: { locale: Locale }) {
  useEffect(() => {
    const leaving = (address: string | null | undefined) => {
      if (address?.startsWith(SIGNUP)) rememberIfNonePicked(locale);
    };
    const onLink = (e: Event) => {
      const at = e.target instanceof Element ? e.target.closest("a[href]") : null;
      leaving(at?.getAttribute("href"));
    };
    const onForm = (e: Event) => {
      if (e.target instanceof HTMLFormElement) leaving(e.target.getAttribute("action"));
    };
    // "auxclick" is the middle button, which opens a new tab. All of them are
    // heard on the way down, before the page's own handlers leave it.
    const links = ["click", "auxclick", "drop"] as const;
    for (const kind of links) document.addEventListener(kind, onLink, true);
    document.addEventListener("submit", onForm, true);
    return () => {
      for (const kind of links) document.removeEventListener(kind, onLink, true);
      document.removeEventListener("submit", onForm, true);
    };
  }, [locale]);

  return null;
}
