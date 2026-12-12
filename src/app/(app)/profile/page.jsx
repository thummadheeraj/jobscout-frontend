"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Autocomplete } from "@/components/ui/Autocomplete";
import { ExperienceEditor, withKeys } from "@/components/ExperienceEditor";
import { ResumeUpload } from "@/components/ResumeUpload";
import { cleanExperience, compactResume, getMyProfile, MAX_ROLES, MAX_SKILLS, parseRoles, parseSkills, saveProfile } from "@/lib/profile";
import { ROLES, SKILLS } from "@/lib/suggestions";
export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [skills, setSkills] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [experience, setExperience] = useState([]);
  const [fresher, setFresher] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  useEffect(() => {
    getMyProfile()
      .then(({ profile, email, fullName }) => {
        setEmail(email);
        setFullName(profile?.full_name || fullName);
        setRoleTitle(profile?.role_title ?? "");
        setSkills((profile?.skills ?? []).join(", "));
        setResumeText(profile?.resume_text ?? "");
        setExperience(withKeys(profile?.experience));
        setFresher(Boolean(profile?.is_fresher));
      })
      .finally(() => setLoading(false));
  }, []);
  async function save(e) {
    e.preventDefault();
    setMessage(null);
    setSaving(true);
    try {
      const result = await saveProfile({
        full_name: fullName.trim(),
        role_title: parseRoles(roleTitle).join(", "),
        skills: parseSkills(skills),
        resume_text: compactResume(resumeText) || null,
        experience: fresher ? [] : cleanExperience(experience),
        is_fresher: fresher,
      });
      setMessage(
        result?.experienceSkipped
          ? "Saved, except Experience. Run the experience migration from the backend repository (supabase/schema.sql), then save again."
          : "Saved.",
      );
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Could not save.");
    } finally {
      setSaving(false);
    }
  }
  if (loading) return <div className="wire-card h-64 animate-pulse" />;
  return (
    <form onSubmit={save} className="max-w-2xl">
      <h1 className="display text-4xl mb-1" style={{ color: "var(--foreground-strong)" }}>
        Profile
      </h1>
      <p className="text-sm font-light mb-8" style={{ color: "var(--muted)" }}>
        Keep this up to date. Tailoring uses your skills and resume text.{" "}
        <Link href="/billing" className="underline" style={{ color: "var(--foreground-strong)" }}>
          Billing
        </Link>
      </p>

      <div className="space-y-4">
        <Input id="name" label="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        <Input id="email" label="Email" value={email} disabled readOnly />
        <Autocomplete
          id="role"
          label="Target roles (up to 3)"
          multi
          rows={1}
          max={MAX_ROLES}
          unit="roles"
          value={roleTitle}
          onChange={setRoleTitle}
          options={ROLES}
          placeholder="e.g. Machine Learning Engineer, Data Scientist"
        />
        <Autocomplete
          id="skills"
          label="Skills (up to 10, comma separated)"
          multi
          rows={3}
          max={MAX_SKILLS}
          unit="skills"
          value={skills}
          onChange={setSkills}
          options={SKILLS}
          placeholder="Start typing a skill, e.g. Pyth"
          hint="Pick a suggestion with Enter, Tab or a click."
        />
      </div>

      <div className="dashed-line my-8" />

      <h2 className="display text-2xl mb-4" style={{ color: "var(--foreground-strong)" }}>
        Experience
      </h2>
      <label className="mb-4 flex min-h-[44px] cursor-pointer items-center gap-3 text-sm" style={{ color: "var(--foreground)" }}>
        <input type="checkbox" checked={fresher} onChange={(e) => setFresher(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
        I&apos;m a fresher with no work experience yet
      </label>
      {fresher ? (
        <p className="text-sm font-light" style={{ color: "var(--muted)" }}>
          No problem. We will skip work history. Your skills and resume text are enough to get started.
        </p>
      ) : (
        <ExperienceEditor value={experience} onChange={setExperience} />
      )}

      <div className="dashed-line my-8" />

      <h2 className="display text-2xl mb-4" style={{ color: "var(--foreground-strong)" }}>
        Resume
      </h2>
      <ResumeUpload value={resumeText} onChange={setResumeText} />

      <div className="flex items-center gap-4 mt-8">
        <Button type="submit" loading={saving}>
          Save changes
        </Button>
        {message && (
          <span className="text-xs" role="status" style={{ color: "var(--muted)" }}>
            {message}
          </span>
        )}
      </div>
    </form>
  );
}
