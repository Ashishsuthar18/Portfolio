import React from "react";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { FiFolder, FiAward, FiBookOpen, FiBarChart2, FiInbox, FiArrowRight } from "react-icons/fi";
import useFetch from "../../hooks/useFetch";
import { contactApi } from "../../api/endpoints";
import Loader from "../common/Loader";

const StatCard = ({ icon: Icon, label, value, to }) => (
  <Link to={to} className="card-surface flex items-center gap-4 p-5 transition hover:border-blueprint-400">
    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-blueprint-50 text-blueprint-600 dark:bg-blueprint-500/10 dark:text-blueprint-400">
      <Icon size={20} />
    </span>
    <div>
      <p className="font-display text-2xl font-semibold">{value}</p>
      <p className="text-xs text-ink-muted dark:text-mist-muted">{label}</p>
    </div>
  </Link>
);

const AdminDashboard = () => {
  const { data, loading } = useFetch(() => contactApi.dashboardStats(), []);
  const stats = data?.data;

  const chartData = stats
    ? [
        { name: "Projects", count: stats.projects },
        { name: "Certificates", count: stats.certificates },
        { name: "Qualifications", count: stats.qualifications },
        { name: "Skills", count: stats.skills },
      ]
    : [];

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Dashboard</h1>
      <p className="mt-1 text-sm text-ink-muted dark:text-mist-muted">
        Overview of your portfolio content and recent contact activity.
      </p>

      {loading ? (
        <Loader label="Loading" />
      ) : (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <StatCard icon={FiFolder} label="Projects" value={stats.projects} to="/admin/projects" />
            <StatCard icon={FiAward} label="Certificates" value={stats.certificates} to="/admin/certificates" />
            <StatCard icon={FiBookOpen} label="Qualifications" value={stats.qualifications} to="/admin/qualifications" />
            <StatCard icon={FiBarChart2} label="Skills" value={stats.skills} to="/admin/skills" />
            <StatCard icon={FiInbox} label="Unread Messages" value={stats.unreadMessages} to="/admin/messages" />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div className="card-surface p-6">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-muted dark:text-mist-muted">
                Content overview
              </p>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#DEDFE3" opacity={0.4} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#8A92A3" />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} stroke="#8A92A3" />
                    <Tooltip
                      contentStyle={{ borderRadius: 6, fontSize: 12, fontFamily: "Inter, sans-serif" }}
                    />
                    <Bar dataKey="count" fill="#3554FF" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card-surface p-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-muted dark:text-mist-muted">
                  Recent messages
                </p>
                <Link
                  to="/admin/messages"
                  className="flex items-center gap-1 text-xs text-blueprint-600 dark:text-blueprint-400"
                >
                  View all <FiArrowRight size={12} />
                </Link>
              </div>
              <div className="mt-4 space-y-3">
                {stats.recentMessages.length === 0 ? (
                  <p className="text-sm text-ink-muted dark:text-mist-muted">No messages yet.</p>
                ) : (
                  stats.recentMessages.map((msg) => (
                    <div key={msg._id} className="border-b border-line-light pb-3 last:border-0 dark:border-line-dark">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{msg.name}</p>
                        {!msg.read && <span className="h-2 w-2 rounded-full bg-copper-500" />}
                      </div>
                      <p className="truncate text-xs text-ink-muted dark:text-mist-muted">{msg.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
