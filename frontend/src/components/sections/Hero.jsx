import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiMail } from "react-icons/fi";
import useFetch from "../../hooks/useFetch";
import { aboutApi } from "../../api/endpoints";
import { scrollToSection } from "../layout/Navbar";
import Loader from "../common/Loader";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const Hero = () => {
  const { data, loading } = useFetch(() => aboutApi.get(), []);
  const about = data?.data;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      {/* Blueprint grid backdrop, signature motif used sparingly */}
      <div className="bg-blueprint-grid absolute inset-0 -z-10 opacity-70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-paper dark:to-navy" />

      {/* Faint circuit-node accents */}
      <motion.span
        className="absolute left-[12%] top-[22%] h-2 w-2 rounded-full bg-copper-400 -z-10"
        animate={{ opacity: [0.25, 0.7, 0.25] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute right-[18%] bottom-[28%] h-2 w-2 rounded-full bg-blueprint-500 -z-10"
        animate={{ opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="section-container w-full">
        {loading ? (
          <Loader label="Loading" />
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div>
              <motion.span variants={item} className="sheet-label">
                <span className="h-px w-6 bg-blueprint-500 dark:bg-blueprint-400" />
                SHEET 01 — INTRODUCTION
              </motion.span>

              <motion.h1
                variants={item}
                className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
              >
                Hi, I'm {about?.name || "Ashish Suthar"}.
              </motion.h1>

              <motion.p
                variants={item}
                className="mt-4 font-mono text-sm uppercase tracking-wide text-blueprint-600 dark:text-blueprint-400"
              >
                {about?.title || "B.Tech Computer Engineering Student"}
              </motion.p>

              <motion.p
                variants={item}
                className="mt-6 max-w-xl text-lg text-ink-muted dark:text-mist-muted"
              >
                {about?.tagline ||
                  "I'm working toward becoming a Data Analyst / Data Scientist, with a growing interest in machine learning."}
              </motion.p>

              <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
                <button onClick={() => scrollToSection("projects")} className="btn-primary">
                  View Projects <FiArrowRight size={16} />
                </button>
                <button onClick={() => scrollToSection("contact")} className="btn-secondary">
                  Contact Me <FiMail size={16} />
                </button>
              </motion.div>
            </div>

            <motion.div variants={item} className="relative mx-auto w-full max-w-sm">
              <div className="relative aspect-square overflow-hidden rounded-md border border-line-light bg-paper-elevated dark:border-line-dark dark:bg-navy-elevated">
                {about?.profileImage?.url ? (
                  <img
                    src={about.profileImage.url}
                    alt={`Portrait of ${about?.name || "Ashish Suthar"}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-7xl text-blueprint-300 dark:text-blueprint-700">
                    {(about?.name || "H")[0]}
                  </div>
                )}
              </div>
              {/* Corner tick marks, like an engineering drawing crop frame */}
              <span className="absolute -left-2 -top-2 h-5 w-5 border-l-2 border-t-2 border-copper-500" />
              <span className="absolute -right-2 -bottom-2 h-5 w-5 border-r-2 border-b-2 border-copper-500" />
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Hero;
