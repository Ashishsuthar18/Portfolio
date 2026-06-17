import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { FiTrash2, FiMail, FiCheck } from "react-icons/fi";
import { contactApi } from "../../api/endpoints";
import { getErrorMessage } from "../../api/axios";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";
import ConfirmDialog from "../common/ConfirmDialog";

const formatDate = (date) =>
  new Date(date).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await contactApi.listMessages();
      setMessages(data.data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleRead = async (msg) => {
    try {
      const { data } = await contactApi.updateMessageStatus(msg._id, !msg.read);
      setMessages((prev) => prev.map((m) => (m._id === msg._id ? data.data : m)));
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await contactApi.removeMessage(deleteTarget._id);
      toast.success("Message deleted");
      setDeleteTarget(null);
      load();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Messages</h1>
      <p className="mt-1 text-sm text-ink-muted dark:text-mist-muted">
        Submissions from the public contact form, newest first.
      </p>

      <div className="mt-6">
        {loading ? (
          <Loader label="Loading" />
        ) : messages.length === 0 ? (
          <EmptyState title="No messages yet" description="They'll show up here as visitors reach out." />
        ) : (
          <div className="space-y-3">
            {messages.map((msg, idx) => (
              <motion.div
                key={msg._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                className={`card-surface p-5 ${!msg.read ? "border-blueprint-400" : ""}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{msg.name}</p>
                      {!msg.read && <span className="h-2 w-2 rounded-full bg-copper-500" />}
                    </div>
                    <a
                      href={`mailto:${msg.email}`}
                      className="text-xs text-blueprint-600 hover:underline dark:text-blueprint-400"
                    >
                      {msg.email}
                    </a>
                  </div>
                  <span className="font-mono text-xs text-ink-muted dark:text-mist-muted">
                    {formatDate(msg.createdAt)}
                  </span>
                </div>

                <p className="mt-2 text-sm font-medium text-ink-muted dark:text-mist-muted">{msg.subject}</p>
                <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed">{msg.message}</p>

                <div className="mt-4 flex gap-2">
                  <button onClick={() => toggleRead(msg)} className="btn-secondary text-xs">
                    {msg.read ? (
                      <>
                        <FiMail size={13} /> Mark Unread
                      </>
                    ) : (
                      <>
                        <FiCheck size={13} /> Mark Read
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setDeleteTarget(msg)}
                    className="flex items-center justify-center gap-1 rounded-md border border-line-light px-3 text-xs text-copper-500 dark:border-line-dark"
                  >
                    <FiTrash2 size={13} /> Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        description={`This will permanently delete the message from "${deleteTarget?.name}".`}
      />
    </div>
  );
};

export default Messages;
