"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { JobCard } from "@/components/jobs/JobCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { apiJson } from "@/lib/api";
import { getMyProfile } from "@/lib/profile";

const PAGE_SIZE = 20;
const NO_FILTERS = { datePosted: "any", type: "", experienceLevel: "", source: "", sort: "date" };

const DATES = [["any", "Any time"], ["24h", "Last 24 hours"], ["3d", "Last 3 days"]];
const TYPES = [["", "Any type"], ["full-time", "Full-time"], ["part-time", "Part-time"], ["contract", "Contract"], ["internship", "Internship"], ["remote", "Remote"]];
const LEVELS = [["", "Any level"], ["entry", "Entry level"], ["mid", "Mid level"], ["senior", "Senior"], ["lead", "Lead"], ["executive", "Executive"]];
const SOURCES = [
  ["", "Any source"], ["greenhouse", "Greenhouse"], ["lever", "Lever"], ["ashby", "Ashby"], ["workday", "Workday"],
  ["smartrecruiters", "SmartRecruiters"], ["workable", "Workable"], ["remoteok", "RemoteOK"], ["arbeitnow", "Arbeitnow"],
];
const SORTS = [["date", "Newest first"], ["relevance", "Best match"]];

function Select({ id, label, value, options, onChange }) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="themed-select glow-input min-h-[40px] cursor-pointer rounded-full border px-3.5 pr-8 text-sm"
        style={{ borderColor: value && value !== "any" && value !== "date" ? "var(--foreground-strong)" : "var(--border-light)" }}
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function JobsPage() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [filters, setFilters] = useState(NO_FILTERS);
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasResume, setHasResume] = useState(true);
  const [bannerHidden, setBannerHidden] = useState(false);

  const fetchJobs = useCallback((kw, loc, f, p) => {
    const qs = new URLSearchParams({ page: String(p), pageSize: String(PAGE_SIZE), sort: f.sort, datePosted: f.datePosted });
    if (kw.trim()) qs.set("keyword", kw.trim());
    if (loc.trim()) qs.set("location", loc.trim());
    if (f.type) qs.set("type", f.type);
    if (f.experienceLevel) qs.set("experienceLevel", f.experienceLevel);
    if (f.source) qs.set("sources", f.source);
    return apiJson(`/api/jobs?${qs}`)
      .then((res) => {
        setData(res);
        setError(null);
      })
      .catch((e) => {
        setData(null);
        setError(e instanceof Error ? e.message : "Could not load jobs.");
      })
      .finally(() => setLoading(false));
  }, []);

  // First load: `loading` already starts true, so no state is set synchronously here.
  useEffect(() => {
    fetchJobs("", "", NO_FILTERS, 1);
    getMyProfile().then(({ profile }) => setHasResume(Boolean(profile?.resume_text)));
  }, [fetchJobs]);

  function load(kw, loc, f, p) {
    setLoading(true);
    setPage(p);
    return fetchJobs(kw, loc, f, p);
  }

  function search(e) {
    e.preventDefault();
    load(keyword, location, filters, 1);
  }

  function setFilter(key, value) {
    const next = { ...filters, [key]: value };
    setFilters(next);
    load(keyword, location, next, 1);
  }

  function clearAll() {
    setKeyword("");
    setLocation("");
    setFilters(NO_FILTERS);
    load("", "", NO_FILTERS, 1);
  }

  function go(p) {
    load(keyword, location, filters, p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function tailorFor(job) {
    try {
      sessionStorage.setItem("js_pending_job", JSON.stringify({ title: job.title, company: job.company, description: job.description ?? "" }));
    } catch {
      /* storage unavailable */
    }
  }

  const filtered = keyword.trim() || location.trim() || filters.type || filters.experienceLevel || filters.source || filters.datePosted !== "any";
  const first = data ? (page - 1) * PAGE_SIZE + 1 : 0;
  const last = data ? Math.min(page * PAGE_SIZE, data.total) : 0;

  return (
    <div>
      <h1 className="display mb-1 text-4xl" style={{ color: "var(--foreground-strong)" }}>
        Jobs
      </h1>
      <p className="mb-6 text-sm font-light" style={{ color: "var(--muted)" }}>
        Fresh roles from company job boards, newest first.
      </p>

      {!hasResume && !bannerHidden && (
        <div className="wire-card mb-6 flex items-center justify-between gap-4 p-4">
          <p className="text-sm font-light" style={{ color: "var(--foreground)" }}>
            Upload your resume to tailor it to any job.{" "}
            <Link href="/profile" className="underline" style={{ color: "var(--foreground-strong)" }}>
              Upload resume
            </Link>
          </p>
          <button type="button" onClick={() => setBannerHidden(true)} className="btn-ghost icon-btn shrink-0 cursor-pointer rounded-full" aria-label="Dismiss resume reminder">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}

      <div className="wire-card mb-6 p-4 md:p-5">
        <form onSubmit={search} className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto]">
          <Input id="keyword" label="Keyword" placeholder="e.g. machine learning" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
          <Input id="location" label="Location" placeholder="e.g. Remote, New York" value={location} onChange={(e) => setLocation(e.target.value)} />
          <Button type="submit" className="h-[46px] px-6!">
            Search
          </Button>
        </form>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-4" style={{ borderColor: "var(--border)" }}>
          <Select id="f-date" label="Date posted" value={filters.datePosted} options={DATES} onChange={(v) => setFilter("datePosted", v)} />
          <Select id="f-type" label="Job type" value={filters.type} options={TYPES} onChange={(v) => setFilter("type", v)} />
          <Select id="f-level" label="Experience level" value={filters.experienceLevel} options={LEVELS} onChange={(v) => setFilter("experienceLevel", v)} />
          <Select id="f-source" label="Job source" value={filters.source} options={SOURCES} onChange={(v) => setFilter("source", v)} />
          <div className="sm:ml-auto">
            <Select id="f-sort" label="Sort by" value={filters.sort} options={SORTS} onChange={(v) => setFilter("sort", v)} />
          </div>
        </div>
      </div>

      <div className="mb-4 flex min-h-[32px] flex-wrap items-center justify-between gap-2">
        <p className="text-sm" style={{ color: "var(--muted)" }} aria-live="polite">
          {loading && !data
            ? "Loading jobs…"
            : data && data.total > 0
              ? `Showing ${first.toLocaleString()}–${last.toLocaleString()} of ${data.total.toLocaleString()} ${data.total === 1 ? "job" : "jobs"}`
              : ""}
        </p>
        {filtered && (
          <button type="button" onClick={clearAll} className="min-h-[32px] cursor-pointer text-sm underline" style={{ color: "var(--foreground-strong)" }}>
            Clear search and filters
          </button>
        )}
      </div>

      {error && (
        <div className="wire-card mb-6 flex flex-wrap items-center justify-between gap-4 p-6 text-sm font-light" role="alert" style={{ color: "var(--foreground)" }}>
          <span>{error}</span>
          <Button variant="outline" onClick={() => load(keyword, location, filters, page)}>
            Try again
          </Button>
        </div>
      )}

      {loading && !data && (
        <div className="space-y-3" aria-busy="true" aria-label="Loading jobs">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="wire-card h-[150px] animate-pulse" />
          ))}
        </div>
      )}

      {data && data.jobs.length === 0 && (
        <div className="wire-card p-10 text-center">
          <p className="text-base font-light" style={{ color: "var(--foreground-strong)" }}>
            No jobs match that search
          </p>
          <p className="mb-5 mt-1 text-sm font-light" style={{ color: "var(--muted)" }}>
            Try a broader keyword, a different location, or fewer filters.
          </p>
          <Button variant="outline" onClick={clearAll}>
            Clear search and filters
          </Button>
        </div>
      )}

      {data && data.jobs.length > 0 && (
        <ul className={`space-y-3 transition-opacity ${loading ? "opacity-50" : ""}`} aria-busy={loading}>
          {data.jobs.map((job) => (
            <JobCard key={job.id} job={job} onTailor={tailorFor} />
          ))}
        </ul>
      )}

      {data && data.totalPages > 1 && (
        <nav className="mt-8 flex items-center justify-center gap-3" aria-label="Pages">
          <Button variant="outline" disabled={page <= 1 || loading} onClick={() => go(page - 1)}>
            Previous
          </Button>
          <span className="font-mono text-xs" style={{ color: "var(--muted)" }} aria-live="polite">
            Page {page.toLocaleString()} of {data.totalPages.toLocaleString()}
          </span>
          <Button variant="outline" disabled={page >= data.totalPages || loading} onClick={() => go(page + 1)}>
            Next
          </Button>
        </nav>
      )}
    </div>
  );
}
