"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { LogoMark } from "@/components/layout/Logo";
import { createClient } from "@/utils/supabase/client";
export function AuthForm({ mode }) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const isSignup = mode === "signup";
  const callback = () => `${window.location.origin}/auth/callback`;
  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();
    if (isSignup) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName }, emailRedirectTo: callback() },
      });
      setLoading(false);
      if (error) return setError(error.message);
      return setSent(true);
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return setError(error.message);
    router.push("/start");
    router.refresh();
  }
  async function google() {
    setError(null);
    const { error } = await createClient().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callback() },
    });
    if (error) setError(error.message);
  }
  if (sent) {
    return (
      <div className="wire-card p-8 text-center">
        <h1 className="display text-3xl mb-2" style={{ color: "var(--foreground-strong)" }}>
          Check your email
        </h1>
        <p className="text-sm font-light" style={{ color: "var(--muted)" }}>
          We sent a confirmation link to {email}. Open it to finish signing up.
        </p>
      </div>
    );
  }
  return (
    <div className="wire-card p-8">
      <LogoMark className="mb-6 block text-xl" />
      <h1 className="display text-3xl mb-1" style={{ color: "var(--foreground-strong)" }}>
        {isSignup ? "Create your account" : "Welcome back"}
      </h1>
      <p className="text-sm font-light mb-6" style={{ color: "var(--muted)" }}>
        {isSignup ? "Takes a minute. No card needed." : "Log in to see your jobs."}
      </p>

      <Button type="button" variant="outline" className="w-full" onClick={google}>
        Continue with Google
      </Button>

      <div className="dashed-line my-6" />

      <form onSubmit={onSubmit} className="space-y-4">
        {isSignup && <Input id="name" label="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} required autoComplete="name" />}
        <Input id="email" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        <Input
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          autoComplete={isSignup ? "new-password" : "current-password"}
        />
        {error && (
          <p className="text-xs" role="alert" style={{ color: "var(--foreground-strong)" }}>
            {error}
          </p>
        )}
        <Button type="submit" loading={loading} className="w-full">
          {isSignup ? "Sign up" : "Log in"}
        </Button>
      </form>

      <p className="text-xs font-light mt-6 text-center" style={{ color: "var(--muted)" }}>
        {isSignup ? "Already have an account?" : "New here?"}{" "}
        <Link href={isSignup ? "/login" : "/signup"} className="underline" style={{ color: "var(--foreground-strong)" }}>
          {isSignup ? "Log in" : "Sign up"}
        </Link>
      </p>
    </div>
  );
}
