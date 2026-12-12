"use client";
import { animate } from "framer-motion";
import { useEffect, useRef } from "react";
export function CountUp({ to, suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const write = (v) => {
      node.textContent = `${v.toFixed(decimals)}${suffix}`;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      write(to);
      return;
    }
    const controls = animate(0, to, { duration: 0.9, ease: "easeOut", onUpdate: write });
    return () => controls.stop();
  }, [to, suffix, decimals]);
  return <span ref={ref}>{`${(0).toFixed(decimals)}${suffix}`}</span>;
}
