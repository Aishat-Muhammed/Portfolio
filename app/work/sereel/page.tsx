import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import CaseSereelView from "@/components/views/CaseSereelView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/work/sereel/", "Sereel case study", "Making complex ideas clearer: educational and thought-leadership content for Sereel, a compliance-first tokenization platform for institutional capital markets.");

export default function Page() {
  return <CaseSereelView />;
}
