"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StandardResumeCard } from "@/components/StandardResumeCard";
import { Textarea } from "@/components/ui/Input";
import { CountUp } from "@/components/CountUp";
import { apiFetch, apiJson } from "@/lib/api";
import { fadeIn, fadeUp, stagger } from "@/lib/animations";
import { getMyProfile } from "@/lib/profile";
import { DEFAULT_TEMPLATE, readTemplate, saveTemplate, TemplatePicker } from "@/components/templates/TemplatePicker";
import { TEMPLATES } from "@/components/landing/ResumeTemplates";
function resumeToText(r) {
  const lines = [r.name, r.contact, "", "SUMMARY", r.summary, "", "SKILLS", r.skills.join(", "), "", "EXPERIENCE"];
  for (const x of r.experience) {
    lines.push(`${x.role}, ${x.company} (${x.period})`, ...x.bullets.map((b) => `- ${b}`), "");
  }
  lines.push("EDUCATION", ...r.education);
  // Sections kept as written, such as Projects or Certifications.
  for (const extra of r.sections ?? []) lines.push("", extra.title.toUpperCase(), ...extra.lines);
  return lines.join("\n");
}
function Chips({ items }) {
  if (!items.length) {
    return (
      <span className="text-xs" style={{ color: "var(--muted)" }}>
        None
      </span>
    );
  }
  return (
    <motion.div
      variants={{ visible: { transition: { staggerChildren: 0.04, delayChildren: 0.3 } } }}
      initial="hidden"
      animate="visible"
      className="flex flex-wrap gap-2"
    >
      {items.map((k) => (
        <motion.span key={k} variants={fadeIn}>
          <Badge>{k}</Badge>
        </motion.span>
      ))}
    </motion.div>
  );
}
export default function TailorPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [template, setTemplate] = useState(DEFAULT_TEMPLATE);
  useEffect(() => {
    getMyProfile()
      .then(({ profile }) => {
        setResumeText(profile?.resume_text ?? "");
        // A job picked on the Jobs page brings its description along.
        try {
          const pending = sessionStorage.getItem("js_pending_job");
          if (pending) {
            sessionStorage.removeItem("js_pending_job");
            const job = JSON.parse(pending);
            if (job.description) setJobDescription(job.description);
          }
        } catch {
          /* ignore malformed data */
        }
      })
      .finally(() => {
        // Restore the style picked last time, or chosen on the Templates page.
        setTemplate(readTemplate());
        setLoadingProfile(false);
      });
  }, []);
  async function generate() {
    setError(null);
    setBusy(true);
    try {
      setResult(
        await apiJson("/api/tailor", {
          method: "POST",
          body: JSON.stringify({ job_description: jobDescription, resume_text: resumeText, template }),
        }),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not tailor your resume.");
    } finally {
      setBusy(false);
    }
  }
  async function download(format) {
    if (!result) return;
    setError(null);
    try {
      const res = await apiFetch(`/api/tailor/export?format=${format}&template=${template}`, {
        method: "POST",
        body: JSON.stringify(result.resume),
      });
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = `tailored_resume.${format}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Download failed.");
    }
  }
  async function copy() {
    if (!result) return;
    await navigator.clipboard.writeText(resumeToText(result.resume));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }
  const ready = jobDescription.trim().length >= 40 && resumeText.trim().length >= 40;
  return (
    <div>
      <h1 className="display text-4xl mb-1" style={{ color: "var(--foreground-strong)" }}>
        Tailor resume
      </h1>
      <p className="text-sm font-light mb-8" style={{ color: "var(--muted)" }}>
        Paste a job description. We rewrite your standard resume around it, using only facts already in it.
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <Textarea
            id="jd"
            label="Job description"
            rows={12}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the full job posting here"
          />
          <div>
            <p className="mb-2 block font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--muted)" }}>
              Your resume
            </p>
            <StandardResumeCard loading={loadingProfile} text={resumeText} />
          </div>
          <TemplatePicker
            value={template}
            onChange={(slug) => {
              setTemplate(slug);
              saveTemplate(slug);
            }}
          />
          <Button onClick={generate} loading={busy} disabled={!ready}>
            Tailor my resume
          </Button>
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-xs"
                role="alert"
                style={{ color: "var(--foreground-strong)" }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div>
          <AnimatePresence mode="wait">
            {busy ? (
              <motion.div
                key="busy"
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                className="wire-card p-8 min-h-64 flex flex-col items-center justify-center gap-4"
              >
                <div className="relative w-40 h-24 overflow-hidden border" style={{ borderColor: "var(--border-light)" }} aria-hidden="true">
                  <div className="scan-line absolute left-0 right-0 top-0 h-px" style={{ background: "var(--foreground-strong)" }} />
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--muted)" }}>
                  Matching keywords…
                </p>
              </motion.div>
            ) : !result ? (
              <motion.div
                key="empty"
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                className="wire-card p-8 h-full min-h-64 flex items-center justify-center text-center"
              >
                <p className="text-sm font-light" style={{ color: "var(--muted)" }}>
                  Your tailored resume will appear here.
                </p>
              </motion.div>
            ) : (
              <motion.div key="result" variants={stagger} initial="hidden" animate="visible" className="space-y-4">
                <motion.div variants={fadeUp} custom={0} className="wire-card p-5">
                  <div className="flex items-baseline justify-between mb-4">
                    <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--muted)" }}>
                      Keyword match
                    </p>
                    <p className="font-mono text-2xl" style={{ color: "var(--foreground-strong)" }}>
                      <CountUp to={result.match_score} suffix="%" />
                    </p>
                  </div>
                  <div className="h-px mb-4 overflow-hidden" style={{ background: "var(--border)" }}>
                    <motion.div
                      className="h-full origin-left"
                      style={{ background: "var(--foreground-strong)" }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: Math.min(1, result.match_score / 100) }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                    />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: "var(--muted)" }}>
                    Matched
                  </p>
                  <div className="mb-4">
                    <Chips items={result.matched_keywords} />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: "var(--muted)" }}>
                    Missing from your resume
                  </p>
                  <Chips items={result.missing_keywords} />
                  <p className="text-xs font-light mt-4" style={{ color: "var(--muted)" }}>
                    Missing keywords are not added automatically. Add them yourself only if they are true.
                  </p>
                </motion.div>

                {result.warnings?.length > 0 && (
                  <motion.div variants={fadeUp} custom={1} className="wire-card p-4" role="status">
                    <p className="text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: "var(--muted)" }}>
                      {result.engine === "ai" ? "What we kept as you wrote it" : "Please note"}
                    </p>
                    <ul className="space-y-1 text-xs font-light" style={{ color: "var(--foreground)" }}>
                      {result.warnings.map((w) => (
                        <li key={w}>{w}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                <motion.div variants={fadeUp} custom={1} className="wire-card p-5">
                  <pre className="text-xs font-light whitespace-pre-wrap leading-relaxed max-h-96 overflow-auto" style={{ color: "var(--foreground)" }}>
                    {resumeToText(result.resume)}
                  </pre>
                </motion.div>

                <motion.p variants={fadeUp} custom={2} className="text-xs font-light" style={{ color: "var(--muted)" }}>
                  Template: {TEMPLATES.find((x) => x.slug === template)?.name}
                </motion.p>
                <motion.div variants={fadeUp} custom={2} className="flex flex-wrap gap-2">
                  <Button onClick={() => download("docx")}>Download DOCX</Button>
                  <Button variant="outline" onClick={() => download("pdf")}>
                    Download PDF
                  </Button>
                  <Button variant="ghost" onClick={copy}>
                    {copied ? "Copied" : "Copy text"}
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
