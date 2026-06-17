import React from "react";
import { motion } from "framer-motion";
import useFetch from "../../hooks/useFetch";
import { skillApi } from "../../api/endpoints";
import SectionHeading from "../common/SectionHeading";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";

const SkillBar = ({ name, proficiency, delay }) => (
  <div>
    <div className="flex items-baseline justify-between">
      <span className="text-sm font-medium">{name}</span>
      <span className="font-mono text-xs text-ink-muted dark:text-mist-muted">{proficiency}%</span>
    </div>
    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line-light dark:bg-line-dark">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-blueprint-500 to-blueprint-400"
        initial={{ width: 0 }}
        whileInView={{ width: `${proficiency}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay, ease: "easeOut" }}
      />
    </div>
  </div>
);

const CATEGORY_ORDER = ["Programming Languages", "Web Development", "Tools & Technologies", "Other"];

const Skills = () => {
  const { data, loading } = useFetch(() => skillApi.list(), []);
  const grouped = data?.grouped || {};
  const categories = CATEGORY_ORDER.filter((cat) => grouped[cat]?.length);

  return (
    <section id="skills" className="section-container py-24">
      <SectionHeading
        sheet="SHEET 04 — SKILLS"
        title="Tools of the trade"
        description="Languages, frameworks, and tools I reach for most, rated by working proficiency."
      />

      <div className="mt-12">
        {loading ? (
          <Loader label="Loading" />
        ) : categories.length === 0 ? (
          <EmptyState title="No skills added yet" description="Check back soon." />
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {categories.map((category, colIdx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: colIdx * 0.08 }}
                className="card-surface space-y-5 p-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-wide text-blueprint-600 dark:text-blueprint-400">
                  {category}
                </p>
                <div className="space-y-4">
                  {grouped[category].map((skill, idx) => (
                    <SkillBar
                      key={skill._id}
                      name={skill.name}
                      proficiency={skill.proficiency}
                      delay={idx * 0.05}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
