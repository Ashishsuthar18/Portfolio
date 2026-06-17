import React from "react";
import { Link } from "react-router-dom";
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";
import useFetch from "../../hooks/useFetch";
import { contactApi } from "../../api/endpoints";

const Footer = () => {
  const { data } = useFetch(() => contactApi.getInfo(), []);
  const info = data?.data;
  const year = new Date().getFullYear();

  const socials = [
    { href: info?.github, icon: FiGithub, label: "GitHub" },
    { href: info?.linkedin, icon: FiLinkedin, label: "LinkedIn" },
    { href: info?.twitter, icon: FiTwitter, label: "Twitter" },
    { href: info?.email ? `mailto:${info.email}` : null, icon: FiMail, label: "Email" },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-line-light bg-paper dark:border-line-dark dark:bg-navy">
      <div className="section-container flex flex-col items-center gap-5 py-10 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs uppercase tracking-wide text-ink-muted dark:text-mist-muted">
          © {year} Ashish Suthar — Built sheet by sheet.
        </p>

        <div className="flex items-center gap-4">
          {socials.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={label === "Email" ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={label}
              className="text-ink-muted transition hover:text-blueprint-600 dark:text-mist-muted dark:hover:text-blueprint-400"
            >
              <Icon size={17} />
            </a>
          ))}
          <Link
            to="/admin/login"
            className="font-mono text-[11px] uppercase tracking-wide text-ink-muted/60 transition hover:text-blueprint-600 dark:text-mist-muted/50 dark:hover:text-blueprint-400"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
