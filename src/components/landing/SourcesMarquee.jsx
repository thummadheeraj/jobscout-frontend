"use client";
import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";

// The job boards the scraper pulls from, with their logos (files in /public/logos). `h` balances visual weight.
const SOURCES = [
  { name: "Greenhouse", logo: "/logos/greenhouse.svg", h: 26 },
  { name: "Lever", logo: "/logos/lever.png", h: 24 },
  { name: "Ashby", logo: "/logos/ashby.svg", h: 30 },
  { name: "Workday", logo: "/logos/workday.svg", h: 40 },
  { name: "Workable", logo: "/logos/workable.svg", h: 26 },
  { name: "SmartRecruiters", logo: "/logos/smartrecruiters.svg", h: 36 },
  { name: "RemoteOK", logo: "/logos/remoteok.png", h: 42 },
  { name: "Arbeitnow", logo: "/logos/arbeitnow.png", h: 26 },
];

function Cell({ name, logo, h }) {
  return (
    <div
      className="group relative flex h-[100px] w-[220px] shrink-0 items-center justify-center border-r border-b px-6 transition-colors duration-150 hover:bg-[var(--hover-bg)]"
      style={{ borderColor: "var(--border)" }}
    >
      {/* on the dark theme the logos sit on a light chip so their original colors stay readable */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo}
        alt={name}
        height={h}
        draggable={false}
        className="w-auto max-w-[150px] select-none object-contain transition-transform duration-300 ease-out group-hover:scale-125 motion-reduce:transition-none motion-reduce:group-hover:scale-100 dark:rounded-md dark:bg-white dark:px-2.5 dark:py-1.5"
        style={{ height: h }}
      />
      <span
        className="absolute inset-x-0 bottom-[-1px] h-px scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
        style={{ background: "var(--accent)" }}
        aria-hidden="true"
      />
    </div>
  );
}

/** A one-line label for where the jobs come from, then the job-board names scrolling right to left. */
export function SourcesMarquee() {
  return (
    <section id="sources" className="relative z-10 mx-auto -mt-[100px] w-full max-w-[1328px]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="border-t lg:border-x"
        style={{ borderColor: "var(--border)" }}
      >
        <div
          className="flex items-center justify-center border-b px-6 py-4 text-center"
          style={{ borderColor: "var(--border)", background: "var(--background)" }}
        >
          <Eyebrow>Our job sources</Eyebrow>
        </div>

        <div className="marquee-wrap overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
          <div className="marquee flex w-max">
            {SOURCES.map((s) => (
              <Cell key={s.name} {...s} />
            ))}
            {/* duplicate set makes the loop seamless */}
            <div className="flex" aria-hidden="true">
              {SOURCES.map((s) => (
                <Cell key={`dup-${s.name}`} {...s} />
              ))}
            </div>
          </div>
        </div>
        <p
          className="border-t px-4 py-2 text-center text-[10px] leading-4"
          style={{ borderColor: "var(--border)", color: "var(--accent-dim)", background: "var(--background)" }}
        >
          Logos belong to their respective owners. No affiliation implied.
        </p>
      </motion.div>
      <p className="sr-only">Jobs are pulled from {SOURCES.map((s) => s.name).join(", ")}.</p>
    </section>
  );
}
