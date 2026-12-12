import Link from "next/link";
import { TemplateGallery } from "@/components/templates/TemplateGallery";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { CtaLink, GuestOnly } from "@/components/layout/AuthContext";

export const metadata = {
  title: "Resume Templates | JobScout",
  description: "Single-column, ATS-friendly resume templates. Pick a style, add a job description and get a tailored resume.",
};

const edge = { borderColor: "var(--border)" };

export default function TemplatesPage() {
  return (
    <>
      <section className="px-6 pb-4 pt-16 text-center md:px-10 md:pt-20">
        <div className="mx-auto flex max-w-[780px] flex-col items-center gap-5">
          <Eyebrow>3 Templates</Eyebrow>
          <h1 className="display text-balance text-[44px] sm:text-6xl md:text-7xl" style={{ color: "var(--foreground-strong)" }}>
            Resume Templates
          </h1>
          <p className="max-w-[640px] text-[17px] leading-[1.5] text-balance" style={{ color: "var(--muted)" }}>
            Every template is a single column with standard headings, so it reads well to people and to software. Pick a style, add a job description, and tailor your resume.
          </p>
          <CtaLink>Get started free</CtaLink>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1328px] lg:border-x" style={edge}>
        <TemplateGallery />

        <section className="border-t px-6 py-14 md:px-10" style={edge}>
          <Reveal className="mx-auto max-w-[760px] space-y-6">
            <h2 className="display text-[34px] md:text-[44px]" style={{ color: "var(--foreground-strong)" }}>
              Choosing a resume template
            </h2>
            <p className="text-[16px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              The best template is the one that makes your experience easy to scan. Recruiters often spend seconds on a first pass, so clear headings, plain fonts and generous alignment matter more than decoration.
            </p>
            <div>
              <h3 className="text-[19px] font-medium" style={{ color: "var(--foreground-strong)" }}>
                Are these templates ATS-friendly?
              </h3>
              <p className="mt-1 text-[16px] leading-[1.6]" style={{ color: "var(--muted)" }}>
                They are built to be: one column, standard section names, no images or tables for layout. You can test your own resume against a job with our{" "}
                <Link href="/ats" className="underline" style={{ color: "var(--foreground-strong)" }}>
                  ATS checker
                </Link>
                .
              </p>
            </div>
            <div>
              <h3 className="text-[19px] font-medium" style={{ color: "var(--foreground-strong)" }}>
                Which template should I pick?
              </h3>
              <p className="mt-1 text-[16px] leading-[1.6]" style={{ color: "var(--muted)" }}>
                Classic suits corporate, finance and conservative industries. Modern fits tech, startups and product roles. Compact is for long careers that need to fit on one page.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="border-t px-6 py-16 text-center md:px-10" style={edge}>
          <Reveal className="mx-auto flex max-w-[640px] flex-col items-center gap-5">
            <h2 className="display text-[34px] md:text-[44px]" style={{ color: "var(--foreground-strong)" }}>
              Ready to build your resume?
            </h2>
            <p className="text-[17px] leading-[1.5]" style={{ color: "var(--muted)" }}>
              Add a job description and get a tailored resume in seconds.
            </p>
            <CtaLink>Create resume</CtaLink>
            <GuestOnly><p className="-mt-2 text-[13px]" style={{ color: "var(--muted)" }}>
              Free sign up. No credit card required.
            </p></GuestOnly>
          </Reveal>
        </section>
      </div>
    </>
  );
}
