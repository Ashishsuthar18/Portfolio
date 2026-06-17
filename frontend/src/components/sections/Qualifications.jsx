import React from "react";
import { motion } from "framer-motion";
import useFetch from "../../hooks/useFetch";
import { qualificationApi } from "../../api/endpoints";
import SectionHeading from "../common/SectionHeading";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";

const Qualifications = () => {
  const { data, loading } = useFetch(() => qualificationApi.list(), []);
  const qualifications = data?.data || [];

  return (
    <section id="qualifications" className="section-container py-24">
      <SectionHeading
        sheet="SHEET 03 — QUALIFICATIONS"
        title="Education timeline"
        description="Degrees and exams in chronological order, most recent first."
      />

      <div className="mt-12">
        {loading ? (
          <Loader label="Loading" />
        ) : qualifications.length === 0 ? (
          <EmptyState title="No qualifications added yet" description="Check back soon." />
        ) : (
          <ol className="relative space-y-10 border-l border-line-light pl-8 dark:border-line-dark">
            {qualifications.map((q, idx) => (
              <motion.li
                key={q._id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="relative"
              >
                <span className="absolute -left-[41px] top-1 h-3 w-3 rounded-full border-2 border-blueprint-500 bg-paper dark:border-blueprint-400 dark:bg-navy" />

                <div className="card-surface p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">{q.degree}</h3>
                    <span className="font-mono text-xs uppercase tracking-wide text-ink-muted dark:text-mist-muted">
                      {q.startYear} — {q.endYear || "Present"}
                    </span>
                  </div>
                  <p className="mt-1 text-ink-muted dark:text-mist-muted">{q.institution}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <span className="tag-chip border-blueprint-300 text-blueprint-600 dark:border-blueprint-700 dark:text-blueprint-400">
                      {q.scoreType}: {q.score}
                      {q.scoreType === "Percentage" ? "%" : `/${q.maxScore}`}
                    </span>
                    {q.achievements?.map((a) => (
                      <span key={a} className="tag-chip">
                        {a}
                      </span>
                    ))}
                  </div>

                  {q.description && (
                    <p className="mt-3 text-sm text-ink-muted dark:text-mist-muted">{q.description}</p>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
};

export default Qualifications;
