"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

/** The signed-in person's plan: "free" or "pro". `loaded` is false until we know. Anything unclear counts as free. */
export function usePlan(enabled = true) {
  const [state, setState] = useState({ loaded: false, plan: "free" });
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    let supabase;
    try {
      supabase = createClient();
    } catch {
      // Not configured (local development without Supabase): treat as Free.
      return;
    }
    supabase.auth
      .getUser()
      .then(({ data: { user } }) => (user ? supabase.from("entitlements").select("plan").eq("user_id", user.id).maybeSingle() : { data: null }))
      .then(({ data }) => live && setState({ loaded: true, plan: data?.plan === "pro" ? "pro" : "free" }))
      .catch(() => live && setState({ loaded: true, plan: "free" }));
    return () => {
      live = false;
    };
  }, [enabled]);
  return state;
}
