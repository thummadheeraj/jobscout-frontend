/** Which signed-in features need Pro. Everything else (ATS check, profile, billing, pricing) stays on the Free plan. */
export const LOCKED = {
  "/jobs": { key: "jobs", name: "Job search" },
  "/tailor": { key: "tailor", name: "Resume tailoring" },
  "/resume-templates": { key: "templates", name: "Resume templates" },
};

export const FEATURE_NAMES = Object.fromEntries(Object.values(LOCKED).map((f) => [f.key, f.name]));
