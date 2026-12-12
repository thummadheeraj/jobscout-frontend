"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CountUp } from "@/components/CountUp";
import { ButtonLink } from "@/components/ui/Button";
import { NotchTab } from "@/components/ui/NotchTab";

const ico = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };

const REASONS = [
  {
    title: "ATS-Friendly Templates",
    text: "Clean, single-column resumes that applicant tracking systems and people can read.",
    icon: <path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6" />,
    stat: { to: 27, suffix: "M", label: "people in the U.S. \u201chidden\u201d from corporate hiring processes (Harvard Business School, 2021)" },
  },
  {
    title: "Better Job Matching",
    text: "Highlight the skills and experience each recruiter is actually looking for.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.8" />
      </>
    ),
    stat: { word: "Your facts", label: "Tailoring rewords what is already true about you. Nothing is invented." },
  },
  {
    title: "Smart Keyword Optimization",
    text: "Find and naturally add the relevant keywords from the job description.",
    icon: <path d="M3 12l9-9h8v8l-9 9zM15.5 8.5h.01" />,
    stat: { word: "Keywords", label: "Recruiters screen resumes by keyword, says HBS\u2019s Joseph Fuller (Harvard Gazette, 2021)" },
  },
  {
    title: "Save Time",
    text: "Tailor your resume to every job without rewriting it by hand each time.",
    icon: (
      <>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2M9 3h6" />
      </>
    ),
    stat: { word: "Seconds", label: "to tailor a resume to a specific job with JobScout" },
  },
];

const LINE1 = "Stop Applying Blindly.";
const LINE2 = "Start Getting Noticed.";
const STEP = 0.05; // seconds per letter

/** Counts up one letter at a time once started. Shows everything at once for reduced motion. */
function useTyped(total, start) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTimeout(() => setN(total), 0);
      return;
    }
    const id = setInterval(() => setN((v) => (v >= total ? v : v + 1)), STEP * 1000);
    return () => clearInterval(id);
  }, [start, total]);
  return n;
}

/** Letters that start as a faint ghost and fill in dark as they are typed, with a caret on the latest one. */
function GhostChars({ text, offset, typed }) {
  return [...text].map((ch, i) => {
    const idx = offset + i;
    const done = idx < typed;
    return (
      <span key={i} style={{ opacity: done ? 1 : 0.16, transition: "opacity 0.15s" }}>
        {ch}
        {idx === typed - 1 && typed < LINE1.length + LINE2.length && (
          <span className="caret-blink -mr-[0.06em] ml-[0.02em] inline-block h-[0.8em] w-[3px] translate-y-[0.06em]" style={{ background: "var(--accent)" }} />
        )}
      </span>
    );
  });
}

/** Highlighter sweep behind the title, drawn once when scrolled into view. */
function TitleHl({ children }) {
  return <span style={{ color: "#ffffff" }}>{children}</span>;
}

function Card({ r, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const { stat } = r;
  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(0,0,0,0.45)]"
      style={{ borderColor: "#ffffff", background: "#ffffff" }}
    >
      <span
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "var(--accent-soft)" }}
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
          <svg viewBox="0 0 24 24" width="22" height="22" {...ico} aria-hidden="true">
            {r.icon}
          </svg>
        </span>
        <span className="font-mono text-xs tracking-wide text-[#8d8d86]" aria-hidden="true">
          {String(i + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="relative mt-6 text-[19px] font-medium leading-snug text-[#26251d]">{r.title}</h3>
      <p className="relative mb-7 mt-2 text-[14.5px] leading-[1.55] text-[#545454]">{r.text}</p>

      <div
        className="relative mt-auto border-t pt-5"
        style={{ borderColor: "#ededed" }}
        role="group"
        aria-label={`${stat.word ?? `${stat.to}${stat.suffix}`} ${stat.label}`}
      >
        <p className="display text-[40px] leading-none" style={{ color: "var(--accent)" }} aria-hidden="true">
          {stat.word ?? (inView ? <CountUp to={stat.to} suffix={stat.suffix} /> : `0${stat.suffix}`)}
        </p>
        <p className="mt-2 min-h-[4.1em] text-[12.5px] leading-snug text-[#6b6a62]">{stat.label}</p>
      </div>
    </motion.li>
  );
}

/** One centered block: a big highlighted title, four roomy cards (picture beside the explanation), and a call to action. */
export function ShowcaseBand() {
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true, margin: "-60px" });
  const typed = useTyped(LINE1.length + LINE2.length, inView);
  return (
    <div
      id="showcase"
      className="scroll-mt-[90px] px-6 pb-10 md:px-10"
      style={{ background: "var(--dark-section)" }}
    >
      <NotchTab />
      <div className="mx-auto mt-12 max-w-[1180px]">
        <div className="text-center">
          <h2
            ref={titleRef}
            className="display mx-auto max-w-4xl text-[38px] leading-[1.2] md:text-[52px] xl:text-[60px]"
            style={{ color: "rgba(255,255,255,0.5)" }}
            aria-label={`${LINE1} ${LINE2}`}
          >
            <span aria-hidden="true">
              <GhostChars text={LINE1} offset={0} typed={typed} />
              <br />
              <TitleHl delay={LINE1.length * STEP + 0.3}>
                <GhostChars text={LINE2} offset={LINE1.length} typed={typed} />
              </TitleHl>
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-[17px] leading-[1.5] text-gray-400">
            Job applications take time. Rewriting your resume for every position takes even more.
          </p>
        </div>

        <ol className="mx-auto mt-12 grid max-w-[1180px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <Card key={r.title} r={r} i={i} />
          ))}
        </ol>

        <p className="mx-auto mt-6 max-w-[760px] text-center text-[11.5px] leading-relaxed" style={{ color: "var(--accent-dim)" }}>
          Sources:{" "}
          <a href="https://www.hbs.edu/managing-the-future-of-work/Documents/research/hiddenworkers09032021.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
            Harvard Business School, Hidden Workers: Untapped Talent (2021)
          </a>
          ;{" "}
          <a href="https://news.harvard.edu/gazette/story/2021/09/new-study-says-hidden-workers-are-being-excluded/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
            Harvard Gazette interview with co-author Joseph Fuller, Sept. 15, 2021
          </a>
          . &ldquo;Your facts&rdquo; and &ldquo;Seconds&rdquo; describe JobScout, not outside data.
        </p>

        <div className="mt-4 flex justify-center">
          <ButtonLink href="/signup">Optimize My Resume →</ButtonLink>
        </div>
      </div>
    </div>
  );
}
