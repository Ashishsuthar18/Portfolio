import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiUpload, FiFileText, FiTrash2, FiExternalLink } from "react-icons/fi";
import { resumeApi } from "../../api/endpoints";
import { getErrorMessage } from "../../api/axios";
import Loader from "../common/Loader";
import ConfirmDialog from "../common/ConfirmDialog";

const ManageResume = () => {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await resumeApi.get();
      setResume(data.data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      toast.error("Choose a PDF file first");
      return;
    }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("resume", file);
      const { data } = await resumeApi.upload(formData);
      setResume(data.data);
      setFile(null);
      toast.success("Resume uploaded");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await resumeApi.remove();
      setResume(null);
      setConfirmOpen(false);
      toast.success("Resume removed");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loader label="Loading" />;

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-display text-2xl font-semibold">Resume</h1>
      <p className="mt-1 text-sm text-ink-muted dark:text-mist-muted">
        Uploading a new file replaces the one currently shown on the public site.
      </p>

      {resume?.fileUrl && (
        <div className="card-surface mt-6 flex items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-blueprint-50 text-blueprint-600 dark:bg-blueprint-500/10 dark:text-blueprint-400">
              <FiFileText size={20} />
            </span>
            <div>
              <p className="text-sm font-medium">{resume.originalName}</p>
              <p className="text-xs text-ink-muted dark:text-mist-muted">
                {(resume.fileSize / 1024).toFixed(0)} KB
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <a href={resume.fileUrl} target="_blank" rel="noreferrer" className="btn-secondary text-xs">
              <FiExternalLink size={13} /> View
            </a>
            <button
              onClick={() => setConfirmOpen(true)}
              className="flex items-center justify-center rounded-md border border-line-light px-3 text-copper-500 dark:border-line-dark"
              aria-label="Delete resume"
            >
              <FiTrash2 size={14} />
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleUpload} className="card-surface mt-6 space-y-4 p-6">
        <label className="btn-secondary w-full cursor-pointer">
          <FiUpload size={15} /> {file ? file.name : "Choose PDF File"}
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="hidden"
          />
        </label>
        <button type="submit" disabled={uploading} className="btn-primary w-full disabled:opacity-60">
          {uploading ? "Uploading..." : "Upload Resume"}
        </button>
      </form>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        loading={deleting}
        description="This will remove the resume from the public site until a new one is uploaded."
      />
    </div>
  );
};

export default ManageResume;
