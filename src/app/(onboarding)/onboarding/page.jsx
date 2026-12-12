"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Autocomplete } from "@/components/ui/Autocomplete";
import { ResumeUpload } from "@/components/ResumeUpload";
import { compactResume, getMyProfile, MAX_ROLES, MAX_SKILLS, parseRoles, parseSkills, saveProfile } from "@/lib/profile";
import { ROLES, SKILLS } from "@/lib/suggestions";
const STEPS = ["Details", "Skills", "Resume"];
export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [skills, setSkills] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  // Prefill from the account (works for Google sign-in too).
  useEffect(() => {
    getMyProfile().then(({ profile, email, fullName }) => {
      setEmail(email);
      setFullName(profile?.full_name || fullName);
      setRoleTitle(profile?.role_title ?? "");
      setSkills((profile?.skills ?? []).join(", "));
      setResumeText(profile?.resume_text ?? "");
    });
  }, []);
  async function finish(includeResume) {
    setError(null);
    setSaving(true);
    try {
      await saveProfile({
        full_name: fullName.trim(),
        email,
        role_title: parseRoles(roleTitle).join(", "),
        skills: parseSkills(skills),
        resume_text: (includeResume && compactResume(resumeText)) || null,
        onboarded_at: new Date().toISOString(),
      });
      router.replace("/start");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save your profile.");
      setSaving(false);
    }
  }
  const detailsValid = fullName.trim().length > 0;
  const skillsValid = parseSkills(skills).length > 0;
  return (
    <div className="wire-card p-8">
      <ol className="flex items-center gap-3 mb-8">
        {STEPS.map((label, i) => (
          <li key={label} className={`text-[10px] uppercase tracking-[0.2em] border px-2 py-1 ${i === step ? "chip-active" : "chip-inactive"}`}>
            {i + 1}. {label}
          </li>
        ))}
      </ol>

      <div className="h-px mb-8 overflow-hidden" style={{ background: "var(--border)" }}>
        <motion.div
          className="h-full origin-left"
          style={{ background: "var(--foreground-strong)" }}
          animate={{ scaleX: (step + 1) / STEPS.length }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {step === 0 && (
            <div className="space-y-4">
              <h1 className="display text-3xl" style={{ color: "var(--foreground-strong)" }}>
                Tell us about you
              </h1>
              <Input id="name" label="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
              <Input id="email" label="Email" value={email} disabled readOnly />
              <Autocomplete id="role" label="Target roles (up to 3)" multi rows={1} max={MAX_ROLES} unit="roles" placeholder="e.g. ML Engineer, Data Scientist" value={roleTitle} onChange={setRoleTitle} options={ROLES} />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h1 className="display text-3xl" style={{ color: "var(--foreground-strong)" }}>
                Your skills
              </h1>
              <Autocomplete
                id="skills"
                label="Skills (up to 10, comma separated)"
                multi
                rows={5}
                max={MAX_SKILLS}
                unit="skills"
                placeholder="Python, FastAPI, SQL, LLMs"
                value={skills}
                onChange={setSkills}
                options={SKILLS}
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h1 className="display text-3xl" style={{ color: "var(--foreground-strong)" }}>
                Add your resume
              </h1>
              <p className="text-sm font-light" style={{ color: "var(--muted)" }}>
                Optional. You will need it to tailor resumes, and you can add it later from your profile.
              </p>
              <ResumeUpload value={resumeText} onChange={setResumeText} />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {error && (
        <p className="text-xs mt-4" role="alert" style={{ color: "var(--foreground-strong)" }}>
          {error}
        </p>
      )}

      <div className="dashed-line my-8" />

      <div className="flex items-center justify-between">
        {step > 0 ? (
          <Button variant="ghost" onClick={() => setStep(step - 1)} disabled={saving}>
            Back
          </Button>
        ) : (
          <span />
        )}

        {step < 2 ? (
          <Button onClick={() => setStep(step + 1)} disabled={step === 0 ? !detailsValid : !skillsValid}>
            Next
          </Button>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => finish(false)} disabled={saving}>
              Skip for now
            </Button>
            <Button onClick={() => finish(true)} loading={saving} disabled={!resumeText.trim()}>
              Finish
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
