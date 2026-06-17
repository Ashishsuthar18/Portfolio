import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiSave, FiUpload } from "react-icons/fi";
import { aboutApi } from "../../api/endpoints";
import { getErrorMessage } from "../../api/axios";
import Loader from "../common/Loader";
import TagInput from "../common/TagInput";

const ManageAbout = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await aboutApi.get();
        setForm(data.data);
        setPreview(data.data.profileImage?.url || "");
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      ["name", "title", "tagline", "bio", "careerObjective", "location", "yearsOfExperience"].forEach(
        (field) => formData.append(field, form[field] ?? "")
      );
      ["interests", "hobbies", "technicalInterests"].forEach((field) =>
        formData.append(field, JSON.stringify(form[field] || []))
      );
      if (imageFile) formData.append("profileImage", imageFile);

      const { data } = await aboutApi.update(formData);
      setForm(data.data);
      toast.success("About section updated");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) return <Loader label="Loading" />;

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-2xl font-semibold">About Me</h1>
      <p className="mt-1 text-sm text-ink-muted dark:text-mist-muted">
        This content powers the Hero and About sections on the public site.
      </p>

      <form onSubmit={handleSubmit} className="card-surface mt-6 space-y-5 p-6">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 overflow-hidden rounded-md border border-line-light bg-paper dark:border-line-dark dark:bg-navy">
            {preview ? (
              <img src={preview} alt="Profile preview" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-display text-2xl text-blueprint-300">
                {form.name?.[0] || "H"}
              </div>
            )}
          </div>
          <label className="btn-secondary cursor-pointer text-sm">
            <FiUpload size={14} /> Change Photo
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Name</label>
            <input
              value={form.name || ""}
              onChange={(e) => handleField("name", e.target.value)}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Title</label>
            <input
              value={form.title || ""}
              onChange={(e) => handleField("title", e.target.value)}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Hero Tagline</label>
          <input
            value={form.tagline || ""}
            onChange={(e) => handleField("tagline", e.target.value)}
            className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Bio</label>
          <textarea
            rows={4}
            value={form.bio || ""}
            onChange={(e) => handleField("bio", e.target.value)}
            className="mt-1 w-full resize-none rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Career Objective</label>
          <textarea
            rows={3}
            value={form.careerObjective || ""}
            onChange={(e) => handleField("careerObjective", e.target.value)}
            className="mt-1 w-full resize-none rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
          />
        </div>

        <TagInput
          label="Technical Interests"
          tags={form.technicalInterests || []}
          onChange={(tags) => handleField("technicalInterests", tags)}
        />
        <TagInput
          label="Interests"
          tags={form.interests || []}
          onChange={(tags) => handleField("interests", tags)}
        />
        <TagInput
          label="Hobbies"
          tags={form.hobbies || []}
          onChange={(tags) => handleField("hobbies", tags)}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">Location</label>
            <input
              value={form.location || ""}
              onChange={(e) => handleField("location", e.target.value)}
              className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
            />
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
          {saving ? "Saving..." : "Save Changes"} <FiSave size={15} />
        </button>
      </form>
    </div>
  );
};

export default ManageAbout;
