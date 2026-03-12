import { useEffect, useState } from "react";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import { useAuth } from "../../components/auth/AuthContext";
import { useToast } from "../../components/ui/ToastContext";
import api from "../../utils/api";
import { BarChart, ResponsiveContainer, Bar, XAxis, YAxis, Tooltip } from "recharts";
import StatusBadge from "../../components/ui/StatusBadge";

export default function AdminDashboard() {
  const { requireRole } = useAuth();
  const { addToast } = useToast();
  const [analytics, setAnalytics] = useState(null);
  const [recentEscalated, setRecentEscalated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!requireRole("admin")) return;
    const fetchData = async () => {
      try {
        const [analyticsRes, escalatedRes] = await Promise.all([
          api.get("/complaints/admin/analytics"),
          api.get("/complaints/admin/escalated")
        ]);
        setAnalytics(analyticsRes.data);
        setRecentEscalated(escalatedRes.data.slice(0, 5));
      } catch {
        addToast("Failed to load analytics", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const chartData =
    analytics?.byCategory.map((c) => ({ name: c._id, count: c.count })) || [];

  return (
    <DashboardLayout>
      {loading ? (
        <div className="space-y-2">
          <div className="skeleton h-8" />
          <div className="skeleton h-40" />
        </div>
      ) : !analytics ? (
        <p className="text-sm text-slate-600 dark:text-slate-300">No data available.</p>
      ) : (
        <div className="space-y-6">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
              Admin Dashboard
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              City-wide overview of complaints and performance.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="card">
              <p className="text-xs text-slate-500">Total Complaints</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-50">
                {analytics.total}
              </p>
            </div>
            <div className="card">
              <p className="text-xs text-slate-500">Pending</p>
              <p className="mt-1 text-2xl font-semibold text-amber-500">
                {analytics.pending}
              </p>
            </div>
            <div className="card">
              <p className="text-xs text-slate-500">Resolved</p>
              <p className="mt-1 text-2xl font-semibold text-emerald-500">
                {analytics.resolved}
              </p>
            </div>
            <div className="card">
              <p className="text-xs text-slate-500">Escalated</p>
              <p className="mt-1 text-2xl font-semibold text-red-500">
                {analytics.escalated}
              </p>
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="card lg:col-span-2">
              <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
                Complaints by Category
              </h2>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#1D4ED8" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="card">
              <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
                Recent Escalated Complaints
              </h2>
              <div className="space-y-2 text-sm">
                {recentEscalated.length === 0 ? (
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    No escalated complaints at the moment.
                  </p>
                ) : (
                  recentEscalated.map((c) => (
                    <div
                      key={c._id}
                      className="rounded-lg border border-slate-200 p-2 dark:border-slate-800"
                    >
                      <p className="font-medium text-slate-900 dark:text-slate-50">
                        {c.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {c.category} • {c.location}
                      </p>
                      <div className="mt-1">
                        <StatusBadge status={c.status} />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

