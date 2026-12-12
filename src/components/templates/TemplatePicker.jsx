"use client";
import { TEMPLATES } from "@/components/landing/ResumeTemplates";

export const TEMPLATE_KEY = "js_template";
export const DEFAULT_TEMPLATE = "classic";

/** Reads the saved template choice. Falls back to the default for anything unknown. */
export function readTemplate() {
  try {
    const v = localStorage.getItem(TEMPLATE_KEY);
    return TEMPLATES.some((t) => t.slug === v) ? v : DEFAULT_TEMPLATE;
  } catch {
    return DEFAULT_TEMPLATE;
  }
}

export function saveTemplate(slug) {
  try {
    localStorage.setItem(TEMPLATE_KEY, slug);
  } catch {
    /* storage unavailable */
  }
}

/** Pick the resume style. Small page thumbnails you can click. */
export function TemplatePicker({ value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-2 block font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>
        Template style
      </legend>
      <div className="grid grid-cols-3 gap-3" role="radiogroup" aria-label="Template style">
        {TEMPLATES.map((t) => {
          const on = value === t.slug;
          return (
            <button
              key={t.slug}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(t.slug)}
              className="group cursor-pointer text-left"
            >
              <span
                className="block overflow-hidden rounded-lg border transition-all duration-200 group-hover:-translate-y-0.5"
                style={{
                  borderColor: on ? "var(--accent)" : "var(--border-light)",
                  boxShadow: on ? "0 0 0 3px var(--accent-soft)" : "none",
                }}
              >
                <span className="pointer-events-none block" aria-hidden="true">
                  <t.Page />
                </span>
              </span>
              <span className="mt-2 flex items-center justify-between gap-2">
                <span className="text-sm font-medium" style={{ color: "var(--foreground-strong)" }}>
                  {t.name}
                </span>
                {on && (
                  <span className="rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-white" style={{ background: "var(--accent)" }}>
                    Selected
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
