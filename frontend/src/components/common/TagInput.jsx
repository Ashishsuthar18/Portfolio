import React, { useState } from "react";
import { FiX, FiPlus } from "react-icons/fi";

const TagInput = ({ label, tags, onChange, placeholder = "Add and press Enter" }) => {
  const [draft, setDraft] = useState("");

  const addTag = () => {
    const value = draft.trim();
    if (!value || tags.includes(value)) return;
    onChange([...tags, value]);
    setDraft("");
  };

  const removeTag = (tag) => {
    onChange(tags.filter((t) => t !== tag));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <div>
      {label && <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">{label}</label>}
      <div className="mt-1.5 flex flex-wrap gap-2 rounded-md border border-line-light bg-paper-elevated p-2.5 dark:border-line-dark dark:bg-navy-elevated">
        {tags.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-1.5 rounded-sm border border-line-light px-2 py-1 font-mono text-[11px] dark:border-line-dark"
          >
            {tag}
            <button type="button" onClick={() => removeTag(tag)} aria-label={`Remove ${tag}`}>
              <FiX size={12} />
            </button>
          </span>
        ))}
        <div className="flex flex-1 items-center gap-1">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="min-w-[120px] flex-1 bg-transparent text-sm outline-none"
          />
          <button
            type="button"
            onClick={addTag}
            className="rounded-md p-1 text-ink-muted hover:text-blueprint-600 dark:text-mist-muted dark:hover:text-blueprint-400"
            aria-label="Add tag"
          >
            <FiPlus size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TagInput;
