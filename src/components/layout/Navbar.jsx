"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";
import { buttonClasses } from "@/components/ui/Button";
import { Banner } from "@/components/layout/Banner";
import { Logo } from "@/components/layout/Logo";
import { createClient } from "@/utils/supabase/client";
import { usePlan } from "@/lib/usePlan";
import { LOCKED } from "@/lib/plan";
const APP_LINKS = [
  { href: "/jobs", label: "Jobs" },
  { href: "/tailor", label: "Tailor" },
  { href: "/ats-check", label: "ATS Check" },
  { href: "/resume-templates", label: "Templates" },
  { href: "/profile", label: "Profile" },
];
const PUBLIC_LINKS = [
  { href: "/#showcase", label: "Features" },
  { href: "/ats", label: "ATS Check" },
  { href: "/templates", label: "Templates" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#privacy", label: "Privacy" },
];
function LockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-label="Pro feature" role="img" style={{ color: "var(--accent)" }}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 118 0v3" />
    </svg>
  );
}

export function Navbar({ authed = false, minimal = false, banner = false }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await createClient().auth.signOut();
    } catch {
      // Even if the request fails, leave the app; the proxy sends signed-out visitors to login.
    }
    // A full page load clears cached signed-in pages and any client state.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- intentional hard reload
    window.location.href = "/";
  }
  const { loaded: planLoaded, plan } = usePlan(authed);
  const free = authed && planLoaded && plan === "free";
  const lockKey = (href) => LOCKED[href]?.key;
  // Free users see Pro pages as locked, and clicking one explains why.
  const target = (l) => (free && lockKey(l.href) ? `/upgrade?feature=${lockKey(l.href)}` : l.href);
  const links = minimal ? [] : authed ? APP_LINKS : PUBLIC_LINKS;
  return (
    <div className="sticky top-0 z-50 w-full">
      {banner && <Banner />}
      <header
        className="border-b transition-colors duration-300"
        style={{
          borderColor: "var(--border)",
          background: scrolled ? "color-mix(in srgb, var(--background) 92%, transparent)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : undefined,
        }}
      >
        <div className="mx-auto grid h-[75px] max-w-[1328px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-5 lg:px-0">
          <div className="justify-self-start">
            <Logo href={authed ? "/start" : "/"} />
          </div>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            {links.map((l) => {
              const active = authed && pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={target(l)}
                  aria-current={active ? "page" : undefined}
                  className="relative rounded-full px-3 py-1.5 text-[14px] leading-5 transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                  style={{ color: "var(--foreground)" }}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-black/5 dark:bg-white/10"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative inline-flex items-center gap-1.5">
                    {l.label}
                    {free && lockKey(l.href) && <LockIcon />}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="col-start-3 flex items-center justify-self-end gap-2">
            {authed || minimal ? (
              <>
                {free && !minimal && (
                  <Link href="/pricing" className={buttonClasses("primary", "py-1.5! px-3!")}>
                    Upgrade
                  </Link>
                )}
                <button type="button" onClick={signOut} disabled={signingOut} className={buttonClasses("outline", "py-1.5! px-3!")}>
                  {signingOut ? "Signing out…" : "Sign out"}
                </button>
                <ThemeToggle />
              </>
            ) : (
              <>
                <Link href="/login" className={buttonClasses("outline", "py-1.5! px-3!")}>
                  Log in
                </Link>
                <Link href="/signup" className={buttonClasses("dark", "py-1.5! px-3!")}>
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
        {authed && !minimal && (
          <nav className="md:hidden flex items-center gap-1 overflow-x-auto px-5 pb-2" aria-label="Main mobile">
            {APP_LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={target(l)}
                  aria-current={active ? "page" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm leading-5 transition-colors"
                  style={{ color: "var(--foreground)", background: active ? "var(--pill-bg)" : "transparent" }}
                >
                  {l.label}
                  {free && lockKey(l.href) && <LockIcon />}
                </Link>
              );
            })}
          </nav>
        )}
      </header>
    </div>
  );
}
