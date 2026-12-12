"use client";
import Link from "next/link";
import { TEMPLATES } from "@/components/landing/ResumeTemplates";
import { useAuthed } from "@/components/layout/AuthContext";
import { PersonalPage, usePersonal } from "@/components/templates/PersonalTemplates";
import { ButtonLink } from "@/components/ui/Button";
import { saveTemplate } from "@/components/templates/TemplatePicker";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CtaLink, GuestOnly } from "@/components/layout/AuthContext";

export function TemplateDetail({ slug, base = "/templates" }) {
  const authed = useAuthed();
  const { data } = usePersonal();
  const t = TEMPLATES.find((x) => x.slug === slug);
  if (!t) return null;
  const others = TEMPLATES.filter((x) => x.slug !== slug);
  return (
    <div className="mx-auto grid max-w-[1180px] gap-10 px-6 py-14 md:grid-cols-[minmax(0,1fr)_380px] md:px-10">
      <div className="overflow-hidden rounded-2xl border shadow-md" style={{ borderColor: "var(--border-light)" }}>
        {authed && data ? <PersonalPage style={t.slug} data={data} /> : <t.Page />}
      </div>
      <div className="space-y-5 md:sticky md:top-[110px] md:self-start">
        <Link href={base} className="text-sm" style={{ color: "var(--muted)" }}>
          ← All templates
        </Link>
        <Eyebrow>Resume template</Eyebrow>
        <h1 className="display text-[40px] md:text-[48px]" style={{ color: "var(--foreground-strong)" }}>
          {t.name} Template
        </h1>
        <p className="text-[16px] leading-[1.6]" style={{ color: "var(--muted)" }}>
          {t.long}
        </p>
        {!authed && (
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>
            Best for
          </p>
          <ul className="space-y-1.5">
            {t.tags.map((g) => (
              <li key={g} className="flex gap-2 text-[14px] leading-snug" style={{ color: "var(--foreground)" }}>
                <span className="mt-[7px] size-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} aria-hidden="true" />
                {g}
              </li>
            ))}
          </ul>
        </div>
        )}
        <div className="flex flex-col items-start gap-2 pt-2">
          {authed ? (
            <ButtonLink href="/tailor" onClick={() => saveTemplate(t.slug)}>
              Use this template
            </ButtonLink>
          ) : (
            <CtaLink>Use this template</CtaLink>
          )}
          <GuestOnly><p className="text-[13px]" style={{ color: "var(--muted)" }}>
            Free sign up. No credit card required.
          </p></GuestOnly>
        </div>
        {authed ? (
          <p className="border-t pt-4 text-xs" style={{ borderColor: "var(--border)", color: "var(--accent-dim)" }}>
            {data?.body ? "Showing the first page of your saved resume in this template." : "Add your resume text on your Profile page to see it here."}
          </p>
        ) : (
        <p className="border-t pt-4 text-xs" style={{ borderColor: "var(--border)", color: "var(--accent-dim)" }}>
          Sample content for a fictional person. Also see {others.map((o, i) => (
            <span key={o.slug}>
              {i > 0 && " and "}
              <Link href={`${base}/${o.slug}`} className="underline">{o.name}</Link>
            </span>
          ))}.
        </p>
        )}
      </div>
    </div>
  );
}
