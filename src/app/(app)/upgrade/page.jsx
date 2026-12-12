import Link from "next/link";
import { PlanCards } from "@/components/billing/Pricing";
import { FEATURE_NAMES } from "@/lib/plan";

export const metadata = { title: "Upgrade to Pro | JobScout" };

/** Where free users land when they open a Pro feature. Explains what is locked and what Pro includes. */
export default async function UpgradePage({ searchParams }) {
  const sp = await searchParams;
  const name = FEATURE_NAMES[sp?.feature] ?? "This feature";
  return (
    <div>
      <div className="mx-auto max-w-[640px] text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V8a4 4 0 118 0v3" />
          </svg>
        </span>
        <h1 className="display mt-5 text-4xl md:text-5xl" style={{ color: "var(--foreground-strong)" }}>
          {name} is part of Pro
        </h1>
        <p className="mt-3 text-[16px] leading-[1.5]" style={{ color: "var(--muted)" }}>
          You are on the Free plan, which includes the ATS check. Subscribe to unlock job search, resume tailoring, templates and DOCX or PDF downloads.
        </p>
        <p className="mt-4">
          <Link href="/ats-check" className="text-sm underline" style={{ color: "var(--foreground-strong)" }}>
            Continue with the free ATS check
          </Link>
        </p>
      </div>

      <div className="mt-10">
        <PlanCards signedIn />
      </div>
    </div>
  );
}
