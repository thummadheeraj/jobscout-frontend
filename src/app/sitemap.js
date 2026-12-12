const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const PAGES = ["/", "/ats", "/templates", "/templates/classic", "/templates/modern", "/templates/compact", "/pricing", "/signup", "/login"];

/** Public pages for search engines. */
export default function sitemap() {
  return PAGES.map((path) => ({ url: `${SITE}${path === "/" ? "" : path}`, changeFrequency: "weekly", priority: path === "/" ? 1 : 0.7 }));
}
