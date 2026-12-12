"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { DotGrid } from "@/components/landing/DotGrid";
import { HeroResume } from "@/components/landing/HeroResume";
import { ButtonLink } from "@/components/ui/Button";
const rise = (delay, y) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" },
});
/** Centered hero with the |· button ·| marker treatment. */
export function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const cardRotate = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const still = reduce ? undefined : null;
  return (
    <section ref={ref} id="hero" className="relative -mt-[115px] w-full overflow-hidden h-[min(760px,calc(100vh-60px))] min-h-[600px]">
      <DotGrid />
      <motion.div className="absolute inset-0" style={still === undefined ? undefined : { y: cardY, rotate: cardRotate }}>
        <HeroResume />
      </motion.div>
      <motion.div style={still === undefined ? undefined : { y: textY, opacity: textOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-7 px-5 pb-14 text-center">
        <div className="flex max-w-[920px] flex-col items-center gap-5">
          <motion.span className="font-mono text-xs font-medium uppercase tracking-tight" style={{ color: "var(--accent)" }} {...rise(0.1, 10)}>
            Job discovery and resume tailoring
          </motion.span>
          <motion.h1 className="display text-balance text-[44px] sm:text-6xl md:text-7xl" style={{ color: "var(--foreground-strong)" }} {...rise(0.2, 18)}>
            The Best Resume is Tailored, Not Generic
          </motion.h1>
          <motion.p className="max-w-[688px] text-[17px] leading-[1.5] text-balance" style={{ color: "var(--muted)" }} {...rise(0.35, 14)}>
            Discover live roles from company job boards, then tailor your resume to each one in seconds.
          </motion.p>
        </div>

        <motion.div {...rise(0.5, 12)}>
          <div className="flex items-center font-mono text-xs leading-4 font-medium">
            <span className="px-1 py-0.5" style={{ background: "var(--background)", color: "var(--accent)" }}>
              |
            </span>
            <span className="py-0.5 pr-1.5" style={{ background: "var(--background)", color: "var(--accent)", opacity: 0.5 }}>
              ·
            </span>
            <ButtonLink href="/signup">Get started</ButtonLink>
            <span className="py-0.5 pl-1.5" style={{ background: "var(--background)", color: "var(--accent)", opacity: 0.5 }}>
              ·
            </span>
            <span className="px-1 py-0.5" style={{ background: "var(--background)", color: "var(--accent)" }}>
              |
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
