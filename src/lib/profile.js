import { createClient } from "@/utils/supabase/client";
export const MAX_ROLES = 3;
export const MAX_SKILLS = 10;
export const MAX_EXPERIENCE = 8;
export const MAX_RESUME_CHARS = 30000;

/**
 * Shrinks resume text before it is stored: we keep the words, not the layout.
 * Removes invisible characters, trailing spaces, runs of spaces and extra blank lines, then caps the length.
 */
export function compactResume(text) {
  return (text ?? "")
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u200b\ufeff]/g, "")
    .replace(/[ \t\u00a0]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, MAX_RESUME_CHARS);
}

function parseList(input, max) {
  return Array.from(new Set(input.split(/[,\n]/).map((s) => s.trim()).filter(Boolean))).slice(0, max);
}

/** Up to 3 target roles, from a comma-separated string. */
export function parseRoles(input) {
  return parseList(input, MAX_ROLES);
}

export function parseSkills(input) {
  return Array.from(
    new Set(
      input
        .split(/[,\n]/)
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  ).slice(0, MAX_SKILLS);
}
export async function getMyProfile() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { profile: null, email: "", fullName: "" };
  const { data } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
  return {
    profile: data ?? null,
    email: user.email ?? "",
    fullName: user.user_metadata?.full_name ?? user.user_metadata?.name ?? "",
  };
}
export async function saveProfile(values) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are signed out. Please log in again.");
  const { error } = await supabase.from("profiles").upsert({ id: user.id, ...values });
  if (!error) return { experienceSkipped: false };
  // Databases created before the experience column existed reject it. Save everything else and say so.
  if (("experience" in values || "is_fresher" in values) && /experience|is_fresher/i.test(error.message)) {
    const { experience: _e, is_fresher: _f, ...rest } = values;
    const retry = await supabase.from("profiles").upsert({ id: user.id, ...rest });
    if (retry.error) throw new Error(retry.error.message);
    return { experienceSkipped: true };
  }
  throw new Error(error.message);
}

/** Drops empty entries and trims text, keeping at most MAX_EXPERIENCE. */
export function cleanExperience(list) {
  return (list ?? [])
    .map((x) => ({
      title: (x.title ?? "").trim(),
      company: (x.company ?? "").trim(),
      start: x.start ?? "",
      end: x.current ? "" : (x.end ?? ""),
      current: Boolean(x.current),
      description: (x.description ?? "").trim(),
    }))
    .filter((x) => x.title || x.company)
    .slice(0, MAX_EXPERIENCE);
}
