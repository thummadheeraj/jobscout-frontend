"use client";
import { motion } from "framer-motion";

const FROM = {
  up: (d) => ({ y: d }),
  down: (d) => ({ y: -d }),
  left: (d) => ({ x: -d * 2 }),
  right: (d) => ({ x: d * 2 }),
  scale: () => ({ scale: 0.92 }),
};

/** Fades, de-blurs and slides into view once as it enters the viewport. */
export function Reveal({ children, delay = 0, y = 28, from = "up", className = "" }) {
  const start = (FROM[from] || FROM.up)(y);
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: "blur(6px)", ...start }}
      whileInView={{ opacity: 1, filter: "blur(0px)", x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
