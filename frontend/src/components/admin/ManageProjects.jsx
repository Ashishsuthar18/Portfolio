import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiUpload } from "react-icons/fi";
import { projectApi } from "../../api/endpoints";
import { getErrorMessage } from "../../api/axios";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";
import Modal from "../common/Modal";
import ConfirmDialog from "../common/ConfirmDialog";
import TagInput from "../common/TagInput";

const CATEGORIES = ["Web App", "Mobile App", "Machine Learning", "Systems", "Game", "Other"];
const EMPTY_FORM = {
  title: "",
  description: "",
  techStack: [],
  category: CATEGORIES[0],
  githubUrl: "",
  liveUrl: "",
  featured: false,
  order: 0,
};

const ManageProjects = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadItems = async () => {
    setLoading(true);
    try {
      const { data } = await projectApi.list();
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
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm(item);
    setImageFile(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      ["title", "description", "category", "githubUrl", "liveUrl"].forEach((field) =>
        formData.append(field, form[field] || "")
      );
      formData.append("featured", form.featured ? "true" : "false");
      formData.append("order", String(form.order || 0));
      formData.append("techStack", JSON.stringify(form.techStack || []));
      if (imageFile) formData.append("image", imageFile);

      if (editingId) {
        await projectApi.update(editingId, formData);
        toast.success("Project updated");
      } else {
        await projectApi.create(formData);
        toast.success("Project added");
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
      await projectApi.remove(deleteTarget._id);
      toast.success("Project deleted");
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
          <h1 className="font-display text-2xl font-semibold">Projects</h1>
          <p className="mt-1 text-sm text-ink-muted dark:text-mist-muted">Showcased on the public Projects section</p>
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
            title="No projects yet"
            description="Add your first project."
            actionLabel="Add Project"
            onAction={openCreate}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div key={item._id} className="card-surface overflow-hidden">
                <div className="aspect-video w-full bg-paper dark:bg-navy">
                  {item.image?.url && (
                    <img src={item.image.url} alt={item.title} className="h-full w-full object-cover" />
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-semibold">{item.title}</p>
                    {item.featured && <span className="tag-chip border-copper-400 text-copper-500">Featured</span>}
                  </div>
                  <p className="mt-1 text-xs text-ink-muted dark:text-mist-muted">{item.category}</p>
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

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Edit Project" : "Add Project"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Title</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Description</label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 w-full resize-none rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
          <TagInput
            label="Tech Stack"
            tags={form.techStack || []}
            onChange={(tags) => setForm({ ...form, techStack: tags })}
          />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">
                Display Order <span className="opacity-60">(0 = first)</span>
              </label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">GitHub URL</label>
              <input
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
                placeholder="https://github.com/..."
              />
            </div>
            <div>
              <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Live Demo URL</label>
              <input
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
                placeholder="https://..."
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="h-4 w-4 accent-blueprint-600"
            />
            Mark as featured
          </label>

          <label className="btn-secondary w-full cursor-pointer text-xs">
            <FiUpload size={13} /> {imageFile ? imageFile.name : "Upload Project Image"}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </label>

          <button type="submit" disabled={saving} className="btn-primary w-full disabled:opacity-60">
            {saving ? "Saving..." : editingId ? "Update Project" : "Add Project"}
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

export default ManageProjects;
