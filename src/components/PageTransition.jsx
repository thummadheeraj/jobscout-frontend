"use client";
import { motion } from "framer-motion";
/** Used from template.tsx files, which remount on every navigation. */
export function PageTransition({ children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
