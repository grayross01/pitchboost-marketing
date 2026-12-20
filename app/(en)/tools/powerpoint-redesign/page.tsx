import type { Metadata } from "next";
import RedesignToolView, { redesignToolMetadata } from "@/components/marketing/redesign-tool-view";

export const metadata: Metadata = redesignToolMetadata("en");

export default function PowerPointRedesignPage() {
  return <RedesignToolView locale="en" />;
}
