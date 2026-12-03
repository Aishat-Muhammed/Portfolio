import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import AboutView from "@/components/views/AboutView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/about/", "About me", "How I went from software development and community management to content writing and marketing, with favourite moments and selected articles.");

export default function Page() {
  return <AboutView />;
}
