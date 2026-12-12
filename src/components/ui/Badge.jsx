export function Badge({ children }) {
  return (
    <span
      className="inline-block border rounded-md px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.1em]"
      style={{ borderColor: "var(--border-light)", color: "var(--muted-strong)", background: "var(--section-bg)" }}
    >
      {children}
    </span>
  );
}
