import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import WorkView from "@/components/views/WorkView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/work/", "Work and case studies", "Work shaped by people, stories, and ideas. Selected work across fintech, Web3, developer education and open source.");

export default function Page() {
  return <WorkView />;
}
