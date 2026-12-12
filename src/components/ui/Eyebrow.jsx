/** Orange mono label with bars, e.g. |· DISCOVER ·| */
export function Eyebrow({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-tight ${className}`} style={{ color: "var(--accent)" }}>
      <span aria-hidden="true">| ·</span>
      {children}
      <span aria-hidden="true">· |</span>
    </span>
  );
}
