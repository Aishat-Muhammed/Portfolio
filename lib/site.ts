import { BASE } from "./base";

// The live address of the site, used for canonical URLs, the sitemap and social previews.
// Set NEXT_PUBLIC_SITE_URL when the site moves (for example to a custom domain).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? `https://aishatmuhammed.vercel.app${BASE}`).replace(/\/$/, "");

export const NAME = "Aishat Muhammed";
export const ROLE = "Content Writer & Marketer";

// One entry per page, in the order they appear in the navigation.
export const PAGES = [
  { path: "/", priority: 1 },
  { path: "/work/", priority: 0.9 },
  { path: "/work/code-africa/", priority: 0.8 },
  { path: "/work/community-for-africa/", priority: 0.8 },
  { path: "/work/invisible-garden/", priority: 0.8 },
  { path: "/work/one-dev/", priority: 0.8 },
  { path: "/work/open-terms-archive/", priority: 0.8 },
  { path: "/work/sereel/", priority: 0.8 },
  { path: "/work/web3ladies/", priority: 0.8 },
  { path: "/about/", priority: 0.8 },
  { path: "/talk-shelf/", priority: 0.7 },
  { path: "/open-tabs/", priority: 0.6 },
  { path: "/contact/", priority: 0.7 },
];

// Profiles linked from the site, for the Person structured data on the home page.
export const PROFILES = [
  "https://www.linkedin.com/in/aishat-muhammed/",
  "https://x.com/this_aishah_",
  "https://www.instagram.com/this_aishah_/",
  "https://ripplesandreverie.substack.com/",
  "https://medium.com/@this_aishah_",
  "https://dev.to/aysha",
  "https://hashnode.com/@thisaishah",
  "https://github.com/Aishat-Muhammed",
];

// Title, description, canonical URL and social preview for one page. `path` is the page's route, e.g. "/work/".
export function pageMetadata(path: string, title: string | null, description: string) {
  const url = `${SITE_URL}${path}`;
  const fullTitle = title ? `${title} · ${NAME}` : `${NAME} · ${ROLE}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      locale: "en_GB",
      siteName: NAME,
      url,
      title: fullTitle,
      description,
      images: [{ url: `${SITE_URL}/images/headshot.jpg`, alt: "Aishat Muhammed smiling, in an orange hijab, glasses and a black abaya" }],
    },
    twitter: { card: "summary" as const, site: "@this_aishah_", creator: "@this_aishah_", title: fullTitle, description },
  };
}
