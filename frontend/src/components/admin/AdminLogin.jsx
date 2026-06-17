import React, { useState } from "react";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiLock, FiMail, FiEye, FiEyeOff } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { getErrorMessage } from "../../api/axios";

const AdminLogin = () => {
  const { login, isAuthenticated, loading: sessionLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!sessionLoading && isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
      toast.success("Welcome back, Ashish!");
      navigate(location.state?.from?.pathname || "/admin", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-blueprint-grid flex min-h-screen items-center justify-center bg-paper px-4 dark:bg-navy">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card-surface w-full max-w-sm p-8"
      >
        <div className="mb-6 text-center">
          <p className="sheet-label justify-center">
            <span className="h-px w-6 bg-blueprint-500 dark:bg-blueprint-400" />
            RESTRICTED ACCESS
          </p>
          <h1 className="mt-3 font-display text-2xl font-semibold">Admin Sign In</h1>
          <p className="mt-1 text-sm text-ink-muted dark:text-mist-muted">
            Manage portfolio content and messages
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="email" className="text-xs font-medium text-ink-muted dark:text-mist-muted">
              Email
            </label>
            <div className="relative mt-1">
              <FiMail
                className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted dark:text-mist-muted"
                size={15}
              />
              <input
                id="email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-line-light bg-paper-elevated py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated dark:focus:border-blueprint-400"
                placeholder="honey@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="text-xs font-medium text-ink-muted dark:text-mist-muted">
              Password
            </label>
            <div className="relative mt-1">
              <FiLock
                className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted dark:text-mist-muted"
                size={15}
              />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-line-light bg-paper-elevated py-2.5 pl-9 pr-9 text-sm outline-none transition focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated dark:focus:border-blueprint-400"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted dark:text-mist-muted"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff size={15} /> : <FiEye size={15} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-md border border-copper-400/40 bg-copper-400/10 px-3 py-2 text-xs text-copper-500">
              {error}
            </p>
          )}

          <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
