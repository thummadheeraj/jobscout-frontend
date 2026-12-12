"use client";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Input";
import { apiJson } from "@/lib/api";
import { compactResume, MAX_RESUME_CHARS } from "@/lib/profile";

const MAX_BYTES = 5 * 1024 * 1024;

/**
 * Your standard resume. Upload a PDF or DOCX and we keep only its text (the file is never stored),
 * which is what tailoring and the ATS check use. Pasting text is the fallback for scanned files.
 */
export function ResumeUpload({ value, onChange }) {
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState("");
  const [drag, setDrag] = useState(false);
  const [showText, setShowText] = useState(false);
  const has = value.trim().length > 0;
  const words = has ? value.trim().split(/\s+/).length : 0;

  async function handleFile(file) {
    if (!file) return;
    setError(null);
    if (!/\.(pdf|docx)$/i.test(file.name)) return setError("Upload a PDF or DOCX file.");
    if (file.size > MAX_BYTES) return setError("File is larger than 5 MB.");
    setBusy(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const data = await apiJson("/api/resume/extract", { method: "POST", body: form });
      const text = compactResume(data.text);
      if (!text) throw new Error("No text found. If it is a scan, paste your resume text instead.");
      onChange(text);
      setFileName(file.name);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read that file.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="space-y-4">
      <input ref={fileRef} type="file" accept=".pdf,.docx" className="sr-only" aria-label="Choose a resume file" onChange={(e) => handleFile(e.target.files?.[0])} />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className="flex flex-col items-center gap-2 rounded-lg border-2 border-dashed px-6 py-8 text-center transition-colors"
        style={{ borderColor: drag ? "var(--accent)" : "var(--border-light)", background: drag ? "var(--accent-soft)" : "transparent" }}
      >
        {has ? (
          <>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 3h8l4 4v14H7zM15 3v4h4M10 14l2 2 4-4" />
            </svg>
            <p className="text-base font-medium" style={{ color: "var(--foreground-strong)" }}>
              {busy ? "Reading your file…" : fileName || "Your standard resume is saved"}
            </p>
            <p className="text-sm font-light" style={{ color: "var(--muted)" }} aria-live="polite">
              {words.toLocaleString()} words. Used for tailoring and the ATS check.
            </p>
          </>
        ) : (
          <>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" />
            </svg>
            <p className="text-base font-medium" style={{ color: "var(--foreground-strong)" }}>
              {busy ? "Reading your file…" : "Upload your resume"}
            </p>
            <p className="text-sm font-light" style={{ color: "var(--muted)" }}>
              PDF or DOCX, up to 5 MB. Drop it here or choose a file.
            </p>
          </>
        )}
        <Button type="button" variant={has ? "outline" : "primary"} loading={busy} onClick={() => fileRef.current?.click()}>
          {has ? "Replace resume" : "Choose file"}
        </Button>
        <p className="text-xs font-light" style={{ color: "var(--muted)" }}>
          We keep the text only, never the file.
        </p>
      </div>

      {error && (
        <p className="text-sm" style={{ color: "#dc2626" }} role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <button type="button" onClick={() => setShowText((v) => !v)} aria-expanded={showText} className="min-h-[32px] cursor-pointer text-sm underline" style={{ color: "var(--foreground-strong)" }}>
          {showText ? "Hide resume text" : has ? "View or edit the saved text" : "Scanned file? Paste the text instead"}
        </button>
        {has && (
          <button
            type="button"
            onClick={() => {
              onChange("");
              setFileName("");
            }}
            className="min-h-[32px] cursor-pointer text-sm underline"
            style={{ color: "#dc2626" }}
          >
            Remove resume
          </button>
        )}
      </div>

      {showText && (
        <div>
          <Textarea
            id="resume-text"
            label="Resume text"
            rows={12}
            maxLength={MAX_RESUME_CHARS}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste your resume text here."
          />
          <p className="mt-1 text-right font-mono text-[11px]" style={{ color: "var(--muted)" }}>
            {value.length.toLocaleString()} / {MAX_RESUME_CHARS.toLocaleString()} characters
          </p>
        </div>
      )}
    </div>
  );
}
