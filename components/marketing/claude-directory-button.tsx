"use client";

import type { CSSProperties, ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import { CLAUDE_DIRECTORY_URL } from "@/lib/claude";

/** Links straight to PitchBoost's page in Claude's directory and records
 *  which button was used (`via`) as a claude_directory_click dataLayer event. */
export function ClaudeDirectoryButton({
  via,
  children,
  className = "btn btn-primary btn-lg",
  style,
}: {
  via: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <a href={CLAUDE_DIRECTORY_URL} className={className} style={style} onClick={() => trackEvent("claude_directory_click", { via })}>
      {children}
    </a>
  );
}
