import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

/** Shows which resume a signed-in feature will use: the one saved in the profile, or a prompt to upload it. */
export function StandardResumeCard({ loading, text }) {
  if (loading) return <div className="wire-card h-[72px] animate-pulse" aria-busy="true" />;
  if (!text?.trim()) {
    return (
      <div className="wire-card flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="text-sm font-light" style={{ color: "var(--foreground)" }}>
          Upload your resume once in your profile. Tailoring and the ATS check both start from it.
        </p>
        <ButtonLink href="/profile">Upload resume</ButtonLink>
      </div>
    );
  }
  return (
    <div className="wire-card flex items-center justify-between gap-4 p-4">
      <div className="flex min-w-0 items-center gap-3">
        <svg className="shrink-0" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 3h8l4 4v14H7zM15 3v4h4M10 14l2 2 4-4" />
        </svg>
        <div className="min-w-0">
          <p className="text-sm font-medium" style={{ color: "var(--foreground-strong)" }}>
            Using your standard resume
          </p>
          <p className="text-xs font-light" style={{ color: "var(--muted)" }}>
            {text.trim().split(/\s+/).length.toLocaleString()} words, saved in your profile
          </p>
        </div>
      </div>
      <Link href="/profile" className="shrink-0 text-sm underline" style={{ color: "var(--foreground-strong)" }}>
        Change
      </Link>
    </div>
  );
}
