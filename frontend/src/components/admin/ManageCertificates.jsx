import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiUpload } from "react-icons/fi";
import { certificateApi } from "../../api/endpoints";
import { getErrorMessage } from "../../api/axios";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";
import Modal from "../common/Modal";
import ConfirmDialog from "../common/ConfirmDialog";
import TagInput from "../common/TagInput";

const EMPTY_FORM = {
  title: "",
  organization: "",
  completionDate: "",
  description: "",
  skillsCovered: [],
  credentialUrl: "",
};

const ManageCertificates = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadItems = async () => {
    setLoading(true);
    try {
      const { data } = await certificateApi.list();
      setItems(data.data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
    setPdfFile(null);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({ ...item, completionDate: item.completionDate?.slice(0, 10) });
    setImageFile(null);
    setPdfFile(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingId && !imageFile) {
      toast.error("A certificate preview image is required");
      return;
    }
    setSaving(true);
    try {
      const formData = new FormData();
      ["title", "organization", "completionDate", "description", "credentialUrl"].forEach((field) =>
        formData.append(field, form[field] || "")
      );
      formData.append("skillsCovered", JSON.stringify(form.skillsCovered || []));
      if (imageFile) formData.append("image", imageFile);
      if (pdfFile) formData.append("certificateFile", pdfFile);

      if (editingId) {
        await certificateApi.update(editingId, formData);
        toast.success("Certificate updated");
      } else {
        await certificateApi.create(formData);
        toast.success("Certificate added");
      }
      setModalOpen(false);
      loadItems();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await certificateApi.remove(deleteTarget._id);
      toast.success("Certificate deleted");
      setDeleteTarget(null);
      loadItems();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">Certificates</h1>
          <p className="mt-1 text-sm text-ink-muted dark:text-mist-muted">Course completions and credentials</p>
        </div>
        <button onClick={openCreate} className="btn-primary">
          <FiPlus size={16} /> Add
        </button>
      </div>

      <div className="mt-6">
        {loading ? (
          <Loader label="Loading" />
        ) : items.length === 0 ? (
          <EmptyState
            title="No certificates yet"
            description="Add your first certificate."
            actionLabel="Add Certificate"
            onAction={openCreate}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div key={item._id} className="card-surface overflow-hidden">
                <img src={item.image.url} alt={item.title} className="h-32 w-full object-cover" />
                <div className="p-4">
                  <p className="font-display text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-ink-muted dark:text-mist-muted">{item.organization}</p>
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => openEdit(item)} className="btn-secondary flex-1 text-xs">
                      <FiEdit2 size={13} /> Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget(item)}
                      className="flex items-center justify-center rounded-md border border-line-light px-3 text-copper-500 dark:border-line-dark"
                      aria-label="Delete"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Certificate" : "Add Certificate"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Course / Title</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Issuing Organization</label>
            <input
              required
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Completion Date</label>
            <input
              required
              type="date"
              value={form.completionDate}
              onChange={(e) => setForm({ ...form, completionDate: e.target.value })}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 w-full resize-none rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
          <TagInput
            label="Skills Covered"
            tags={form.skillsCovered || []}
            onChange={(tags) => setForm({ ...form, skillsCovered: tags })}
          />
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">
              Credential URL <span className="opacity-60">(optional verification link)</span>
            </label>
            <input
              value={form.credentialUrl}
              onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
              placeholder="https://coursera.org/verify/..."
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="btn-secondary cursor-pointer text-xs">
              <FiUpload size={13} /> {imageFile ? imageFile.name.slice(0, 16) : "Preview Image*"}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
            <label className="btn-secondary cursor-pointer text-xs">
              <FiUpload size={13} /> {pdfFile ? pdfFile.name.slice(0, 16) : "Full PDF (optional)"}
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
          </div>

          <button type="submit" disabled={saving} className="btn-primary w-full disabled:opacity-60">
            {saving ? "Saving..." : editingId ? "Update Certificate" : "Add Certificate"}
          </button>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        description={`This will permanently remove "${deleteTarget?.title}".`}
      />
    </div>
  );
};

export default ManageCertificates;
