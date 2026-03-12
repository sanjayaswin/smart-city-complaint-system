import { useEffect, useState } from "react";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import { useAuth } from "../../components/auth/AuthContext";
import { useToast } from "../../components/ui/ToastContext";
import api from "../../utils/api";
import StatusBadge from "../../components/ui/StatusBadge";
import Link from "next/link";

export default function MyComplaintsPage() {
  const { requireRole } = useAuth();
  const { addToast } = useToast();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">My Complaints</h1>
        <div className="card overflow-x-auto">
          {loading ? (
            <div className="space-y-2">
              <div className="skeleton h-10" />
              <div className="skeleton h-10" />
            </div>
          ) : complaints.length === 0 ? (
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No complaints submitted yet.
            </p>
          ) : (
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <tr>
                  <th className="px-3 py-2">Title</th>
                  <th className="px-3 py-2">Category</th>
                  <th className="px-3 py-2">Location</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((c) => (
                  <tr
                    key={c._id}
                    className="border-b border-slate-100 text-slate-800 last:border-0 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-100 dark:hover:bg-slate-900"
                  >
                    <td className="px-3 py-2">
                      <Link
                        href={`/citizen/complaints/${c._id}`}
                        className="text-primary hover:underline"
                      >
                        {c.title}
                      </Link>
                    </td>
                    <td className="px-3 py-2 text-xs text-slate-600 dark:text-slate-300">
                      {c.category}
                    </td>
                    <td className="px-3 py-2 text-xs text-slate-600 dark:text-slate-300">
                      {c.location}
                    </td>
                    <td className="px-3 py-2">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-3 py-2 text-xs text-slate-500">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

