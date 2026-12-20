import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { REDESIGN_TOOL } from "@/lib/redesign-tool";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "PitchBoost";

const t = REDESIGN_TOOL["es"];

export default function Image() {
  return ogImage({ eyebrow: t.eyebrow, title: t.ogTitle, subtitle: t.howTitle });
}
