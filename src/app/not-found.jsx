import Link from "next/link";

export const metadata = { title: "Page not found | JobScout" };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
        404
      </p>
      <h1 className="display text-5xl" style={{ color: "var(--foreground-strong)" }}>
        Page not found
      </h1>
      <p className="max-w-md text-[16px]" style={{ color: "var(--muted)" }}>
        That page does not exist or has moved.
      </p>
      <Link href="/" className="btn-primary inline-flex min-h-[44px] items-center px-5 text-sm font-medium">
        Back to JobScout
      </Link>
    </main>
  );
}
