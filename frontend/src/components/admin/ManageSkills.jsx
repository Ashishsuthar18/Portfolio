import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { skillApi } from "../../api/endpoints";
import { getErrorMessage } from "../../api/axios";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";
import Modal from "../common/Modal";
import ConfirmDialog from "../common/ConfirmDialog";

const CATEGORIES = ["Programming Languages", "Web Development", "Tools & Technologies", "Other"];
const EMPTY_FORM = { name: "", category: CATEGORIES[0], proficiency: 70, order: 0 };

const ManageSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadSkills = async () => {
    setLoading(true);
    try {
      const { data } = await skillApi.list();
      setSkills(data.data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (skill) => {
    setEditingId(skill._id);
    setForm(skill);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, proficiency: Number(form.proficiency), order: Number(form.order) };
      if (editingId) {
        await skillApi.update(editingId, payload);
        toast.success("Skill updated");
      } else {
        await skillApi.create(payload);
        toast.success("Skill added");
      }
      setModalOpen(false);
      loadSkills();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await skillApi.remove(deleteTarget._id);
      toast.success("Skill deleted");
      setDeleteTarget(null);
      loadSkills();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const grouped = CATEGORIES.map((cat) => ({ cat, items: skills.filter((s) => s.category === cat) })).filter(
    (g) => g.items.length
  );

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">Skills</h1>
          <p className="mt-1 text-sm text-ink-muted dark:text-mist-muted">
            Drives the progress bars on the public Skills section
          </p>
        </div>
        <button onClick={openCreate} className="btn-primary">
          <FiPlus size={16} /> Add
        </button>
      </div>

      <div className="mt-6">
        {loading ? (
          <Loader label="Loading" />
        ) : skills.length === 0 ? (
          <EmptyState
            title="No skills yet"
            description="Add your first skill."
            actionLabel="Add Skill"
            onAction={openCreate}
          />
        ) : (
          <div className="space-y-6">
            {grouped.map(({ cat, items }) => (
              <div key={cat}>
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-muted dark:text-mist-muted">
                  {cat}
                </p>
                <div className="mt-2 space-y-2">
                  {items.map((skill) => (
                    <div key={skill._id} className="card-surface flex items-center justify-between gap-4 p-4">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{skill.name}</p>
                        <div className="mt-1.5 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-line-light dark:bg-line-dark">
                          <div
                            className="h-full rounded-full bg-blueprint-500"
                            style={{ width: `${skill.proficiency}%` }}
                          />
                        </div>
                      </div>
                      <span className="font-mono text-xs text-ink-muted dark:text-mist-muted">
                        {skill.proficiency}%
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(skill)}
                          className="rounded-md p-2 text-ink-muted hover:bg-paper hover:text-blueprint-600 dark:text-mist-muted dark:hover:bg-navy"
                          aria-label="Edit"
                        >
                          <FiEdit2 size={15} />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(skill)}
                          className="rounded-md p-2 text-ink-muted hover:bg-copper-400/10 hover:text-copper-500 dark:text-mist-muted"
                          aria-label="Delete"
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Edit Skill" : "Add Skill"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Skill Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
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
              Proficiency: {form.proficiency}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={form.proficiency}
              onChange={(e) => setForm({ ...form, proficiency: e.target.value })}
              className="mt-2 w-full accent-blueprint-600"
            />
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
          <button type="submit" disabled={saving} className="btn-primary w-full disabled:opacity-60">
            {saving ? "Saving..." : editingId ? "Update Skill" : "Add Skill"}
          </button>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        description={`This will permanently remove "${deleteTarget?.name}".`}
      />
    </div>
  );
};

export default ManageSkills;
