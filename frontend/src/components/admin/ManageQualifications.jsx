import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { qualificationApi } from "../../api/endpoints";
import { getErrorMessage } from "../../api/axios";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";
import Modal from "../common/Modal";
import ConfirmDialog from "../common/ConfirmDialog";
import TagInput from "../common/TagInput";

const EMPTY_FORM = {
  degree: "",
  institution: "",
  startYear: "",
  endYear: "",
  scoreType: "CGPA",
  score: "",
  maxScore: 10,
  achievements: [],
  description: "",
  order: 0,
};

const ManageQualifications = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadItems = async () => {
    setLoading(true);
    try {
      const { data } = await qualificationApi.list();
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
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({ ...item, endYear: item.endYear || "" });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        startYear: Number(form.startYear),
        endYear: form.endYear ? Number(form.endYear) : undefined,
        score: Number(form.score),
        maxScore: Number(form.maxScore),
        order: Number(form.order),
      };

      if (editingId) {
        await qualificationApi.update(editingId, payload);
        toast.success("Qualification updated");
      } else {
        await qualificationApi.create(payload);
        toast.success("Qualification added");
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
      await qualificationApi.remove(deleteTarget._id);
      toast.success("Qualification deleted");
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
          <h1 className="font-display text-2xl font-semibold">Qualifications</h1>
          <p className="mt-1 text-sm text-ink-muted dark:text-mist-muted">Education timeline entries</p>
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
            title="No qualifications yet"
            description="Add your first education entry."
            actionLabel="Add Qualification"
            onAction={openCreate}
          />
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item._id} className="card-surface flex items-start justify-between gap-4 p-5">
                <div>
                  <p className="font-display font-semibold">{item.degree}</p>
                  <p className="text-sm text-ink-muted dark:text-mist-muted">
                    {item.institution} · {item.startYear}–{item.endYear || "Present"} · {item.scoreType}{" "}
                    {item.score}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => openEdit(item)}
                    className="rounded-md p-2 text-ink-muted hover:bg-paper hover:text-blueprint-600 dark:text-mist-muted dark:hover:bg-navy"
                    aria-label="Edit"
                  >
                    <FiEdit2 size={15} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(item)}
                    className="rounded-md p-2 text-ink-muted hover:bg-copper-400/10 hover:text-copper-500 dark:text-mist-muted"
                    aria-label="Delete"
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Qualification" : "Add Qualification"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Degree / Exam</label>
            <input
              required
              value={form.degree}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Institution</label>
            <input
              required
              value={form.institution}
              onChange={(e) => setForm({ ...form, institution: e.target.value })}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Start Year</label>
              <input
                required
                type="number"
                value={form.startYear}
                onChange={(e) => setForm({ ...form, startYear: e.target.value })}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">
                End Year <span className="opacity-60">(blank = present)</span>
              </label>
              <input
                type="number"
                value={form.endYear}
                onChange={(e) => setForm({ ...form, endYear: e.target.value })}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Score Type</label>
              <select
                value={form.scoreType}
                onChange={(e) => setForm({ ...form, scoreType: e.target.value })}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
              >
                <option value="CGPA">CGPA</option>
                <option value="Percentage">Percentage</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Score</label>
              <input
                required
                type="number"
                step="0.01"
                value={form.score}
                onChange={(e) => setForm({ ...form, score: e.target.value })}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Max Score</label>
              <input
                type="number"
                value={form.maxScore}
                onChange={(e) => setForm({ ...form, maxScore: e.target.value })}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
              />
            </div>
          </div>

          <TagInput
            label="Achievements"
            tags={form.achievements || []}
            onChange={(tags) => setForm({ ...form, achievements: tags })}
          />

          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 w-full resize-none rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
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
            {saving ? "Saving..." : editingId ? "Update Qualification" : "Add Qualification"}
          </button>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        description={`This will permanently remove "${deleteTarget?.degree}" from the timeline.`}
      />
    </div>
  );
};

export default ManageQualifications;
