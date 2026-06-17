import React from "react";
import Modal from "./Modal";

const ConfirmDialog = ({ open, onClose, onConfirm, title = "Are you sure?", description, loading }) => {
  return (
    <Modal open={open} onClose={onClose} title={title} maxWidth="max-w-sm">
      <p className="text-sm text-ink-muted dark:text-mist-muted">{description}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button onClick={onClose} className="btn-secondary">
          Cancel
        </button>
        <button
          onClick={onConfirm}
          disabled={loading}
          className="rounded-md bg-copper-500 px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-copper-600 disabled:opacity-60"
        >
          {loading ? "Deleting..." : "Delete"}
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
