import React from "react";

const Loader = ({ label = "Loading", size = "default" }) => {
  const dimension = size === "small" ? "h-5 w-5" : "h-8 w-8";

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16" role="status" aria-live="polite">
      <div
        className={`${dimension} animate-spin rounded-full border-2 border-line-light border-t-blueprint-500 dark:border-line-dark dark:border-t-blueprint-400`}
      />
      <span className="font-mono text-xs uppercase tracking-wider text-ink-muted dark:text-mist-muted">
        {label}
      </span>
    </div>
  );
};

export default Loader;
