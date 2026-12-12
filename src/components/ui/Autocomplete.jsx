"use client";
import { useId, useMemo, useRef, useState } from "react";

const fieldClass = "themed-input glow-input w-full bg-transparent border px-4 py-3 text-sm font-light transition-colors";
const fieldStyle = { borderColor: "var(--border-light)", color: "var(--foreground)" };
const labelClass = "block font-mono text-xs uppercase tracking-[0.14em] mb-2";
const SEP = /[,\n]/;

/** Bolds the part of a suggestion that matches what was typed. */
function Match({ text, query }) {
  const i = text.toLowerCase().indexOf(query);
  if (i < 0 || !query) return text;
  return (
    <>
      {text.slice(0, i)}
      <b style={{ color: "var(--foreground-strong)", fontWeight: 600 }}>{text.slice(i, i + query.length)}</b>
      {text.slice(i + query.length)}
    </>
  );
}

/**
 * Text field with suggestions that appear while typing.
 * Single mode fills the whole field. Multi mode (comma or line separated) completes only the word being typed.
 * Suggestions are only help: any text can still be entered.
 */
export function Autocomplete({ id, label, value, onChange, options, multi = false, rows = 3, hint, max, unit = "items", ...rest }) {
  const uid = useId();
  const listId = `${uid}-list`;
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [caret, setCaret] = useState(0);

  // Where the word being typed starts and what it says so far.
  const start = multi ? Math.max(value.lastIndexOf(",", caret - 1), value.lastIndexOf("\n", caret - 1)) + 1 : 0;
  const query = (multi ? value.slice(start, caret) : value).trim().toLowerCase();

  // Items already entered, not counting the word being typed right now.
  const filled = multi && max ? value.split(SEP).map((s) => s.trim()).filter(Boolean).length - (query ? 1 : 0) : 0;
  const full = Boolean(max) && filled >= max;
  const count = multi && max ? value.split(SEP).map((s) => s.trim()).filter(Boolean).length : 0;

  const suggestions = useMemo(() => {
    if (!query || full) return [];
    const have = multi ? new Set(value.split(SEP).map((s) => s.trim().toLowerCase())) : new Set();
    const starts = [];
    const inside = [];
    for (const o of options) {
      const l = o.toLowerCase();
      if (l === query || have.has(l)) continue;
      if (l.startsWith(query)) starts.push(o);
      else if (l.includes(query)) inside.push(o);
    }
    return [...starts, ...inside].slice(0, 7);
  }, [query, options, multi, value, full]);

  const show = open && suggestions.length > 0;

  function pick(option) {
    if (!multi) {
      onChange(option);
      setOpen(false);
      return;
    }
    const lead = value.slice(0, start);
    const spacer = lead && !lead.endsWith("\n") && !lead.endsWith(" ") ? " " : "";
    const rest = value.slice(caret).replace(/^[^,\n]*/, "");
    const insert = `${spacer}${option}, `;
    const next = lead + insert + rest.replace(/^,\s*/, "");
    onChange(next);
    setActive(0);
    const pos = (lead + insert).length;
    requestAnimationFrame(() => {
      const el = ref.current;
      if (el) {
        el.focus();
        el.setSelectionRange(pos, pos);
        setCaret(pos);
      }
    });
  }

  function onKeyDown(e) {
    if (!show) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter" || (e.key === "Tab" && !e.shiftKey)) {
      e.preventDefault();
      pick(suggestions[active] ?? suggestions[0]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const props = {
    id,
    ref,
    value,
    className: `${fieldClass} ${multi ? "resize-y" : ""}`,
    style: fieldStyle,
    role: "combobox",
    "aria-expanded": show,
    "aria-controls": listId,
    "aria-autocomplete": "list",
    "aria-activedescendant": show ? `${uid}-opt-${active}` : undefined,
    autoComplete: "off",
    onChange: (e) => {
      let next = e.target.value;
      if (multi && max) {
        const items = next.split(SEP).map((s) => s.trim()).filter(Boolean);
        // Typing or pasting past the limit keeps the first `max` items.
        if (items.length > max) next = items.slice(0, max).join(", ");
      }
      onChange(next);
      setCaret(e.target.selectionStart ?? e.target.value.length);
      setActive(0);
      setOpen(true);
    },
    onKeyUp: (e) => setCaret(e.target.selectionStart ?? 0),
    onClick: (e) => setCaret(e.target.selectionStart ?? 0),
    onKeyDown,
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false),
    ...rest,
  };

  return (
    <div className="relative">
      {label && (
        <label htmlFor={id} className={labelClass} style={{ color: "var(--muted)" }}>
          {label}
        </label>
      )}
      {multi && rows > 1 ? <textarea rows={rows} {...props} /> : <input type="text" {...props} />}
      {(hint || (multi && max)) && (
        <p className="mt-1.5 flex justify-between gap-3 text-xs" style={{ color: "var(--muted)" }}>
          <span>{hint}</span>
          {multi && max && (
            <span className="shrink-0 font-mono" style={{ color: count >= max ? "var(--accent)" : undefined }} aria-live="polite">
              {Math.min(count, max)}/{max} {unit}
            </span>
          )}
        </p>
      )}
      {show && (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 z-30 mt-1 max-h-72 overflow-auto rounded-lg border py-1 shadow-lg"
          style={{ top: label ? "auto" : undefined, borderColor: "var(--border-light)", background: "var(--card-bg)" }}
        >
          {suggestions.map((s, i) => (
            <li
              key={s}
              id={`${uid}-opt-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                e.preventDefault();
                pick(s);
              }}
              onMouseEnter={() => setActive(i)}
              className="cursor-pointer px-4 py-2 text-sm"
              style={{ background: i === active ? "var(--pill-bg)" : "transparent", color: "var(--muted-strong)" }}
            >
              <Match text={s} query={query} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
