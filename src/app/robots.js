const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Tells search engines which pages to index: the public ones, not the signed-in app. */
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/jobs", "/tailor", "/profile", "/billing", "/upgrade", "/ats-check", "/resume-templates", "/onboarding", "/start", "/auth/"],
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
