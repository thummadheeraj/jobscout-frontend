"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";

const TYPE_LABEL = { "full-time": "Full-time", "part-time": "Part-time", contract: "Contract", internship: "Internship", remote: "Remote" };
const LEVEL_LABEL = { entry: "Entry level", mid: "Mid level", senior: "Senior", lead: "Lead", executive: "Executive" };
const SOURCE_LABEL = {
  greenhouse: "Greenhouse", lever: "Lever", ashby: "Ashby", workable: "Workable", smartrecruiters: "SmartRecruiters", workday: "Workday", remoteok: "RemoteOK", arbeitnow: "Arbeitnow",
};

export function timeAgo(iso) {
  if (!iso) return "";
  const hours = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 36e5));
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "1 day ago" : `${days} days ago`;
}

/** True when the job was posted less than `hours` ago. */
function postedWithin(iso, hours) {
  return Boolean(iso) && Date.now() - new Date(iso).getTime() < hours * 36e5;
}

function salaryText(s) {
  if (!s || (!s.min && !s.max)) return "";
  const fmt = (n) => (n >= 1000 ? `${Math.round(n / 1000)}k` : String(n));
  const cur = s.currency === "USD" || !s.currency ? "$" : `${s.currency} `;
  if (s.min && s.max && s.min !== s.max) return `${cur}${fmt(s.min)} – ${cur}${fmt(s.max)}`;
  return `${cur}${fmt(s.max || s.min)}`;
}

function Meta({ icon, children }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-1.5">
      <svg className="shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {icon}
      </svg>
      <span className="truncate">{children}</span>
    </span>
  );
}

function Tag({ children, accent }) {
  return (
    <span
      className="rounded-full px-2.5 py-1 text-xs leading-none"
      style={accent ? { background: "var(--accent-soft)", color: "var(--accent)" } : { background: "var(--pill-bg)", color: "var(--muted-strong)" }}
    >
      {children}
    </span>
  );
}

/** One job in the list: who, what, where, when, with Tailor and Apply. The description opens in place. */
export function JobCard({ job, onTailor }) {
  const [open, setOpen] = useState(false);
  const fresh = postedWithin(job.postedAt, 24);
  const salary = salaryText(job.salary);
  const initial = (job.company || "?").trim().charAt(0).toUpperCase();
  const panelId = `job-desc-${job.id}`;

  return (
    <li className="wire-card p-5">
      <div className="flex gap-4">
        <span
          className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-semibold sm:flex"
          style={{ background: "var(--section-bg)", color: "var(--foreground-strong)", border: "1px solid var(--border)" }}
          aria-hidden="true"
        >
          {initial}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
            <h2 className="min-w-0 text-[17px] font-medium leading-snug" style={{ color: "var(--foreground-strong)" }}>
              {job.title}
            </h2>
            <span className="shrink-0 font-mono text-xs" style={{ color: fresh ? "var(--accent)" : "var(--muted)" }}>
              {fresh && <span className="mr-1.5 inline-block size-1.5 rounded-full align-middle" style={{ background: "var(--accent)" }} aria-hidden="true" />}
              {timeAgo(job.postedAt)}
            </span>
          </div>

          <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm" style={{ color: "var(--muted)" }}>
            <Meta icon={<path d="M4 21V7l8-4 8 4v14M9 21v-6h6v6M9 10h.01M15 10h.01" />}>{job.company}</Meta>
            <Meta
              icon={
                <>
                  <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </>
              }
            >
              {job.location || "Location not listed"}
            </Meta>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {salary && <Tag accent>{salary}</Tag>}
            {job.type && <Tag>{TYPE_LABEL[job.type] ?? job.type}</Tag>}
            {job.experienceLevel && <Tag>{LEVEL_LABEL[job.experienceLevel] ?? job.experienceLevel}</Tag>}
            {job.source && <span className="text-xs" style={{ color: "var(--accent-dim)" }}>via {SOURCE_LABEL[job.source] ?? job.source}</span>}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            {job.description ? (
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls={panelId}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 text-sm underline-offset-4 hover:underline"
                style={{ color: "var(--foreground-strong)" }}
              >
                {open ? "Hide details" : "View details"}
                <svg className={`transition-transform ${open ? "rotate-180" : ""}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              <ButtonLink href="/tailor" variant="outline" onClick={() => onTailor(job)}>
                Tailor resume
              </ButtonLink>
              <motion.a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("primary")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                Apply
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
                <span className="sr-only">(opens in a new tab)</span>
              </motion.a>
            </div>
          </div>

          {open && (
            <div id={panelId} className="mt-4 border-t pt-4" style={{ borderColor: "var(--border)" }}>
              <p className="max-h-[420px] overflow-auto whitespace-pre-line text-sm font-light leading-relaxed" style={{ color: "var(--foreground)" }}>
                {job.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}
