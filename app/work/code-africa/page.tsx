import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import CaseCodeAfricaView from "@/components/views/CaseCodeAfricaView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/work/code-africa/", "Code Africa Conference case study", "Building the communications and community operations behind a pan-African Web3 event: event marketing, ambassador and volunteer coordination, and stakeholder communications for Code Africa Conference.");

export default function Page() {
  return <CaseCodeAfricaView />;
}
