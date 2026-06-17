import React from "react";
import { motion } from "framer-motion";
import { FiDownload, FiFileText } from "react-icons/fi";
import useFetch from "../../hooks/useFetch";
import { resumeApi } from "../../api/endpoints";
import SectionHeading from "../common/SectionHeading";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";

const Resume = () => {
  const { data, loading } = useFetch(() => resumeApi.get(), []);
  const resume = data?.data;

  return (
    <section id="resume" className="section-container py-24">
      <SectionHeading
        sheet="SHEET 07 — RESUME"
        title="Resume"
        description="A one-page summary of education, skills, and projects, kept current."
      />

      <div className="mt-10">
        {loading ? (
          <Loader label="Loading" />
        ) : !resume?.fileUrl ? (
          <EmptyState title="Resume not uploaded yet" description="Check back soon." />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="card-surface flex flex-col items-center gap-5 p-8 text-center sm:flex-row sm:justify-between sm:text-left"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-md border border-line-light bg-paper text-blueprint-600 dark:border-line-dark dark:bg-navy dark:text-blueprint-400">
                <FiFileText size={26} />
              </div>
              <div>
                <p className="font-display font-semibold">{resume.originalName || "Resume.pdf"}</p>
                <p className="font-mono text-xs uppercase tracking-wide text-ink-muted dark:text-mist-muted">
                  PDF · {resume.fileSize ? `${(resume.fileSize / 1024).toFixed(0)} KB` : ""}
                </p>
              </div>
            </div>
            <a href={resume.fileUrl} download target="_blank" rel="noreferrer" className="btn-primary">
              Download Resume <FiDownload size={16} />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Resume;
