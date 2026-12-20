import type { Metadata } from "next";
import RedesignToolView, { redesignToolMetadata } from "@/components/marketing/redesign-tool-view";

export const metadata: Metadata = redesignToolMetadata("fr");

export default function PowerPointRedesignPage() {
  return <RedesignToolView locale="fr" />;
}
