import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="bg-blueprint-grid flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="sheet-label">
        <span className="h-px w-6 bg-blueprint-500 dark:bg-blueprint-400" />
        ERROR 404
      </span>
      <h1 className="font-display text-4xl font-semibold">Page not found</h1>
      <p className="max-w-md text-ink-muted dark:text-mist-muted">
        This sheet doesn't exist in the drawing set. Let's get you back to the main page.
      </p>
      <Link to="/" className="btn-primary mt-4">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
