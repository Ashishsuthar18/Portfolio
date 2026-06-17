import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiX } from "react-icons/fi";
import useFetch from "../../hooks/useFetch";
import { certificateApi } from "../../api/endpoints";
import SectionHeading from "../common/SectionHeading";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-US", { month: "short", year: "numeric" });

const Certificates = () => {
  const { data, loading } = useFetch(() => certificateApi.list(), []);
  const certificates = data?.data || [];
  const [preview, setPreview] = useState(null);

  return (
    <section id="certificates" className="section-container py-24">
      <SectionHeading
        sheet="SHEET 05 — CERTIFICATIONS"
        title="Certificate courses"
        description="Courses completed outside the classroom, with links to verify each credential."
      />

      <div className="mt-12">
        {loading ? (
          <Loader label="Loading" />
        ) : certificates.length === 0 ? (
          <EmptyState title="No certificates added yet" description="Check back soon." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, idx) => (
              <motion.div
                key={cert._id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                className="card-surface group overflow-hidden"
              >
                <button
                  onClick={() => setPreview(cert)}
                  className="block aspect-[4/3] w-full overflow-hidden bg-paper dark:bg-navy"
                >
                  <img
                    src={cert.image.url}
                    alt={`${cert.title} certificate`}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </button>
                <div className="p-5">
                  <h3 className="font-display font-semibold leading-snug">{cert.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted dark:text-mist-muted">{cert.organization}</p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wide text-ink-muted/80 dark:text-mist-muted/80">
                    {formatDate(cert.completionDate)}
                  </p>
                  <button
                    onClick={() => setPreview(cert)}
                    className="btn-secondary mt-4 w-full text-xs"
                  >
                    View Certificate <FiExternalLink size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {preview && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="card-surface max-h-[90vh] w-full max-w-2xl overflow-y-auto p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display font-semibold">{preview.title}</h3>
                  <p className="text-sm text-ink-muted dark:text-mist-muted">{preview.organization}</p>
                </div>
                <button
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                  className="rounded-md p-1.5 text-ink-muted hover:bg-paper dark:text-mist-muted dark:hover:bg-navy"
                >
                  <FiX size={18} />
                </button>
              </div>
              <img
                src={preview.image.url}
                alt={`${preview.title} certificate full preview`}
                className="w-full rounded-md border border-line-light dark:border-line-dark"
              />
              {(preview.certificateFile?.url || preview.credentialUrl) && (
                <a
                  href={preview.certificateFile?.url || preview.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary mt-4 w-full"
                >
                  Open Full Certificate <FiExternalLink size={14} />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
