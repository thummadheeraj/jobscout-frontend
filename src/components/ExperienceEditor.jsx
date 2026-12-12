"use client";
import { useState } from "react";
import { Autocomplete } from "@/components/ui/Autocomplete";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { MAX_EXPERIENCE } from "@/lib/profile";
import { ROLES } from "@/lib/suggestions";

let seq = 0;
const blank = () => ({ key: `new-${++seq}`, title: "", company: "", start: "", end: "", current: false, description: "" });

/** Adds a stable key to saved entries so React can track them while they are edited. */
export function withKeys(list) {
  return (list ?? []).map((x) => ({ ...x, key: `saved-${++seq}` }));
}

const monthField =
  "themed-input glow-input w-full border bg-transparent px-4 py-3 text-sm font-light transition-colors disabled:opacity-40";
const label = "mb-2 block font-mono text-xs uppercase tracking-[0.14em]";

/** Work history: a list of roles with company, dates and a short description. */
export function ExperienceEditor({ value, onChange }) {
  const [open, setOpen] = useState(() => (value.length ? null : 0));
  const set = (i, patch) => onChange(value.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const remove = (i) => {
    onChange(value.filter((_, j) => j !== i));
    setOpen(null);
  };
  const add = () => {
    onChange([...value, blank()]);
    setOpen(value.length);
  };

  return (
    <div>
      {value.length === 0 && (
        <p className="mb-4 text-sm font-light" style={{ color: "var(--muted)" }}>
          Add the roles you want on your resume. Newest first works best.
        </p>
      )}

      <ul className="space-y-3">
        {value.map((x, i) => {
          const isOpen = open === i;
          const heading = [x.title, x.company].filter(Boolean).join(" at ") || "New experience";
          const dates = x.start ? `${x.start} – ${x.current ? "Present" : x.end || "…"}` : "";
          return (
            <li key={x.key} className="wire-card">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <span className="min-w-0">
                  <span className="block truncate text-[15px] font-medium" style={{ color: "var(--foreground-strong)" }}>
                    {heading}
                  </span>
                  {dates && (
                    <span className="block font-mono text-[11px]" style={{ color: "var(--muted)" }}>
                      {dates}
                    </span>
                  )}
                </span>
                <svg className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" style={{ color: "var(--muted)" }}>
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {isOpen && (
                <div className="space-y-4 border-t px-4 py-4" style={{ borderColor: "var(--border)" }}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Autocomplete id={`exp-title-${x.key}`} label="Job title" value={x.title} onChange={(v) => set(i, { title: v })} options={ROLES} placeholder="e.g. Backend Engineer" />
                    <Input id={`exp-company-${x.key}`} label="Company" value={x.company} onChange={(e) => set(i, { company: e.target.value })} placeholder="e.g. Acme Corp" />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`exp-start-${x.key}`} className={label} style={{ color: "var(--muted)" }}>
                        Start
                      </label>
                      <input id={`exp-start-${x.key}`} type="month" className={monthField} style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }} value={x.start} onChange={(e) => set(i, { start: e.target.value })} />
                    </div>
                    <div>
                      <label htmlFor={`exp-end-${x.key}`} className={label} style={{ color: "var(--muted)" }}>
                        End
                      </label>
                      <input id={`exp-end-${x.key}`} type="month" className={monthField} style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }} value={x.current ? "" : x.end} disabled={x.current} onChange={(e) => set(i, { end: e.target.value })} />
                    </div>
                  </div>

                  <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-sm" style={{ color: "var(--foreground)" }}>
                    <input type="checkbox" checked={x.current} onChange={(e) => set(i, { current: e.target.checked })} className="h-4 w-4 accent-[var(--accent)]" />
                    I currently work here
                  </label>

                  <Textarea
                    id={`exp-desc-${x.key}`}
                    label="What you did (one point per line)"
                    rows={4}
                    value={x.description}
                    onChange={(e) => set(i, { description: e.target.value })}
                    placeholder={"Built a ranking model that lifted click-through by 18%\nLed the on-call rotation for the ML platform"}
                  />

                  <button type="button" onClick={() => remove(i)} className="min-h-[44px] cursor-pointer text-sm underline" style={{ color: "#dc2626" }}>
                    Remove this experience
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex items-center gap-3">
        <Button type="button" variant="outline" onClick={add} disabled={value.length >= MAX_EXPERIENCE}>
          + Add experience
        </Button>
        <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>
          {value.length}/{MAX_EXPERIENCE}
        </span>
      </div>
    </div>
  );
}
