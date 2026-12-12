import { Navbar } from "@/components/layout/Navbar";
import { Faq } from "@/components/landing/Faq";
import { Features } from "@/components/landing/Features";
import { Hero } from "@/components/landing/Hero";
import { ResumeTemplates } from "@/components/landing/ResumeTemplates";
import { Security } from "@/components/landing/Security";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { ShowcaseBand } from "@/components/landing/ShowcaseBand";
import { SourcesMarquee } from "@/components/landing/SourcesMarquee";
import { TimingBand } from "@/components/landing/TimingBand";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar banner />
      <main className="flex-1 w-full" style={{ background: "var(--background)" }}>
        <Hero />
        <SourcesMarquee />

        <ShowcaseBand />

        {/* Bordered column, like the reference */}
        <div className="mx-auto w-full max-w-[1328px] lg:border-x" style={{ borderColor: "var(--border)" }}>
          <Features />
        </div>

        <TimingBand />

        <div className="mx-auto w-full max-w-[1328px] lg:border-x" style={{ borderColor: "var(--border)" }}>
          <ResumeTemplates />

          <Faq />

          <section className="border-t px-8 py-24 text-center" style={{ borderColor: "var(--border)" }}>
            <Reveal className="mx-auto flex max-w-[640px] flex-col items-center gap-6">
              <h2 className="display text-[40px] md:text-5xl" style={{ color: "var(--foreground-strong)" }}>
                Don&apos;t overthink it. Don&apos;t waste time.
              </h2>
              <p className="text-[17px] leading-[1.5]" style={{ color: "var(--muted)" }}>
                Sign up, add your resume once, and tailor it to any job in seconds.
              </p>
              <ButtonLink href="/signup">Create account</ButtonLink>
              <p className="-mt-3 text-[13px]" style={{ color: "var(--muted)" }}>
                Free sign up. No credit card required.
              </p>
            </Reveal>
          </section>
        </div>

        <Security />
      </main>
      <SiteFooter />
    </>
  );
}
