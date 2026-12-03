import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import TalkShelfView from "@/components/views/TalkShelfView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/talk-shelf/", "Talks and speaking", "17 talks, panels and X Spaces since 2023 on community building, open source, Web3 education and career growth, plus a media kit for organisers.");

export default function Page() {
  return <TalkShelfView />;
}
