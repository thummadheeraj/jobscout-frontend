const fieldClass = "themed-input glow-input w-full bg-transparent border px-4 py-3 text-sm font-light transition-colors";
const fieldStyle = { borderColor: "var(--border-light)", color: "var(--foreground)" };
const labelClass = "block font-mono text-xs uppercase tracking-[0.14em] mb-2";
export function Input({ label, id, error, hint, ...rest }) {
  const note = error || hint;
  return (
    <div>
      {label && (
        <label htmlFor={id} className={labelClass} style={{ color: "var(--muted)" }}>
          {label}
        </label>
      )}
      <input
        id={id}
        className={fieldClass}
        style={error ? { ...fieldStyle, borderColor: "#dc2626" } : fieldStyle}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${id}-note` : undefined}
        {...rest}
      />
      {note && (
        <p id={`${id}-note`} role={error ? "alert" : undefined} className="mt-1.5 text-xs" style={{ color: error ? "#dc2626" : "var(--muted)" }}>
          {note}
        </p>
      )}
    </div>
  );
}
export function Textarea({ label, id, ...rest }) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className={labelClass} style={{ color: "var(--muted)" }}>
          {label}
        </label>
      )}
      <textarea id={id} className={`${fieldClass} resize-y`} style={fieldStyle} {...rest} />
    </div>
  );
}
