"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CountUp } from "@/components/CountUp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" };
const line = "color-mix(in srgb, var(--foreground) 22%, transparent)";
const edge = { borderColor: "var(--border-light)" };

/** The dotted stage each demo plays on. */
function Panel({ children }) {
  return (
    <div
      className="relative flex h-[170px] items-center justify-center overflow-hidden rounded-md"
      style={{ background: "var(--section-bg)", backgroundImage: "radial-gradient(var(--border-light) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}

// ── 1. Live job search: a query types itself, then results appear ──
const RESULTS = [
  ["/logos/greenhouse.svg", "ML Engineer", "Remote", 0],
  ["/logos/lever.png", "Data Scientist", "Berlin", 0.15],
  ["/logos/ashby.svg", "AI Platform Engineer", "London", 0.3],
];

function SearchVisual() {
  return (
    <Panel>
      <div className="w-[80%] space-y-2.5">
        <div className="flex items-center gap-2 rounded-md border px-3 py-2 text-[12px]" style={{ ...edge, background: "var(--card-bg)" }}>
          <svg viewBox="0 0 24 24" {...icon} className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--accent-dim)" }}>
            <circle cx="11" cy="11" r="6.5" />
            <path d="M20 20l-4.2-4.2" />
          </svg>
          <span className="type-line font-mono" style={{ color: "var(--foreground)" }}>
            machine learning
          </span>
        </div>
        {RESULTS.map(([logo, title, place, d]) => (
          <div
            key={title}
            className="row-pop flex items-center gap-3 rounded-md border px-3 py-2"
            style={{ ...edge, background: "var(--card-bg)", "--d": `${d}s` }}
          >
            <span className="flex h-4 w-14 shrink-0 items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt="" className="max-h-3 w-auto max-w-full object-contain" draggable={false} />
            </span>
            <span className="min-w-0 flex-1 truncate text-[11px] font-medium" style={{ color: "var(--foreground)" }}>
              {title}
            </span>
            <span className="font-mono text-[9px]" style={{ color: "var(--accent-dim)" }}>
              {place}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

// ── 2. Resume tailoring: keywords in a job post light up in the resume ──
function Doc({ label, children }) {
  return (
    <div className="w-[104px] rounded-[5px] border p-2.5 shadow-sm" style={{ ...edge, background: "var(--card-bg)" }}>
      <p className="mb-2 font-mono text-[7px] uppercase tracking-tight" style={{ color: "var(--accent-dim)" }}>
        {label}
      </p>
      <div className="space-y-[6px]">{children}</div>
    </div>
  );
}

function Bar({ w = 100, keyword = false, sweep = false, d = 0 }) {
  if (sweep) {
    return (
      <span className="relative block h-[3px] rounded-full" style={{ width: `${w}%`, background: line }}>
        <span className="hl-sweep absolute inset-0 rounded-full" style={{ background: "var(--accent)", "--d": `${d}s` }} />
      </span>
    );
  }
  return <span className="block h-[3px] rounded-full" style={{ width: `${w}%`, background: keyword ? "var(--accent)" : line }} />;
}

function TailorVisual() {
  return (
    <Panel>
      <div className="flex items-center gap-3">
        <Doc label="Job post">
          <Bar />
          <Bar w={82} keyword />
          <Bar />
          <Bar w={64} keyword />
          <Bar w={90} />
          <Bar w={48} keyword />
        </Doc>

        <svg viewBox="0 0 40 12" className="h-3 w-10 shrink-0" fill="none">
          <path d="M2 6h30" stroke="var(--accent)" strokeWidth="1.5" className="flow-dash" />
          <path d="M31 2l6 4-6 4" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <Doc label="Your resume">
          <Bar />
          <Bar w={82} sweep d={0} />
          <Bar />
          <Bar w={64} sweep d={0.3} />
          <Bar w={90} />
          <Bar w={48} sweep d={0.6} />
        </Doc>
      </div>
    </Panel>
  );
}

// ── 3. Keyword match score: a gauge fills and the number counts up ──
function ScoreVisual() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const chips = [
    ["python", true],
    ["pytorch", true],
    ["aws", true],
    ["kubernetes", false],
  ];
  return (
    <Panel>
      <div ref={ref} className="flex flex-col items-center gap-4">
        <div className="relative h-[112px] w-[112px]">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border)" strokeWidth="7" />
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="7"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 0.87 } : { pathLength: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-mono text-[24px]" style={{ color: "var(--foreground-strong)" }}>
            {inView ? <CountUp to={87} suffix="%" /> : "0%"}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          {chips.map(([k, hit], i) => (
            <motion.span
              key={k}
              className={`rounded-md border px-2 py-0.5 font-mono text-[9px] ${hit ? "" : "border-dashed"}`}
              style={
                hit ? { background: "var(--accent-soft)", borderColor: "transparent", color: "var(--foreground-strong)" } : { ...edge, color: "var(--muted)" }
              }
              initial={{ opacity: 0, y: 6 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.4, delay: 0.9 + i * 0.12 }}
            >
              {k}
            </motion.span>
          ))}
        </div>
      </div>
    </Panel>
  );
}

// ── 4. ATS-friendly exports: three formats prepare one after another ──
const FILES = [
  ["DOCX", "resume.docx", 0],
  ["PDF", "resume.pdf", 0.25],
  ["TXT", "resume.txt", 0.5],
];

function ExportVisual() {
  return (
    <Panel>
      <div className="w-[76%] space-y-2.5">
        {FILES.map(([ext, name, d]) => (
          <div key={ext} className="flex items-center gap-3 rounded-md border px-3 py-2" style={{ ...edge, background: "var(--card-bg)" }}>
            <span
              className="flex h-7 w-8 shrink-0 items-center justify-center rounded-[4px] font-mono text-[8px] font-bold text-white"
              style={{ background: "var(--accent)" }}
            >
              {ext}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium" style={{ color: "var(--foreground)" }}>
                {name}
              </p>
              <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full" style={{ background: "var(--border)" }}>
                <div className="bar-fill h-full w-full rounded-full" style={{ background: "var(--accent)", "--d": `${d}s` }} />
              </div>
            </div>
            <svg viewBox="0 0 24 24" {...icon} strokeWidth={2.2} className="check-in h-4 w-4 shrink-0" style={{ color: "var(--accent)", "--d": `${d}s` }}>
              <path d="M5 12.5l4.2 4.2L19 7" />
            </svg>
          </div>
        ))}
      </div>
    </Panel>
  );
}

const FEATURES = [
  {
    title: "Live job search",
    body: "Open roles pulled from company job boards, with no duplicates. Search by keyword and location.",
    visual: <SearchVisual />,
  },
  {
    title: "Custom job tailoring",
    body: "Paste any job description, even one we do not list, and get your resume rewritten around it using only facts from your own resume.",
    visual: <TailorVisual />,
  },
  {
    id: "ats-check",
    title: "ATS keyword check",
    body: "Check your resume against a job before you apply. See which keywords it already covers, which are missing, and your match score.",
    visual: <ScoreVisual />,
  },
  {
    title: "ATS-friendly exports",
    body: "Download a clean, single-column DOCX or PDF, or copy plain text for application forms.",
    visual: <ExportVisual />,
  },
];

/** The project's headline features as animated demo cards. */
export function Features() {
  return (
    <section id="features" className="scroll-mt-[120px] border-t px-6 py-10 md:px-10" style={{ borderColor: "var(--border)" }}>
      <Reveal className="mx-auto flex max-w-[760px] flex-col items-center gap-3 text-center">
        <Eyebrow>Features</Eyebrow>
        <h2 className="display text-[34px] md:text-[46px] xl:text-[52px]" style={{ color: "var(--foreground-strong)" }}>
          Everything you need from search to submit
        </h2>
        <p className="text-[17px] leading-[1.5]" style={{ color: "var(--muted)" }}>
          Find the right roles, tailor your resume to each one, and download it ready to send.
        </p>
      </Reveal>

      <div className="mx-auto mt-7 grid max-w-[1180px] gap-3 md:grid-cols-2">
        {FEATURES.map((f, i) => (
          <Parallax key={f.title} distance={i % 2 ? 28 : -14} className="h-full">
          <Reveal from={i % 2 ? "right" : "left"} className="h-full">
            <div
              id={f.id}
              className="flex h-full scroll-mt-[120px] flex-col rounded-xl border p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_var(--card-hover-shadow)]"
              style={{ borderColor: "var(--border)", background: "var(--card-bg)" }}
            >
              {f.visual}
              <div className="px-3 pb-3 pt-3.5">
                <h3 className="text-[17px] font-medium tracking-[-0.01em]" style={{ color: "var(--foreground)" }}>
                  {f.title}
                </h3>
                <p className="mt-1 text-[14px] leading-[1.45]" style={{ color: "var(--muted)" }}>
                  {f.body}
                </p>
              </div>
            </div>
          </Reveal>
          </Parallax>
        ))}
      </div>
    </section>
  );
}
