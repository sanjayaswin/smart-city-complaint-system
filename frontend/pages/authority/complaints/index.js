import { useEffect, useState } from "react";
import DashboardLayout from "../../../components/Layout/DashboardLayout";
import { useAuth } from "../../../components/auth/AuthContext";
import { useToast } from "../../../components/ui/ToastContext";
import api from "../../../utils/api";
import StatusBadge from "../../../components/ui/StatusBadge";
import Link from "next/link";

export default function AuthorityComplaintsPage() {
  const { requireRole } = useAuth();
  const { addToast } = useToast();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: "",
    category: "",
    location: "",
    search: ""
  });

  useEffect(() => {
    if (!requireRole("authority")) return;
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get("/complaints", { params: filters });
      setComplaints(res.data);
    } catch {
      addToast("Failed to load complaints", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleApply = (e) => {
    e.preventDefault();
    fetchData();
  };

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Complaint Management
        </h1>
        <form
          onSubmit={handleApply}
          className="card grid gap-3 md:grid-cols-5 md:items-end md:gap-4"
        >
          <div>
            <label className="label">Status</label>
            <select
              name="status"
              className="input"
              value={filters.status}
              onChange={handleChange}
            >
              <option value="">All</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Escalated">Escalated</option>
            </select>
          </div>
          <div>
            <label className="label">Category</label>
            <input
              name="category"
              className="input"
              value={filters.category}
              onChange={handleChange}
              placeholder="Category text"
            />
          </div>
          <div>
            <label className="label">Location</label>
            <input
              name="location"
              className="input"
              value={filters.location}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="label">Search</label>
            <input
              name="search"
              className="input"
              value={filters.search}
              onChange={handleChange}
              placeholder="Title / description"
            />
          </div>
          <div>
            <button type="submit" className="btn-primary w-full">
              Apply Filters
            </button>
          </div>
        </form>

        <div className="card overflow-x-auto">
          {loading ? (
            <div className="space-y-2">
              <div className="skeleton h-10" />
              <div className="skeleton h-10" />
            </div>
          ) : complaints.length === 0 ? (
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No complaints found for selected filters.
            </p>
          ) : (
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <tr>
                  <th className="px-3 py-2">Title</th>
                  <th className="px-3 py-2">Citizen</th>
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
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                  >
                    <td className="px-3 py-2">
                      <Link
                        href={`/authority/complaints/${c._id}`}
                        className="text-primary hover:underline"
                      >
                        {c.title}
                      </Link>
                    </td>
                    <td className="px-3 py-2 text-xs text-slate-600 dark:text-slate-300">
                      {c.user?.name}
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

