"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { checkResume } from "./keywords";
import { useAuthed } from "@/components/layout/AuthContext";
import { getMyProfile } from "@/lib/profile";
import { StandardResumeCard } from "@/components/StandardResumeCard";
import { extractText } from "./extract";
import { CtaLink, GuestOnly } from "@/components/layout/AuthContext";

const label = "font-mono text-xs uppercase tracking-[0.14em]";
const area = "themed-input glow-input w-full resize-y border bg-transparent px-4 py-3 text-sm font-light leading-relaxed";

function Chip({ children, hit }) {
  return (
    <span
      className={`rounded-md border px-2.5 py-1 font-mono text-xs ${hit ? "" : "border-dashed"}`}
      style={hit ? { background: "var(--accent-soft)", borderColor: "transparent", color: "var(--foreground-strong)" } : { borderColor: "var(--border-light)", color: "var(--muted-strong)" }}
    >
      {children}
    </span>
  );
}

function verdict(score) {
  if (score >= 80) return ["Strong match", "Your resume covers most of what this job asks for."];
  if (score >= 60) return ["Decent match", "A few important keywords are missing. Add the ones that are true for you."];
  return ["Needs work", "Many of the job's keywords are missing. Tailor your resume to this posting."];
}

function Tabs({ value, onChange }) {
  return (
    <div role="tablist" aria-label="Resume input" className="inline-flex rounded-full p-0.5" style={{ background: "var(--pill-bg)" }}>
      {["Paste", "Upload"].map((t) => (
        <button
          key={t}
          type="button"
          role="tab"
          aria-selected={value === t}
          onClick={() => onChange(t)}
          className="min-h-[36px] cursor-pointer rounded-full px-4 text-sm transition-colors"
          style={value === t ? { background: "var(--card-bg)", color: "var(--foreground-strong)", boxShadow: "0 1px 3px var(--card-hover-shadow)" } : { color: "var(--muted)" }}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

const years = (n) => `${n} ${n === 1 ? "year" : "years"}`;

/** Whether the resume shows the years of experience the job asks for. Shown only when the job states a number. */
function Experience({ exp }) {
  const { required, found, meets } = exp;
  const tone = meets === true ? "var(--accent)" : meets === false ? "#dc2626" : "var(--muted)";
  const verdict = meets === true ? "Meets the requirement" : meets === false ? "Below the requirement" : "Could not tell";
  const detail =
    found === null
      ? "We could not find years of experience in your resume. Add dates to each job, or state your years in the summary."
      : meets
        ? `Your resume shows about ${years(found)}.`
        : `Your resume shows about ${years(found)}. If you have more, make sure every job has dates.`;
  return (
    <div className="rounded-lg border p-4" style={{ borderColor: "var(--border-light)" }}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className={label} style={{ color: "var(--muted)" }}>
          Experience
        </h2>
        <span className="text-sm font-medium" style={{ color: tone }}>
          {verdict}
        </span>
      </div>
      <p className="mt-2 text-sm" style={{ color: "var(--foreground)" }}>
        The job asks for {years(required)} or more. {detail}
      </p>
      <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
        Estimated from the dates and wording in your resume. It does not change the keyword score.
      </p>
    </div>
  );
}

function Results({ result, onReset, onTailor }) {
  const [title, note] = verdict(result.score);
  const authed = useAuthed();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`wire-card p-6 md:p-8 ${authed ? "" : "mx-auto max-w-[1100px]"}`}
      aria-live="polite"
    >
      <div className="grid gap-8 md:grid-cols-[220px_1fr]">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="relative h-[170px] w-[170px]">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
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
                animate={{ pathLength: result.score / 100 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="display text-5xl" style={{ color: "var(--foreground-strong)" }}>
                {result.score}
              </span>
              <span className="text-xs" style={{ color: "var(--muted)" }}>
                out of 100
              </span>
            </div>
          </div>
          <p className="text-lg font-medium" style={{ color: "var(--foreground-strong)" }}>
            {title}
          </p>
          <p className="text-sm leading-snug" style={{ color: "var(--muted)" }}>
            {note}
          </p>
        </div>

        <div className="min-w-0 space-y-6">
          {result.total === 0 ? (
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              We could not find keywords in that job description. Paste the full posting and try again.
            </p>
          
          ) : (
            <>
              {result.experience && <Experience exp={result.experience} />}

              <div>
                <h2 className={`${label} mb-3`} style={{ color: "var(--muted)" }}>
                  Category breakdown
                </h2>
                <ul className="space-y-3">
                  {result.categories.map((c) => (
                    <li key={c.name}>
                      <div className="mb-1 flex items-baseline justify-between text-sm">
                        <span style={{ color: "var(--foreground)" }}>{c.name}</span>
                        <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                          {c.matched}/{c.total} · {c.pct}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full" style={{ background: "var(--border)" }} role="img" aria-label={`${c.name}: ${c.pct}% covered`}>
                        <motion.div className="h-full rounded-full" style={{ background: "var(--accent)" }} initial={{ width: 0 }} animate={{ width: `${c.pct}%` }} transition={{ duration: 0.9, ease: "easeOut" }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className={`${label} mb-2`} style={{ color: "var(--muted)" }}>
                  Missing keywords ({result.missing.length})
                </h2>
                <div className="flex flex-wrap gap-2">
                  {result.missing.length ? result.missing.map((k) => <Chip key={k}>{k}</Chip>) : <span className="text-sm" style={{ color: "var(--muted)" }}>Nothing missing.</span>}
                </div>
                {result.missing.length > 0 && (
                  <p className="mt-2 text-xs" style={{ color: "var(--muted)" }}>
                    Add a keyword only if it is true for you. Do not stuff in words you cannot back up.
                  </p>
                )}
              </div>

              <div>
                <h2 className={`${label} mb-2`} style={{ color: "var(--muted)" }}>
                  Found in your resume ({result.matched.length})
                </h2>
                <div className="flex flex-wrap gap-2">
                  {result.matched.length ? result.matched.map((k) => <Chip key={k} hit>{k}</Chip>) : <span className="text-sm" style={{ color: "var(--muted)" }}>None yet.</span>}
                </div>
              </div>
            </>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t pt-4" style={{ borderColor: "var(--border)" }}>
            {authed ? (
              <ButtonLink href="/tailor" onClick={onTailor}>
                Tailor my resume to this job
              </ButtonLink>
            ) : (
              <CtaLink authedLabel="Tailor my resume">Tailor my resume to this job</CtaLink>
            )}
            <Button variant="outline" onClick={onReset}>
              Check another
            </Button>
          </div>
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            This is a keyword estimate, not the exact score any employer&apos;s system will give.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/** Paste or upload a resume, paste a job description, get a keyword match score. Nothing leaves the browser. */
export function AtsChecker() {
  const authed = useAuthed();
  const [profileLoading, setProfileLoading] = useState(authed);
  const [tab, setTab] = useState("Paste");
  const [resume, setResume] = useState("");
  const [fileName, setFileName] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [reading, setReading] = useState(false);
  const [drag, setDrag] = useState(false);
  const input = useRef(null);
  const ready = resume.trim().length > 40 && job.trim().length > 40;

  // Signed-in users check their standard resume, the one saved in the profile.
  useEffect(() => {
    if (!authed) return;
    let live = true;
    getMyProfile()
      .then(({ profile }) => live && setResume(profile?.resume_text ?? ""))
      .catch(() => {})
      .finally(() => live && setProfileLoading(false));
    return () => {
      live = false;
    };
  }, [authed]);

  function sendToTailor() {
    try {
      sessionStorage.setItem("js_pending_job", JSON.stringify({ title: "", company: "", description: job }));
    } catch {
      /* storage unavailable */
    }
  }

  async function take(file) {
    if (!file) return;
    setError("");
    setReading(true);
    try {
      setResume(await extractText(file));
      setFileName(file.name);
    } catch (e) {
      setFileName("");
      setError(e instanceof Error ? e.message : "Could not read that file.");
    } finally {
      setReading(false);
    }
  }

  function run(e) {
    e.preventDefault();
    setResult(checkResume(resume, job));
    requestAnimationFrame(() => document.getElementById("ats-result")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  function reset() {
    setResult(null);
    document.getElementById("checker")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section id="checker" className={authed ? "scroll-mt-[100px]" : "scroll-mt-[100px] border-t px-6 py-14 md:px-10"} style={authed ? undefined : { borderColor: "var(--border)" }}>
      {authed ? (
        <div className="mb-2">
          <h1 className="display mb-1 text-4xl" style={{ color: "var(--foreground-strong)" }}>
            ATS Check
          </h1>
          <p className="text-sm font-light" style={{ color: "var(--muted)" }}>
            Checks your standard resume against a job description and shows which keywords you are missing.
          </p>
        </div>
      ) : (
        <div className="mx-auto flex max-w-[720px] flex-col items-center gap-3 text-center">
          <Eyebrow>Analyze</Eyebrow>
          <h2 className="display text-[34px] md:text-[46px]" style={{ color: "var(--foreground-strong)" }}>
            Paste your resume and job description
          </h2>
        </div>
      )}

      <form onSubmit={run} className={authed ? "mt-6" : "mx-auto mt-9 max-w-[1100px]"}>
        <div className={authed ? "space-y-5" : "grid gap-5 md:grid-cols-2"}>
          <div>
            <div className="mb-2 flex min-h-[36px] items-center justify-between gap-3">
              <span className={label} style={{ color: "var(--muted)" }}>
                Your resume
              </span>
              {!authed && <Tabs value={tab} onChange={setTab} />}
            </div>

            {authed ? (
              <StandardResumeCard loading={profileLoading} text={resume} />
            ) : tab === "Paste" ? (
              <>
                <textarea
                  aria-label="Your resume"
                  rows={13}
                  className={area}
                  style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }}
                  placeholder="Paste your resume text here"
                  value={resume}
                  onChange={(e) => {
                    setResume(e.target.value);
                    setFileName("");
                  }}
                />
                <p className="mt-1 text-right font-mono text-[11px]" style={{ color: "var(--muted)" }}>
                  {resume.length.toLocaleString()} characters
                </p>
              </>
            ) : (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDrag(true);
                }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDrag(false);
                  take(e.dataTransfer.files?.[0]);
                }}
                className="flex h-[300px] flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-6 text-center transition-colors"
                style={{ borderColor: drag ? "var(--accent)" : "var(--border-light)", background: drag ? "var(--accent-soft)" : "transparent" }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" />
                </svg>
                <p className="text-base font-medium" style={{ color: "var(--foreground-strong)" }}>
                  {reading ? "Reading your file…" : fileName ? fileName : "Upload your resume"}
                </p>
                <p className="text-sm" style={{ color: "var(--muted)" }}>
                  {fileName ? `${resume.length.toLocaleString()} characters read` : "PDF, DOCX or TXT, up to 5 MB"}
                </p>
                <input ref={input} type="file" accept=".pdf,.docx,.txt" className="sr-only" aria-label="Choose a resume file" onChange={(e) => take(e.target.files?.[0])} />
                <Button type="button" variant="outline" onClick={() => input.current?.click()} disabled={reading}>
                  {fileName ? "Choose a different file" : "Choose file"}
                </Button>
              </div>
            )}
            {error && (
              <p role="alert" className="mt-2 text-sm" style={{ color: "#dc2626" }}>
                {error}
              </p>
            )}
          </div>

          <div>
            <div className="mb-2 flex min-h-[36px] items-center">
              <label htmlFor="ats-job" className={label} style={{ color: "var(--muted)" }}>
                Job description
              </label>
            </div>
            <textarea
              id="ats-job"
              rows={13}
              className={area}
              style={{ borderColor: "var(--border-light)", color: "var(--foreground)" }}
              placeholder="Paste the job description here"
              value={job}
              onChange={(e) => setJob(e.target.value)}
            />
            <p className="mt-1 text-right font-mono text-[11px]" style={{ color: "var(--muted)" }}>
              {job.length.toLocaleString()} characters
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-2">
          <Button type="submit" disabled={!ready} className="px-8!">
            Check ATS score
          </Button>
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            {authed ? "The check runs in your browser. The job description you paste is not sent or saved." : "Free, no login. Runs in your browser. Nothing you paste or upload is sent or saved."}
          </p>
        </div>
      </form>

      {result && (
        <div id="ats-result" className="mt-12 scroll-mt-[100px]">
          <Results result={result} onReset={reset} onTailor={sendToTailor} />
        </div>
      )}
    </section>
  );
}
