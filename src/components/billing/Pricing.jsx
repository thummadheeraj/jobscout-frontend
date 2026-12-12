"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PLANS } from "@/lib/billing";

function Check({ light }) {
  return (
    <svg className="mt-[3px] h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.2 4.2L19 7" />
    </svg>
  );
}

function Action({ plan, signedIn }) {
  if (plan.id === "free" && signedIn) {
    return (
      <Link href="/ats-check" className="btn-secondary inline-flex min-h-[44px] w-full items-center justify-center px-5 text-sm font-medium">
        Open ATS check
      </Link>
    );
  }
  if (plan.id === "free") {
    return (
      <Link href="/signup" className="btn-secondary inline-flex min-h-[44px] w-full items-center justify-center px-5 text-sm font-medium">
        Sign up free
      </Link>
    );
  }
  if (plan.checkout) {
    return (
      <a
        href={plan.checkout}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary inline-flex min-h-[44px] w-full items-center justify-center px-5 text-sm font-medium"
      >
        Choose {plan.name}
      </a>
    );
  }
  return (
    <button type="button" disabled className="btn-secondary inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center px-5 text-sm font-medium opacity-60">
      Coming soon
    </button>
  );
}

function PlanCard({ plan, i, signedIn }) {
  const dark = plan.highlight;
  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col rounded-2xl p-7 ${dark ? "" : "wire-card"}`}
      style={dark ? { background: "var(--dark-section)", border: "1.5px solid var(--accent)" } : undefined}
    >
      {plan.badge && (
        <span className="absolute right-6 top-6 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-white" style={{ background: "var(--accent)" }}>
          {plan.badge}
        </span>
      )}
      <h2 className="text-xl font-medium" style={{ color: dark ? "#fff" : "var(--foreground-strong)" }}>
        {plan.name}
      </h2>
      <p className="mt-1 text-sm" style={{ color: dark ? "#9ca3af" : "var(--muted)" }}>
        {plan.blurb}
      </p>
      <p className="mt-5 flex items-baseline gap-1.5">
        <span className="display text-5xl" style={{ color: dark ? "#fff" : "var(--foreground-strong)" }}>
          {plan.price}
        </span>
        <span className="text-sm" style={{ color: dark ? "#9ca3af" : "var(--muted)" }}>
          {plan.id === "free" ? plan.per : `per ${plan.per}`}
        </span>
      </p>
      <p className="mt-1 min-h-[1.25rem] text-xs" style={{ color: "var(--accent)" }}>
        {plan.note}
      </p>

      <ul className="mt-5 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3 text-[15px] leading-snug" style={{ color: dark ? "#e5e5e0" : "var(--foreground)" }}>
            <Check />
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        <Action plan={plan} signedIn={signedIn} />
      </div>
    </motion.li>
  );
}

/** The three plan cards. Pass signedIn on in-app pages so the Free card links to the ATS check, not to sign-up. */
export function PlanCards({ signedIn = false }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {PLANS.map((p, i) => (
        <PlanCard key={p.id} plan={p} i={i} signedIn={signedIn} />
      ))}
    </ul>
  );
}

export function Pricing() {
  return (
    <div className="mx-auto max-w-[1180px] px-6 py-16 md:px-10">
      <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 text-center">
        <Eyebrow>Pricing</Eyebrow>
        <h1 className="display text-[44px] md:text-6xl" style={{ color: "var(--foreground-strong)" }}>
          Simple pricing
        </h1>
        <p className="text-[17px] leading-[1.5]" style={{ color: "var(--muted)" }}>
          Check your resume against any job for free. Go Pro to find jobs and tailor your resume to each one.
        </p>
      </div>

      <div className="mt-12">
        <PlanCards />
      </div>

      <p className="mt-8 text-center text-xs" style={{ color: "var(--muted)" }}>
        Payments are handled securely by our payment provider. Questions? See the{" "}
        <Link href="/#faq" className="underline">
          FAQ
        </Link>
        .
      </p>
    </div>
  );
}
