import type { Metadata } from "next";
import { NAME, PROFILES, ROLE, SITE_URL, pageMetadata } from "@/lib/site";
import HomeView from "@/components/views/HomeView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/", null, "Content writer and marketer helping brands earn attention with clear, audience-focused content. See my case studies, writing, talks and community work.");

// Structured data so Google can connect the site to Aishat and her profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: NAME,
      jobTitle: ROLE,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/headshot.jpg`,
      sameAs: PROFILES,
      knowsAbout: ["Content writing", "Content marketing", "Community building", "Open source", "Web3 education"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: NAME,
      url: `${SITE_URL}/`,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <HomeView />
    </>
  );
}
