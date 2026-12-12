import { redirect } from "next/navigation";

// The proxy sends signed-in people to the right place by plan (Pro to Jobs, Free to the ATS check).
// This is only a fallback for when the proxy cannot decide, and it picks the safe Free destination.
export default function StartPage() {
  redirect("/ats-check");
}
