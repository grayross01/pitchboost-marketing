import type { Metadata } from "next";
import RedesignToolView, { redesignToolMetadata } from "@/components/marketing/redesign-tool-view";

export const metadata: Metadata = redesignToolMetadata("ar");

export default function PowerPointRedesignPage() {
  return <RedesignToolView locale="ar" />;
}
