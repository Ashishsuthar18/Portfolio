import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiSearch } from "react-icons/fi";
import { projectApi } from "../../api/endpoints";
import SectionHeading from "../common/SectionHeading";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";

const CATEGORIES = ["All", "Web App", "Mobile App", "Machine Learning", "Systems", "Game", "Other"];

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timeout = setTimeout(async () => {
      setLoading(true);
      try {
        const { data } = await projectApi.list({
          category: category === "All" ? undefined : category,
          search: search || undefined,
        });
        setProjects(data.data);
      } catch {
        setProjects([]);
      } finally {
        setLoading(false);
      }
    }, 300); // debounce so typing doesn't fire a request per keystroke

    return () => clearTimeout(timeout);
  }, [category, search]);

  return (
    <section id="projects" className="section-container py-24">
      <SectionHeading
        sheet="SHEET 06 — PROJECTS"
        title="Things I've built"
        description="A mix of class projects and weekend builds. Filter by category or search by name, tech, or description."
      />

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide transition ${
                category === cat
                  ? "bg-blueprint-600 text-white"
                  : "border border-line-light text-ink-muted hover:border-blueprint-500 hover:text-blueprint-600 dark:border-line-dark dark:text-mist-muted dark:hover:border-blueprint-400 dark:hover:text-blueprint-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <FiSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted dark:text-mist-muted"
            size={16}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-md border border-line-light bg-paper-elevated py-2 pl-9 pr-3 text-sm outline-none transition focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated dark:focus:border-blueprint-400"
          />
        </div>
      </div>

      <div className="mt-8">
        {loading ? (
          <Loader label="Loading" />
        ) : projects.length === 0 ? (
          <EmptyState
            title="No matching projects"
            description="Try a different category or search term."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.07 }}
                className="card-surface flex flex-col overflow-hidden"
              >
                <div className="aspect-video w-full overflow-hidden bg-paper dark:bg-navy">
                  {project.image?.url ? (
                    <img
                      src={project.image.url}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    />
                  ) : (
                    <div className="bg-blueprint-grid flex h-full w-full items-center justify-center font-mono text-xs uppercase text-ink-muted dark:text-mist-muted">
                      No preview
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-semibold">{project.title}</h3>
                    {project.featured && (
                      <span className="tag-chip border-copper-400 text-copper-500">Featured</span>
                    )}
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted dark:text-mist-muted">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack?.map((tech) => (
                      <span key={tech} className="tag-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary flex-1 text-xs"
                      >
                        <FiGithub size={14} /> Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary flex-1 text-xs"
                      >
                        <FiExternalLink size={14} /> Live
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
