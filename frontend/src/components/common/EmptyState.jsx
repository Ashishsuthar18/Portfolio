import React from "react";

const EmptyState = ({ title, description, actionLabel, onAction }) => {
  return (
    <div className="card-surface flex flex-col items-center gap-2 px-6 py-12 text-center">
      <p className="font-display text-lg font-semibold">{title}</p>
      {description && <p className="max-w-sm text-sm text-ink-muted dark:text-mist-muted">{description}</p>}
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn-primary mt-4">
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
