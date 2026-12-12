"use client";
import Link from "next/link";
import { motion } from "framer-motion";
const variantClass = {
  primary: "btn-primary",
  dark: "btn-dark",
  outline: "btn-secondary",
  ghost: "btn-ghost",
};
const spring = { type: "spring", stiffness: 400, damping: 30 };
const hover = { scale: 1.02 };
const tap = { scale: 0.97 };
/** Class string so other elements can look like buttons too. */
export function buttonClasses(variant = "primary", extra = "") {
  return `${variantClass[variant]} inline-flex items-center justify-center gap-2 font-sans text-sm font-medium leading-5 px-4 py-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${extra}`.trim();
}
export function Button({ variant = "primary", loading, disabled, className = "", children, ...rest }) {
  const off = disabled || loading;
  return (
    <motion.button
      className={buttonClasses(variant, className)}
      disabled={off}
      whileHover={off ? undefined : hover}
      whileTap={off ? undefined : tap}
      transition={spring}
      {...rest}
    >
      {loading ? "Working…" : children}
    </motion.button>
  );
}
/** A Next.js Link styled as a button, with the same hover/press spring. */
export function ButtonLink({ variant = "primary", className = "", ...rest }) {
  return (
    <motion.span className="inline-flex" whileHover={hover} whileTap={tap} transition={spring}>
      <Link className={buttonClasses(variant, className)} {...rest} />
    </motion.span>
  );
}
