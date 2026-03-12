import { useEffect, useState } from "react";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import { useAuth } from "../../components/auth/AuthContext";
import { useToast } from "../../components/ui/ToastContext";
import api from "../../utils/api";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function AnalyticsPage() {
  const { requireRole } = useAuth();
  const { addToast } = useToast();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!requireRole("admin")) return;
    const fetchData = async () => {
      try {
        const res = await api.get("/complaints/admin/analytics");
        setAnalytics(res.data);
      } catch {
        addToast("Failed to load analytics", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const monthlyData =
    analytics?.byMonth.map((m) => ({
      name: `${m._id.month}/${m._id.year}`,
      count: m.count
    })) || [];

  return (
    <DashboardLayout>
      {loading ? (
        <div className="space-y-2">
          <div className="skeleton h-8" />
          <div className="skeleton h-40" />
        </div>
      ) : !analytics ? (
        <p className="text-sm text-slate-600 dark:text-slate-300">No analytics data.</p>
      ) : (
        <div className="space-y-6">
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
            Analytics & Trends
          </h1>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="card">
              <p className="text-xs text-slate-500">Pending</p>
              <p className="mt-1 text-2xl font-semibold text-amber-500">
                {analytics.pending}
              </p>
            </div>
            <div className="card">
              <p className="text-xs text-slate-500">In Progress</p>
              <p className="mt-1 text-2xl font-semibold text-blue-500">
                {analytics.inProgress}
              </p>
            </div>
            <div className="card">
              <p className="text-xs text-slate-500">Resolved</p>
              <p className="mt-1 text-2xl font-semibold text-emerald-500">
                {analytics.resolved}
              </p>
            </div>
          </div>
          <div className="card">
            <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
              Complaints over Time
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="count" stroke="#1D4ED8" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

