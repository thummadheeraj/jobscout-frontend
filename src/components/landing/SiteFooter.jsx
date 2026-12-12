import Link from "next/link";
import { AuthorLinks } from "@/components/landing/AuthorLinks";
import { LogoMark } from "@/components/layout/Logo";
const COLUMNS = [
  {
    title: "Product",
    links: [
      ["Jobs", "/jobs"],
      ["Tailor", "/tailor"],
      ["ATS Check", "/ats"],
      ["Templates", "/templates"],
      ["Pricing", "/pricing"],
    ],
  },
  {
    title: "Learn",
    links: [
      ["How it works", "/#showcase"],
      ["FAQ", "/#faq"],
      ["Privacy", "/#privacy"],
    ],
  },
  {
    title: "Account",
    links: [
      ["Log in", "/login"],
      ["Sign up", "/signup"],
    ],
  },
];
/** Compact footer with mono column headings. */
export function SiteFooter() {
  return (
    <footer className="relative" style={{ background: "var(--background)" }}>
      <div className="mx-auto max-w-[1328px] px-8 md:px-16">
        <div className="grid gap-10 pb-10 pt-14 md:grid-cols-[1.4fr_2fr]">
          <div className="max-w-[320px]">
            <LogoMark className="text-2xl" />
            <p className="mt-3 text-[15px] leading-[1.5]" style={{ color: "var(--muted)" }}>
              Find open roles, tailor your resume to each one, and apply with confidence.
            </p>
            <Link
              href="/signup"
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full px-5 text-sm font-medium text-white transition-colors hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Get started free
            </Link>
            <p className="mt-2 text-xs" style={{ color: "var(--muted)" }}>
              No credit card required.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <p className="font-mono text-xs font-medium uppercase tracking-tight" style={{ color: "var(--accent)" }}>
                  {c.title}
                </p>
                <ul className="mt-3 space-y-1">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="inline-flex min-h-[32px] items-center text-[15px] transition-colors hover:text-[var(--accent)]" style={{ color: "var(--foreground)" }}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t py-5" style={{ borderColor: "var(--border)" }}>
          <AuthorLinks />
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t py-4 font-mono text-[11px] uppercase tracking-tight"
          style={{ borderColor: "var(--border)", color: "var(--accent-dim)" }}
        >
          <span>All rights reserved. Copyright © {new Date().getFullYear()} JobScout</span>
          <span>Resume text only. Never your files.</span>
        </div>
      </div>
    </footer>
  );
}
