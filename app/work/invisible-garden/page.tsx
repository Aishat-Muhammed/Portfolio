import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import CaseInvisibleGardenView from "@/components/views/CaseInvisibleGardenView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/work/invisible-garden/", "Invisible Garden case study", "Building visibility before, during, and beyond the event: content marketing and event communications for Invisible Garden’s Ethereum developer residency in Buenos Aires.");

export default function Page() {
  return <CaseInvisibleGardenView />;
}
