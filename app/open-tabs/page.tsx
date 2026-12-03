import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import OpenTabsView from "@/components/views/OpenTabsView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/open-tabs/", "Open tabs: side projects and volunteering", "Content creation, personal essays, open source and volunteering: the tabs I keep open.");

export default function Page() {
  return <OpenTabsView />;
}
