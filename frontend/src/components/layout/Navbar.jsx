import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";
import useActiveSection from "../../hooks/useActiveSection";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "qualifications", label: "Qualifications" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

const NAVBAR_OFFSET = 72; // px - matches navbar height so scrolled-to sections aren't hidden under it

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
  window.scrollTo({ top, behavior: "smooth" });
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(NAV_LINKS.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-line-light bg-paper/90 backdrop-blur-md dark:border-line-dark dark:bg-navy/90"
          : "border-b border-transparent bg-transparent"
      }`}
      style={{ height: NAVBAR_OFFSET }}
    >
      <nav className="section-container flex h-full items-center justify-between">
        <button
          onClick={() => handleNavClick("home")}
          className="font-display text-lg font-semibold tracking-tight"
          aria-label="Go to home section"
        >
          Honey<span className="text-blueprint-500">.</span>
        </button>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id} className="relative">
                <button
                  onClick={() => handleNavClick(link.id)}
                  className={`relative rounded-md px-3.5 py-2 font-mono text-[13px] uppercase tracking-wide transition-colors ${
                    isActive
                      ? "text-blueprint-600 dark:text-blueprint-400"
                      : "text-ink-muted hover:text-ink dark:text-mist-muted dark:hover:text-mist"
                  }`}
                >
                  {link.label}
                </button>
                {isActive && (
                  <motion.span
                    layoutId="nav-trace"
                    className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-blueprint-500 shadow-[0_0_8px_2px_rgba(53,84,255,0.5)] dark:bg-blueprint-400 dark:shadow-[0_0_8px_2px_rgba(110,139,255,0.55)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-line-light text-ink lg:hidden dark:border-line-dark dark:text-mist"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-line-light bg-paper lg:hidden dark:border-line-dark dark:bg-navy"
          >
            <ul className="section-container flex flex-col gap-1 py-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className={`block w-full rounded-md px-3 py-2.5 text-left font-mono text-sm uppercase tracking-wide ${
                      activeId === link.id
                        ? "bg-blueprint-50 text-blueprint-600 dark:bg-blueprint-500/10 dark:text-blueprint-400"
                        : "text-ink-muted dark:text-mist-muted"
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
export { scrollToSection };
