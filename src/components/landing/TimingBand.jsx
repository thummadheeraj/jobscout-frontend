"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CountUp } from "@/components/CountUp";
import { ButtonLink } from "@/components/ui/Button";
import { NotchTab } from "@/components/ui/NotchTab";

const MILESTONES = [
  { when: "48 hours", stat: { to: 45, suffix: "%" }, text: "of applications go to jobs posted in the last 48 hours" },
  { when: "96 hours", stat: { to: 60, suffix: "%" }, text: "go to jobs posted in the last 96 hours" },
  { when: "Day 5+", hot: true, stat: { word: "Fewer" }, text: "applications reach older postings" },
];

const Mono = ({ children, accent, className = "" }) => (
  <span className={`font-mono text-[11px] uppercase tracking-wide ${className}`} style={{ color: accent ? "var(--accent)" : "#9ca3af" }}>
    {children}
  </span>
);

/** One milestone: a flag with the stat, a stem, and a node on the track. */
function Milestone({ m, inView }) {
  const { to, suffix, decimals = 0, word } = m.stat;
  return (
    <li className="relative flex flex-col items-center text-center">
      <div
        className="flex w-full max-w-[300px] flex-col items-center justify-center rounded-xl px-4 py-3 md:h-[118px]"
        style={{ background: "#ffffff" }}
        role="group"
        aria-label={`${word ?? `${to}${suffix}`} ${m.text}`}
      >
        <p className="display text-[36px] leading-none" style={{ color: "var(--accent)" }} aria-hidden="true">
          {word ?? (inView ? <CountUp to={to} suffix={suffix} decimals={decimals} /> : `${(0).toFixed(decimals)}${suffix}`)}
        </p>
        <p className="mt-2 text-[13px] leading-[1.4]" style={{ color: "#545454" }}>
          {m.text}
        </p>
      </div>

      {/* stem and node sit on the track (wide screens) */}
      <span className="hidden h-6 w-[1.5px] md:block" style={{ background: "var(--accent)" }} aria-hidden="true" />
      <span className="relative z-10 hidden h-4 w-4 md:block" aria-hidden="true">
        {m.hot && (
          <span className="absolute inset-0 animate-ping rounded-full motion-reduce:animate-none" style={{ background: "var(--accent)", opacity: 0.35 }} />
        )}
        <span
          className="absolute inset-0 rounded-full border-2"
          style={{ borderColor: "var(--accent)", background: m.hot ? "var(--accent)" : "var(--card-bg)" }}
        />
      </span>

      <Mono accent={m.hot} className="mt-2.5">
        {m.when}
      </Mono>
    </li>
  );
}

/** A track from "posted" toward day 30. It fills in orange up to the day-5 milestone when scrolled into view. */
function Timeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <ol ref={ref} className="relative mx-auto mt-8 grid max-w-[980px] gap-6 md:grid-cols-3 md:gap-0">
      <div className="pointer-events-none absolute inset-x-0 top-[150px] hidden md:block" aria-hidden="true">
        <div className="absolute left-[16.667%] right-0 h-[3px] -translate-y-1/2 rounded-full" style={{ background: "rgba(255,255,255,0.18)" }} />
        <motion.div
          className="absolute left-[16.667%] h-[3px] w-[66.666%] origin-left -translate-y-1/2 rounded-full"
          style={{ background: "var(--accent)" }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        />
        <span
          className="absolute right-0 h-3 w-3 -translate-y-1/2 rounded-full border-2"
          style={{ borderColor: "rgba(255,255,255,0.3)", background: "#2a2925" }}
        />
        <span className="absolute right-0 top-[12px] text-right">
          <Mono>Day 30</Mono>
        </span>
      </div>
      {MILESTONES.map((m) => (
        <Milestone key={m.when} m={m} inView={inView} />
      ))}
    </ol>
  );
}

function TitleHl({ children }) {
  return <span style={{ color: "#ffffff" }}>{children}</span>;
}

/** Second centered block: the case for applying early, told as a timeline. */
export function TimingBand() {
  return (
    <div className="px-6 pb-12 md:px-10" style={{ background: "var(--dark-section)" }}>
      <NotchTab />
      <div className="mx-auto mt-12 max-w-[1180px]">
        <div className="text-center">
          <h2 className="display mx-auto max-w-4xl text-[34px] leading-[1.2] md:text-[46px] xl:text-[52px]" style={{ color: "rgba(255,255,255,0.5)" }}>
            Apply early. <TitleHl>Get seen first.</TitleHl>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-[17px] leading-[1.5] text-gray-400">
            Applications pile up fast. Nearly half of them arrive in the first two days a job is posted.
          </p>
        </div>

        <Timeline />

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <p className="text-[16px] font-medium text-white">
            Be one of the first in the pile, not one of hundreds.
          </p>
          <ButtonLink href="/signup">Start applying early</ButtonLink>
          <p className="max-w-[720px] text-[11.5px] leading-relaxed" style={{ color: "var(--accent-dim)" }}>
            Source:{" "}
            <a href="https://www.nber.org/papers/w32320" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
              Davis &amp; Samaniego de la Parra, &ldquo;Application Flows,&rdquo; NBER Working Paper 32320 (2024)
            </a>
            , using Dice.com data. It measures when applications arrive, not whether early applicants are shortlisted more often.
          </p>
        </div>
      </div>
    </div>
  );
}
