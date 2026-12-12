"use client";
import { motion } from "framer-motion";

// One text line, drawn as segments. Each segment is [widthPercent, highlighted].
function Row({ segs, between = false }) {
  return (
    <div className={`flex gap-[3%] ${between ? "justify-between" : ""}`}>
      {segs.map(([w, hit], i) => (
        <span
          key={i}
          className="h-[3px] rounded-full"
          style={{
            width: `${w}%`,
            background: hit ? "var(--accent)" : "color-mix(in srgb, var(--foreground) 24%, transparent)",
            opacity: hit ? 0.9 : 1,
          }}
        />
      ))}
    </div>
  );
}

const full = [[100, 0]];

function Block({ children, className = "" }) {
  return <div className={`flex flex-col gap-[9px] ${className}`}>{children}</div>;
}

/** Floating wireframe resume for the hero: tilted in 3D, drifting up and down, springs on hover. */
export function HeroResume() {
  return (
    <div
      className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden items-center justify-end pr-[4%] xl:flex"
      style={{ perspective: "1200px" }}
      aria-hidden="true"
    >
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
        className="resume-float pointer-events-auto"
      >
        <motion.div
          style={{ rotateX: 5, rotateY: -12, transformStyle: "preserve-3d", boxShadow: "0 25px 60px rgba(20, 19, 14, 0.18)" }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="relative aspect-[3/4] w-[300px] cursor-pointer overflow-hidden rounded-[6px] 2xl:w-[340px]"
        >
          <div className="absolute inset-0" style={{ background: "var(--card-bg)" }} />

          <div className="relative flex h-full flex-col gap-[9px] px-[11%] py-[12%]">
            {/* contact line + rule */}
            <Row
              segs={[
                [26, 0],
                [17, 0],
                [17, 0],
                [30, 0],
              ]}
            />
            <Row segs={full} />

            {/* summary */}
            <Block className="mt-[5%]">
              <Row segs={full} />
              <Row
                segs={[
                  [58, 0],
                  [14, 1],
                  [28, 0],
                ]}
              />
              <Row segs={full} />
              <Row segs={[[43, 0]]} />
            </Block>

            {/* experience */}
            <Block className="mt-[4%]">
              <Row
                between
                segs={[
                  [43, 0],
                  [18, 0],
                ]}
              />
              <Row segs={full} />
              <Row
                segs={[
                  [40, 0],
                  [16, 1],
                  [44, 0],
                ]}
              />
              <Row segs={full} />
              <Row segs={[[72, 0]]} />
            </Block>

            <Block className="mt-[3%]">
              <Row
                between
                segs={[
                  [43, 0],
                  [18, 0],
                ]}
              />
              <Row segs={full} />
              <Row
                segs={[
                  [62, 0],
                  [12, 1],
                  [26, 0],
                ]}
              />
              <Row segs={full} />
              <Row segs={[[55, 0]]} />
            </Block>

            {/* skills, two columns */}
            <div className="mt-[4%] grid grid-cols-2 gap-[9%]">
              {[0, 1].map((c) => (
                <Block key={c}>
                  {[0, 1, 2, 3].map((r) => (
                    <Row
                      key={r}
                      segs={[
                        [34, 0],
                        [66, c === 1 && r === 1 ? 1 : 0],
                      ]}
                    />
                  ))}
                </Block>
              ))}
            </div>

            {/* closing paragraph */}
            <Block className="mt-[4%]">
              <Row segs={full} />
              <Row segs={full} />
              <Row
                segs={[
                  [68, 0],
                  [12, 1],
                ]}
              />
              <Row segs={[[43, 0]]} />
            </Block>
          </div>

          {/* card border and shine */}
          <div className="absolute inset-0 rounded-[6px]" style={{ border: "1px solid var(--border-light)" }} />
          <div className="resume-shine pointer-events-none absolute inset-0 rounded-[6px]" />
        </motion.div>
      </motion.div>
    </div>
  );
}
