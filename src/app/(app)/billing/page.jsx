"use client";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { usePlan } from "@/lib/usePlan";

// The plan comes from the `entitlements` table. Real payment details arrive with the billing backend.
export default function BillingPage() {
  const { loaded, plan } = usePlan();
  const pro = plan === "pro";

  if (!loaded) return <div className="wire-card h-48 animate-pulse" />;

  return (
    <div className="max-w-2xl">
      <h1 className="display mb-1 text-4xl" style={{ color: "var(--foreground-strong)" }}>
        Billing
      </h1>
      <p className="mb-8 text-sm font-light" style={{ color: "var(--muted)" }}>
        Your plan and payment details.
      </p>

      <div className="wire-card p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>
            Current plan
          </p>
          <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-white" style={{ background: pro ? "var(--accent)" : "#6b6a62" }}>
            {pro ? "Pro" : "Free"}
          </span>
        </div>
        <p className="mt-3 text-[15px]" style={{ color: "var(--foreground)" }}>
          {pro
            ? "You are on Pro. Job search, tailoring, templates and downloads are unlocked."
            : "You are on the Free plan. You can use the ATS check. Jobs, Tailor and Templates are part of Pro."}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {pro ? (
            <ButtonLink href="/jobs">Find jobs</ButtonLink>
          ) : (
            <>
              <ButtonLink href="/pricing">See plans</ButtonLink>
              <ButtonLink href="/ats-check" variant="outline">
                Open ATS check
              </ButtonLink>
            </>
          )}
        </div>
      </div>

      <p className="mt-6 text-xs" style={{ color: "var(--muted)" }}>
        Need help with an invoice or a plan change? Use the contact links in the{" "}
        <Link href="/#faq" className="underline">
          footer
        </Link>
        .
      </p>
    </div>
  );
}
