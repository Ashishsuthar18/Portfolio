import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  FiGrid,
  FiUser,
  FiBookOpen,
  FiBarChart2,
  FiAward,
  FiFolder,
  FiFileText,
  FiMail,
  FiInbox,
  FiLogOut,
  FiMenu,
  FiX,
  FiExternalLink,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import ThemeToggle from "../layout/ThemeToggle";

const NAV_ITEMS = [
  { to: "/admin", label: "Dashboard", icon: FiGrid, end: true },
  { to: "/admin/about", label: "About Me", icon: FiUser },
  { to: "/admin/qualifications", label: "Qualifications", icon: FiBookOpen },
  { to: "/admin/skills", label: "Skills", icon: FiBarChart2 },
  { to: "/admin/certificates", label: "Certificates", icon: FiAward },
  { to: "/admin/projects", label: "Projects", icon: FiFolder },
  { to: "/admin/resume", label: "Resume", icon: FiFileText },
  { to: "/admin/contact", label: "Contact Info", icon: FiMail },
  { to: "/admin/messages", label: "Messages", icon: FiInbox },
];

const SidebarLinks = ({ onNavigate }) => (
  <nav className="flex flex-1 flex-col gap-1 px-3">
    {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
      <NavLink
        key={to}
        to={to}
        end={end}
        onClick={onNavigate}
        className={({ isActive }) =>
          `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition ${
            isActive
              ? "bg-blueprint-600 text-white"
              : "text-ink-muted hover:bg-paper hover:text-ink dark:text-mist-muted dark:hover:bg-navy dark:hover:text-mist"
          }`
        }
      >
        <Icon size={16} />
        {label}
      </NavLink>
    ))}
  </nav>
);

const AdminLayout = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-paper dark:bg-navy">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 flex-col border-r border-line-light bg-paper-elevated py-6 lg:flex dark:border-line-dark dark:bg-navy-elevated">
        <div className="mb-6 px-5">
          <p className="font-display text-lg font-semibold">
            Honey<span className="text-blueprint-500">.</span>
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-muted dark:text-mist-muted">
            Admin Console
          </p>
        </div>
        <SidebarLinks />
        <div className="mt-auto space-y-2 px-3 pt-4">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-ink-muted transition hover:bg-paper hover:text-ink dark:text-mist-muted dark:hover:bg-navy dark:hover:text-mist"
          >
            <FiExternalLink size={16} /> View Site
          </a>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-copper-500 transition hover:bg-copper-400/10"
          >
            <FiLogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <header className="flex h-16 items-center justify-between border-b border-line-light bg-paper-elevated px-4 dark:border-line-dark dark:bg-navy-elevated lg:px-6">
          <button
            onClick={() => setMobileOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-line-light text-ink lg:hidden dark:border-line-dark dark:text-mist"
            aria-label="Open menu"
          >
            <FiMenu size={18} />
          </button>
          <p className="hidden font-mono text-xs uppercase tracking-wide text-ink-muted dark:text-mist-muted lg:block">
            Signed in as {admin?.name}
          </p>
          <ThemeToggle />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex bg-black/50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="flex h-full w-64 flex-col bg-paper-elevated py-6 dark:bg-navy-elevated"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6 flex items-center justify-between px-5">
                <p className="font-display text-lg font-semibold">
                  Honey<span className="text-blueprint-500">.</span>
                </p>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                  <FiX size={18} />
                </button>
              </div>
              <SidebarLinks onNavigate={() => setMobileOpen(false)} />
              <div className="px-3 pt-4">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-copper-500 transition hover:bg-copper-400/10"
                >
                  <FiLogOut size={16} /> Logout
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminLayout;
