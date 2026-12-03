import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import CaseOneDevView from "@/components/views/CaseOneDevView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/work/one-dev/", "One Dev case study", "Turning community interest into participation: community management, content and programme marketing for One Dev, a tech education community of 8,000+ members.");

export default function Page() {
  return <CaseOneDevView />;
}
