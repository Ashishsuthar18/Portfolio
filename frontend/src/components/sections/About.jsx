import React from "react";
import { motion } from "framer-motion";
import useFetch from "../../hooks/useFetch";
import { aboutApi } from "../../api/endpoints";
import SectionHeading from "../common/SectionHeading";
import Loader from "../common/Loader";

const InfoList = ({ title, items }) => (
  <div className="card-surface p-5">
    <p className="font-mono text-[11px] uppercase tracking-wide text-ink-muted dark:text-mist-muted">
      {title}
    </p>
    <ul className="mt-3 flex flex-wrap gap-2">
      {items && items.length > 0 ? (
        items.map((entry) => (
          <li key={entry} className="tag-chip">
            {entry}
          </li>
        ))
      ) : (
        <li className="text-sm text-ink-muted dark:text-mist-muted">Not added yet.</li>
      )}
    </ul>
  </div>
);

const About = () => {
  const { data, loading } = useFetch(() => aboutApi.get(), []);
  const about = data?.data;

  return (
    <section id="about" className="section-container py-24">
      <SectionHeading
        sheet="SHEET 02 — ABOUT"
        title="The person behind the code"
        description="A short profile covering background, goals, and what keeps me curious outside of class."
      />

      {loading ? (
        <Loader label="Loading" />
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="card-surface p-6">
              <p className="font-mono text-[11px] uppercase tracking-wide text-blueprint-600 dark:text-blueprint-400">
                Bio
              </p>
              <p className="mt-3 leading-relaxed text-ink-muted dark:text-mist-muted">{about?.bio}</p>
            </div>

            <div className="card-surface p-6">
              <p className="font-mono text-[11px] uppercase tracking-wide text-blueprint-600 dark:text-blueprint-400">
                Career objective
              </p>
              <p className="mt-3 leading-relaxed text-ink-muted dark:text-mist-muted">
                {about?.careerObjective}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5"
          >
            <InfoList title="Technical interests" items={about?.technicalInterests} />
            <InfoList title="Interests" items={about?.interests} />
            <InfoList title="Hobbies" items={about?.hobbies} />
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default About;
