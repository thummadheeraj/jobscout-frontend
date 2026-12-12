"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { PLANS } from "@/lib/billing";

// Prices come from the pricing page data, so these answers never drift from it.
const [, MONTHLY, YEARLY] = PLANS;

const QUESTIONS = [
  [
    "How do I get started?",
    "Create an account, tell us your name, target role and skills, and add your resume. Then browse jobs, or paste one to tailor your resume to it.",
  ],
  [
    "Is JobScout free?",
    `The ATS resume check is free, with no card and no limit. Pro unlocks job search, resume tailoring, templates and DOCX or PDF downloads. It costs ${MONTHLY.price} a month, or ${YEARLY.price} a year (about $6.58 a month).`,
  ],
  [
    "What is the difference between Free and Pro?",
    "Free gives you the ATS check: paste or upload your resume, add a job description, and see your keyword match score and the keywords you are missing. Pro adds live job search, resume tailoring for each job, resume templates, and DOCX and PDF downloads.",
  ],
  [
    "Does the ATS check use AI, and does it keep my resume?",
    "No AI is involved. It compares the words in your resume with the words in the job description, right in your browser. Nothing you paste or upload to the ATS check is sent to us or saved.",
  ],
  [
    "Is JobScout the same as ChatGPT?",
    "No. ChatGPT is a general chat assistant. JobScout is built for one job: it finds open roles, rewrites your resume for each one using only facts you gave it, shows which keywords are missing, and exports a clean ATS-friendly file. You do not have to write prompts or paste things back and forth.",
  ],
  [
    "Do I need to add a resume before I can use JobScout?",
    "No. You can skip it during setup. The ATS check works with a resume you paste or upload on the spot. You only need a resume on your profile when you want to tailor one, and you can add it later.",
  ],
  [
    "What resume formats can I upload?",
    "PDF, DOCX or plain text (TXT) files, up to 5 MB, or you can paste your resume as text. If your PDF is a scan with no selectable text, paste the text instead.",
  ],
  [
    "Where does JobScout get its jobs?",
    "Open roles are pulled from public company job boards such as Greenhouse, Lever, Ashby, Workable, SmartRecruiters and Workday, with duplicates removed.",
  ],
  ["Can I tailor for a job that is not listed?", "Yes. Paste any job description and get your resume rewritten around it, or pick one of the roles we list."],
  [
    "Does JobScout make things up on my resume?",
    "No. Tailoring rewrites what is already true about you. It never adds skills, jobs, or numbers you did not provide.",
  ],
  [
    "What is the keyword match score?",
    "It shows which keywords from the job your resume already covers and which ones are missing, so you can see what to work in before you apply.",
  ],
  [
    "Will my resume get past an ATS?",
    "Exports are clean, single-column documents, which applicant tracking systems read most reliably. Every company configures its system differently, so we can't promise how any one of them will treat your resume.",
  ],
  [
    "Will JobScout get me an interview?",
    "We can't promise that. JobScout helps your resume match the role and helps you apply early, but hiring decisions depend on many things. The figures on this page come from outside research, not from JobScout results.",
  ],
  ["What can I download?", "A clean, single-column DOCX or PDF, or plain text to paste into application forms. Exports are generated on demand and not kept."],
  ["Does JobScout keep my resume file?", "No. Your upload is read for its text and then discarded. Only the text is saved to your profile."],
  [
    "Can I cancel my subscription?",
    "Yes, any time. You keep Pro until the end of the period you have already paid for. You can also delete your account whenever you like from your profile.",
  ],
  [
    "Is it safe to pay on JobScout?",
    "Payments are handled by our payment provider, so your card details never reach JobScout. Your receipts and billing history come from them.",
  ],
  ["How do I delete my data from JobScout?", "Remove your resume text or your whole account whenever you like from your profile."],
];

function Item({ q, a, open, onToggle, id }) {
  return (
    <div className="border-b" style={{ borderColor: "var(--border)" }}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`faq-${id}`}
          className="flex w-full cursor-pointer items-center justify-between gap-6 py-4 text-left"
        >
          <span className="text-[17px] font-medium" style={{ color: "var(--foreground-strong)" }}>
            {q}
          </span>
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-200"
            style={{
              borderColor: open ? "var(--accent)" : "var(--border-light)",
              background: open ? "var(--accent)" : "transparent",
              color: open ? "#fff" : "var(--foreground)",
            }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 12 12"
              className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-45" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <path d="M6 1.5v9M1.5 6h9" />
            </svg>
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-${id}`}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="max-w-[620px] pb-5 text-[15px] leading-[1.55]" style={{ color: "var(--muted)" }}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Common questions as an accordion, one open at a time. */
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="scroll-mt-[120px] border-t px-6 py-14 md:px-10" style={{ borderColor: "var(--border)" }}>
      <Reveal className="mx-auto flex max-w-[720px] flex-col items-center gap-4 text-center">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="display text-[40px] md:text-[52px]" style={{ color: "var(--foreground-strong)" }}>
          Questions, answered
        </h2>
        <p className="text-[17px] leading-[1.5]" style={{ color: "var(--muted)" }}>
          What it does, what it keeps, and what it never does.
        </p>
      </Reveal>

      <Reveal delay={0.08} className="mx-auto mt-8 max-w-[760px]">
        <div className="border-t" style={{ borderColor: "var(--border)" }}>
          {QUESTIONS.map(([q, a], i) => (
            <Item key={q} id={i} q={q} a={a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
