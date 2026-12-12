/**
 * Public author details shown in the footer.
 * Fill these in. Empty links render as "#" (and the email link opens a blank message).
 */
export const SITE = {
  author: "Dheeraj Reddy Thumma",
  github: "", // e.g. https://github.com/your-handle
  linkedin: "", // e.g. https://www.linkedin.com/in/your-handle
  email: "", // e.g. you@gmail.com
};
export function mailtoHref(subject) {
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${SITE.email}${q}`;
}
