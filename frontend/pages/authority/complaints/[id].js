import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import DashboardLayout from "../../../components/Layout/DashboardLayout";
import { useAuth } from "../../../components/auth/AuthContext";
import { useToast } from "../../../components/ui/ToastContext";
import api from "../../../utils/api";
import StatusBadge from "../../../components/ui/StatusBadge";

export default function AuthorityComplaintDetailsPage() {
  const router = useRouter();
  const { id } = router.query;
  const { requireRole } = useAuth();
  const { addToast } = useToast();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    status: "",
    resolutionNotes: "",
    assignedDepartment: ""
  });

  useEffect(() => {
    if (!requireRole("authority")) return;
    if (!id) return;
    const fetchData = async () => {
      try {
        const res = await api.get(`/complaints/${id}`);
        setComplaint(res.data);
        setForm({
          status: res.data.status,
          resolutionNotes: res.data.resolutionNotes || "",
          assignedDepartment: res.data.assignedDepartment || ""
        });
      } catch {
        addToast("Failed to load complaint", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.patch(`/complaints/${id}/status`, form);
      setComplaint(res.data);
      addToast("Status updated", "success");
    } catch {
      addToast("Failed to update status", "error");
    }
  };

  return (
    <DashboardLayout>
      {loading ? (
        <div className="space-y-2">
          <div className="skeleton h-8" />
          <div className="skeleton h-40" />
        </div>
      ) : !complaint ? (
        <p className="text-sm text-slate-600 dark:text-slate-300">Complaint not found.</p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                    {complaint.title}
                  </h1>
                  <p className="text-xs text-slate-500">
                    By {complaint.user?.name} •{" "}
                    {new Date(complaint.createdAt).toLocaleString()}
                  </p>
                </div>
                <StatusBadge status={complaint.status} />
              </div>
              <p className="mt-4 text-sm text-slate-700 dark:text-slate-300">
                {complaint.description}
              </p>
              <dl className="mt-4 grid gap-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">Category</dt>
                  <dd className="text-slate-900 dark:text-slate-100">{complaint.category}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Location</dt>
                  <dd className="text-slate-900 dark:text-slate-100">{complaint.location}</dd>
                </div>
              </dl>
              {complaint.image && (
                <img
                  src={complaint.image}
                  alt="Complaint"
                  className="mt-4 max-h-64 w-full rounded-lg object-cover"
                />
              )}
            </div>
            <div className="card">
              <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
                Status Timeline
              </h2>
              <ol className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                {complaint.timeline?.map((t, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <div className="mt-0.5 h-2 w-2 rounded-full bg-primary" />
                    <div>
                      <p className="font-semibold">{t.status}</p>
                      <p>{t.note}</p>
                      <p className="text-[11px] text-slate-500">
                        {new Date(t.updatedAt).toLocaleString()}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="card space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              Update Status
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3 text-sm">
              <div>
                <label className="label">Status</label>
                <select
                  name="status"
                  className="input"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Escalated">Escalated</option>
                </select>
              </div>
              <div>
                <label className="label">Assigned Department</label>
                <input
                  name="assignedDepartment"
                  className="input"
                  value={form.assignedDepartment}
                  onChange={handleChange}
                  placeholder="e.g., Roads & Transport"
                />
              </div>
              <div>
                <label className="label">Resolution Notes</label>
                <textarea
                  name="resolutionNotes"
                  rows={3}
                  className="input"
                  value={form.resolutionNotes}
                  onChange={handleChange}
                  placeholder="Add update or resolution notes"
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Save Update
              </button>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

