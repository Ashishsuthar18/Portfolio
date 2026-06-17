import React from "react";
import { motion } from "framer-motion";

/**
 * Section headings styled like blueprint sheet numbers, e.g. "SHEET 04 — SKILLS".
 * The sheet number is a real, meaningful sequence: it mirrors how an
 * engineering drawing set numbers its pages in reading order.
 */
const SectionHeading = ({ sheet, title, description, align = "left" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={align === "center" ? "text-center" : "text-left"}
    >
      <span className="sheet-label">
        <span className="h-px w-6 bg-blueprint-500 dark:bg-blueprint-400" />
        {sheet}
      </span>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-3 max-w-2xl text-ink-muted dark:text-mist-muted">{description}</p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
