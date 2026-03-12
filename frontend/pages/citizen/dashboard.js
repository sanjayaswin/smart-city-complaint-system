import { useEffect, useState } from "react";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import { useAuth } from "../../components/auth/AuthContext";
import { useToast } from "../../components/ui/ToastContext";
import api from "../../utils/api";
import StatusBadge from "../../components/ui/StatusBadge";
import Link from "next/link";

export default function CitizenDashboard() {
  const { user, requireRole } = useAuth();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    if (!requireRole("citizen")) return;
    const fetchData = async () => {
      try {
        const res = await api.get("/complaints/my");
        setComplaints(res.data);
      } catch (err) {
        addToast("Failed to load complaints", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === "Pending").length;
  const inProgress = complaints.filter((c) => c.status === "In Progress").length;
  const resolved = complaints.filter((c) => c.status === "Resolved").length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
              Welcome, {user?.name}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Track your complaints and submit new ones.
            </p>
          </div>
          <Link href="/citizen/submit-complaint" className="btn-primary">
            Submit Complaint
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="card">
            <p className="text-xs text-slate-500">Total Complaints</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-50">
              {total}
            </p>
          </div>
          <div className="card">
            <p className="text-xs text-slate-500">Pending</p>
            <p className="mt-1 text-2xl font-semibold text-amber-500">{pending}</p>
          </div>
          <div className="card">
            <p className="text-xs text-slate-500">In Progress</p>
            <p className="mt-1 text-2xl font-semibold text-blue-500">{inProgress}</p>
          </div>
          <div className="card">
            <p className="text-xs text-slate-500">Resolved</p>
            <p className="mt-1 text-2xl font-semibold text-emerald-500">{resolved}</p>
          </div>
        </div>
        <div className="card">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              Recent Complaints
            </h2>
            <Link href="/citizen/my-complaints" className="text-xs font-medium text-primary">
              View all
            </Link>
          </div>
          {loading ? (
            <div className="space-y-2">
              <div className="skeleton h-10" />
              <div className="skeleton h-10" />
            </div>
          ) : complaints.length === 0 ? (
            <p className="text-sm text-slate-600 dark:text-slate-300">
              You have not submitted any complaints yet.
            </p>
          ) : (
            <div className="space-y-2">
              {complaints.slice(0, 5).map((c) => (
                <Link
                  key={c._id}
                  href={`/citizen/complaints/${c._id}`}
                  className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                >
                  <div>
                    <p className="font-medium text-slate-900 dark:text-slate-50">{c.title}</p>
                    <p className="text-xs text-slate-500">
                      {c.category} • {new Date(c.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <StatusBadge status={c.status} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

