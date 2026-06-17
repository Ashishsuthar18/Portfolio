import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiSave } from "react-icons/fi";
import { contactApi } from "../../api/endpoints";
import { getErrorMessage } from "../../api/axios";
import Loader from "../common/Loader";

const FIELDS = [
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "location", label: "Location" },
  { key: "linkedin", label: "LinkedIn URL" },
  { key: "github", label: "GitHub URL" },
  { key: "twitter", label: "Twitter / X URL" },
  { key: "instagram", label: "Instagram URL" },
  { key: "leetcode", label: "LeetCode URL" },
  { key: "website", label: "Personal Website" },
];

const ManageContact = () => {
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await contactApi.getInfo();
        setForm(data.data);
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await contactApi.updateInfo(form);
      setForm(data.data);
      toast.success("Contact info updated");
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) return <Loader label="Loading" />;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-2xl font-semibold">Contact Info</h1>
      <p className="mt-1 text-sm text-ink-muted dark:text-mist-muted">
        Powers the Contact section and footer social links.
      </p>

      <form onSubmit={handleSubmit} className="card-surface mt-6 space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {FIELDS.map(({ key, label }) => (
            <div key={key}>
              <label className="text-xs font-medium text-ink-muted dark:text-mist-muted">{label}</label>
              <input
                value={form[key] || ""}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="mt-1 w-full rounded-md border border-line-light bg-paper-elevated px-3 py-2.5 text-sm outline-none focus:border-blueprint-500 dark:border-line-dark dark:bg-navy-elevated"
              />
            </div>
          ))}
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.availableForWork}
            onChange={(e) => setForm({ ...form, availableForWork: e.target.checked })}
            className="h-4 w-4 accent-blueprint-600"
          />
          Show "Open to internships & roles" badge
        </label>

        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
          {saving ? "Saving..." : "Save Changes"} <FiSave size={15} />
        </button>
      </form>
    </div>
  );
};

export default ManageContact;
