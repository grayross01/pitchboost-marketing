"use client";

import { useEffect, useRef } from "react";
import { LONGEST_TOPIC, longTopicAddress } from "@/lib/topic-address";

/**
 * Put inside a "what is it about?" form: everything typed or pasted there
 * reaches the app, however long it is (lib/topic-address).
 *
 * Until this has loaded the box holds what the plain form can send, and a
 * short topic goes the plain way in any case.
 */
export default function WholeTopic() {
  const here = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const form = here.current?.closest("form");
    const box = form?.elements.namedItem("prompt");
    if (!form || !(box instanceof HTMLTextAreaElement || box instanceof HTMLInputElement)) return;
    box.maxLength = LONGEST_TOPIC;
    const onSubmit = (e: SubmitEvent) => {
      const address = longTopicAddress(form.action, new FormData(form));
      if (!address) return;
      e.preventDefault();
      window.location.assign(address);
    };
    form.addEventListener("submit", onSubmit);
    return () => form.removeEventListener("submit", onSubmit);
  }, []);
  return <span ref={here} hidden />;
}
