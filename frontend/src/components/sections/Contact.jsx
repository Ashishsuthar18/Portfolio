import React, { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiSend, FiMail, FiMapPin, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import useFetch from "../../hooks/useFetch";
import { contactApi } from "../../api/endpoints";
import api, { getErrorMessage } from "../../api/axios";
import SectionHeading from "../common/SectionHeading";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

const validate = (values) => {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required";
  if (!values.email.trim()) errors.email = "Email is required";
  else if (!EMAIL_REGEX.test(values.email)) errors.email = "Enter a valid email address";
  if (!values.message.trim()) errors.message = "Message can't be empty";
  else if (values.message.length > 3000) errors.message = "Message is too long";
  return errors;
};

const Contact = () => {
  const { data } = useFetch(() => contactApi.getInfo(), []);
  const info = data?.data;

  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await api.post("/contact/message", values);
      toast.success("Message sent! Thanks for reaching out.");
      setValues({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const links = [
    { href: info?.email ? `mailto:${info.email}` : null, icon: FiMail, label: info?.email },
    { href: info?.github, icon: FiGithub, label: "GitHub" },
    { href: info?.linkedin, icon: FiLinkedin, label: "LinkedIn" },
    { href: info?.twitter, icon: FiTwitter, label: "Twitter" },
  ].filter((l) => l.href);

  return (
    <section id="contact" className="section-container py-24">
      <SectionHeading
        sheet="SHEET 08 — CONTACT"
        title="Let's talk"
        description="Have a role, a project, or just want to say hi? The form goes straight to my inbox."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="card-surface space-y-5 p-6"
        >
          {info?.location && (
            <div className="flex items-center gap-3 text-sm text-ink-muted dark:text-mist-muted">
              <FiMapPin size={16} className="text-blueprint-500 dark:text-blueprint-400" />
              {info.location}
            </div>
          )}
          <div className="space-y-3">
            {links.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="flex items-center gap-3 text-sm transition hover:text-blueprint-600 dark:hover:text-blueprint-400"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-md border border-line-light dark:border-line-dark">
                  <Icon size={15} />
                </span>
                {label}
              </a>
            ))}
          </div>
          {info?.availableForWork && (
            <div className="flex items-center gap-2 rounded-md border border-blueprint-300 bg-blueprint-50 px-3 py-2 font-mono text-xs uppercase tracking-wide text-blueprint-600 dark:border-blueprint-700 dark:bg-blueprint-500/10 dark:text-blueprint-400">
              <span className="h-2 w-2 rounded-full bg-blueprint-500" /> Open to internships & roles
            </div>
          )}
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="card-surface space-y-4 p-6"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-xs font-medium text-ink-muted dark:text-mist-muted">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={values.name}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none transition focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated dark:focus:border-blueprint-400"
                placeholder="Jane Doe"
              />
              {errors.name && <p className="mt-1 text-xs text-copper-500">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="text-xs font-medium text-ink-muted dark:text-mist-muted">
                Email
              </label>
              <input
                id="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none transition focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated dark:focus:border-blueprint-400"
                placeholder="jane@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-copper-500">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="text-xs font-medium text-ink-muted dark:text-mist-muted">
              Subject <span className="opacity-60">(optional)</span>
            </label>
            <input
              id="subject"
              name="subject"
              value={values.subject}
              onChange={handleChange}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none transition focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated dark:focus:border-blueprint-400"
              placeholder="Internship opportunity"
            />
          </div>

          <div>
            <label htmlFor="message" className="text-xs font-medium text-ink-muted dark:text-mist-muted">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={handleChange}
              className="mt-1 w-full resize-none rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none transition focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated dark:focus:border-blueprint-400"
              placeholder="Tell me a bit about what you have in mind..."
            />
            {errors.message && <p className="mt-1 text-xs text-copper-500">{errors.message}</p>}
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
            {submitting ? "Sending..." : "Send Message"} <FiSend size={15} />
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
