"use client";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink, GuestOnly } from "@/components/layout/AuthContext";

const edge = { borderColor: "var(--border)" };

export function AtsHero() {
  return (
    <section className="px-6 pb-12 pt-16 text-center md:px-10 md:pt-20">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="mx-auto flex max-w-[820px] flex-col items-center gap-5">
        <Eyebrow>ATS Checker</Eyebrow>
        <h1 className="display text-balance text-[44px] sm:text-6xl md:text-7xl" style={{ color: "var(--foreground-strong)" }}>
          Free ATS Resume Checker
        </h1>
        <p className="max-w-[640px] text-[17px] leading-[1.5] text-balance" style={{ color: "var(--muted)" }}>
          Compare your resume to any job description. Get a match score and the exact keywords you are missing, before you apply.
        </p>
        <a href="#checker" className="inline-flex min-h-[44px] items-center rounded-full px-6 text-sm font-medium text-white transition-colors hover:opacity-90" style={{ background: "var(--accent)" }}>
          Check your score
        </a>
      </motion.div>
    </section>
  );
}

const BADGES = ["Free tool", "No login required", "Instant results", "Keyword matching", "PDF, DOCX or TXT upload", "Category breakdown", "Nothing stored"];

export function AtsBadges() {
  const row = BADGES.map((b) => (
    <span key={b} className="flex shrink-0 items-center gap-2 whitespace-nowrap px-6 py-3 font-mono text-xs uppercase tracking-wide" style={{ color: "var(--muted-strong)" }}>
      <span className="size-1.5 rounded-full" style={{ background: "var(--accent)" }} aria-hidden="true" />
      {b}
    </span>
  ));
  return (
    <div className="marquee-wrap overflow-hidden border-y [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]" style={edge} aria-label={BADGES.join(", ")}>
      <div className="marquee flex w-max" aria-hidden="true">
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </div>
    </div>
  );
}

const STAGES = [
  ["Resumes submitted", 100],
  ["Pass the keyword filter", 55],
  ["Reach a recruiter", 25],
];

export function AtsFunnel() {
  return (
    <section className="px-6 py-14 md:px-10">
      <Reveal className="mx-auto max-w-[760px]">
        <div className="wire-card p-6 md:p-8">
          <ul className="space-y-3" aria-label="Illustration of how resumes are filtered">
            {STAGES.map(([name, w], i) => (
              <li key={name}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${w}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.2, ease: "easeOut" }}
                  className="flex h-11 items-center overflow-hidden whitespace-nowrap rounded-md px-4 text-sm font-medium"
                  style={{ background: i === 2 ? "var(--accent)" : `color-mix(in srgb, var(--accent) ${30 + i * 0}%, var(--card-bg))`, color: i === 2 ? "#fff" : "var(--foreground-strong)" }}
                >
                  {name}
                </motion.div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-center text-[15px]" style={{ color: "var(--muted)" }}>
            Many resumes never reach a human. Fix the keywords first, then apply.
          </p>
          <p className="mt-1 text-center text-[11px]" style={{ color: "var(--accent-dim)" }}>
            Illustration only. Real filtering varies by employer and system.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

export function WhatIsAts() {
  return (
    <section className="border-t px-6 py-14 md:px-10" style={edge}>
      <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-2">
        <Reveal from="left" className="space-y-4">
          <Eyebrow>The basics</Eyebrow>
          <h2 className="display text-[34px] md:text-[44px]" style={{ color: "var(--foreground-strong)" }}>
            What is an ATS?
          </h2>
          <p className="text-[16px] leading-[1.6]" style={{ color: "var(--muted)" }}>
            An applicant tracking system is software employers use to collect, sort and search applications. Many of them let recruiters filter candidates by keywords, skills and job titles.
          </p>
          <p className="text-[16px] leading-[1.6]" style={{ color: "var(--muted)" }}>
            If your resume does not use the language in the job posting, a qualified application can be easy to miss. This checker shows which of the posting&apos;s keywords your resume already covers.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <ButtonLink href="/templates" variant="outline">Browse templates</ButtonLink>
            <CtaLink variant="outline">Tailor with JobScout</CtaLink>
          </div>
        </Reveal>

        <Reveal from="right">
          <div className="wire-card relative mx-auto max-w-[360px] overflow-hidden p-5" aria-hidden="true">
            <div className="space-y-2.5">
              {[92, 70, 85, 60, 78, 50, 88, 66].map((w, i) => (
                <div key={i} className="relative h-2 rounded-full" style={{ width: `${w}%`, background: "var(--border-light)" }}>
                  {i % 3 === 1 && <span className="absolute inset-0 rounded-full" style={{ background: "var(--accent)" }} />}
                </div>
              ))}
            </div>
            <motion.div
              className="absolute inset-x-0 h-14"
              style={{ background: "linear-gradient(transparent, var(--accent-soft), transparent)", borderBottom: "1.5px solid var(--accent)" }}
              initial={{ top: "-10%" }}
              animate={{ top: ["-10%", "85%", "-10%"] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="h-24" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const TIPS = [
  ["Use the posting's exact keywords", "If the job says \"CI/CD\" and you do that work, write \"CI/CD\", not a paraphrase."],
  ["Include acronyms and full terms", "Write both \"machine learning (ML)\" so either search finds you."],
  ["Stick to a single column", "Columns, tables and text boxes can scramble the reading order."],
  ["Skip images, headers and footers", "Put contact details in the main body. Some parsers ignore headers."],
  ["Tailor every application", "Reorder and reword your real experience to match each job."],
  ["Use standard section headings", "\"Experience\", \"Education\" and \"Skills\" are the easiest to read."],
];

export function AtsTips() {
  return (
    <section className="border-t px-6 py-14 md:px-10" style={edge}>
      <Reveal className="mx-auto flex max-w-[720px] flex-col items-center gap-3 text-center">
        <Eyebrow>Tips</Eyebrow>
        <h2 className="display text-[34px] md:text-[46px]" style={{ color: "var(--foreground-strong)" }}>
          How to beat ATS filters
        </h2>
        <p className="text-[17px] leading-[1.5]" style={{ color: "var(--muted)" }}>
          Practical habits that get your resume read by a person.
        </p>
      </Reveal>
      <ol className="mx-auto mt-9 grid max-w-[1100px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TIPS.map(([t, d], i) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="wire-card p-5"
          >
            <span className="font-mono text-xs" style={{ color: "var(--accent)" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-[17px] font-medium" style={{ color: "var(--foreground-strong)" }}>
              {t}
            </h3>
            <p className="mt-1 text-[14px] leading-[1.5]" style={{ color: "var(--muted)" }}>
              {d}
            </p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

export function AtsCta() {
  return (
    <section className="border-t px-6 py-16 text-center md:px-10" style={edge}>
      <Reveal className="mx-auto flex max-w-[640px] flex-col items-center gap-5">
        <h2 className="display text-[34px] md:text-[44px]" style={{ color: "var(--foreground-strong)" }}>
          Fix it in seconds, not hours
        </h2>
        <CtaLink>Build your resume free</CtaLink>
        <GuestOnly><p className="-mt-2 text-[13px]" style={{ color: "var(--muted)" }}>
          Free sign up. No credit card required.
        </p></GuestOnly>
      </Reveal>
    </section>
  );
}

const FAQ = [
  ["Is this ATS checker really free?", "Yes. There is no login and no limit on how many times you can check."],
  ["How accurate is it?", "It matches keywords between your resume and the job description. That is a useful estimate, but every employer's system works a little differently, so treat the score as a guide."],
  ["What score should I aim for?", "There is no universal cutoff. Aim for 80 or higher on roles you really want, and make sure every keyword you add is true."],
  ["Does formatting affect the result?", "This tool checks keywords, not layout. Still, keep your resume to one column with standard headings so it parses cleanly."],
  ["Should I stuff my resume with keywords?", "No. Use the posting's terms naturally, only for skills and experience you actually have."],
  ["Can I upload a PDF?", "Yes. Use the Upload tab for PDF, DOCX or TXT files up to 5 MB. Scanned images cannot be read, so paste the text instead."],
  ["What kinds of keywords does it check?", "Languages, frameworks, cloud and DevOps, databases, AI and data, APIs and architecture, and soft skills, plus other terms repeated in the posting."],
  ["Do you store my resume or the job description?", "No. Everything is processed in your browser. Nothing is uploaded, sent or saved."],
];

export function AtsFaq() {
  return (
    <section className="border-t px-6 py-14 md:px-10" style={edge}>
      <Reveal className="mx-auto flex max-w-[720px] flex-col items-center gap-3 text-center">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="display text-[34px] md:text-[46px]" style={{ color: "var(--foreground-strong)" }}>
          Common questions
        </h2>
      </Reveal>
      <div className="mx-auto mt-8 max-w-[760px] divide-y rounded-xl border" style={{ borderColor: "var(--border)", background: "var(--card-bg)" }}>
        {FAQ.map(([q, a]) => (
          <details key={q} className="group px-5 py-4" style={edge}>
            <summary className="flex min-h-[28px] cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-medium" style={{ color: "var(--foreground-strong)" }}>
              {q}
              <svg className="shrink-0 transition-transform group-open:rotate-45" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p className="mt-2 text-[15px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              {a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
