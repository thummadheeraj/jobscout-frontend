"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { TEMPLATES } from "@/components/landing/ResumeTemplates";
import { useAuthed } from "@/components/layout/AuthContext";
import { PersonalPage, usePersonal } from "@/components/templates/PersonalTemplates";

/** Every card is one link to that template's page. */
export function TemplateGallery({ base = "/templates" }) {
  const authed = useAuthed();
  const { data } = usePersonal();
  const mine = authed && data;
  const empty = mine && !data.body;
  return (
    <>
      {empty && (
        <div className="wire-card mt-6 flex flex-wrap items-center justify-between gap-3 p-4">
          <p className="text-sm font-light" style={{ color: "var(--foreground)" }}>
            Add your resume text to see it in each template.
          </p>
          <Link href="/profile" className="text-sm font-medium underline" style={{ color: "var(--foreground-strong)" }}>
            Add resume
          </Link>
        </div>
      )}
    <ul className={`mx-auto grid max-w-[1180px] gap-8 md:grid-cols-3 ${authed ? "py-8" : "px-6 py-14 md:px-10"}`}>
      {TEMPLATES.map((t, i) => (
        <motion.li
          key={t.slug}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link href={`${base}/${t.slug}`} className="group block h-full" aria-label={`${t.name} template`}>
            <div
              className="overflow-hidden rounded-2xl border transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_var(--card-hover-shadow)]"
              style={{ borderColor: "var(--border-light)", boxShadow: "0 2px 10px var(--card-hover-shadow)" }}
            >
              {mine ? <PersonalPage style={t.slug} data={data} /> : <t.Page />}
            </div>
            <h2 className="mt-4 text-[22px] font-medium tracking-[-0.01em]" style={{ color: "var(--foreground-strong)" }}>
              {t.name} Template
            </h2>
            <p className="mt-1 text-[15px] leading-[1.5]" style={{ color: "var(--muted)" }}>
              {authed ? t.body : t.long}
            </p>
            {!authed && (
              <ul className="mt-3 space-y-1.5">
                {t.tags.map((g) => (
                  <li key={g} className="flex gap-2 text-[13px] leading-snug" style={{ color: "var(--muted-strong)" }}>
                    <span className="mt-[7px] size-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} aria-hidden="true" />
                    {g}
                  </li>
                ))}
              </ul>
            )}
            <span className="mt-4 inline-block text-sm font-medium" style={{ color: "var(--accent)" }}>
              {authed ? "View full size →" : "View template →"}
            </span>
          </Link>
        </motion.li>
      ))}
    </ul>
    </>
  );
}
