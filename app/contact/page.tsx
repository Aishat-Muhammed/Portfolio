import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import ContactView from "@/components/views/ContactView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/contact/", "Contact", "Hire me for content writing, content marketing, speaking or a collaboration. Here is how to get in touch.");

export default function Page() {
  return <ContactView />;
}
