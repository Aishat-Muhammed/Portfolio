import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import CaseCommunityForAfricaView from "@/components/views/CaseCommunityForAfricaView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/work/community-for-africa/", "Community for Africa case study", "Helping community builders learn, connect, and grow: moderation, educational resources, events and content for Community for Africa.");

export default function Page() {
  return <CaseCommunityForAfricaView />;
}
