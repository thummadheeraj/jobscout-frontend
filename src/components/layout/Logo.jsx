import Link from "next/link";
/** Plain text brand name in the regular body font. Size it with a text-* class. */
export function LogoMark({ className = "text-xl" }) {
  return (
    <span className={`font-semibold tracking-[-0.03em] leading-none ${className}`} style={{ color: "var(--foreground-strong)" }}>
      JobScout
    </span>
  );
}
export function Logo({ href = "/" }) {
  return (
    <Link href={href} className="inline-flex items-center" aria-label="JobScout home">
      <LogoMark />
    </Link>
  );
}
