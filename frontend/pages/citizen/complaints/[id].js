import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import DashboardLayout from "../../../components/Layout/DashboardLayout";
import { useAuth } from "../../../components/auth/AuthContext";
import { useToast } from "../../../components/ui/ToastContext";
import api from "../../../utils/api";
import StatusBadge from "../../../components/ui/StatusBadge";

export default function ComplaintDetailsPage() {
  const router = useRouter();
  const { id } = router.query;
  const { requireRole } = useAuth();
  const { addToast } = useToast();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!requireRole("citizen")) return;
    if (!id) return;
    const fetchData = async () => {
      try {
        const res = await api.get(`/complaints/${id}`);
        setComplaint(res.data);
      } catch (err) {
        addToast("Failed to load complaint", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const mapUrl =
    complaint &&
    `https://www.openstreetmap.org/export/embed.html?bbox=77.55%2C12.9%2C77.7%2C13.0&layer=mapnik&marker=12.95%2C77.63`;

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
        <div className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                {complaint.title}
              </h1>
              <p className="text-xs text-slate-500">
                Submitted on {new Date(complaint.createdAt).toLocaleString()}
              </p>
            </div>
            <StatusBadge status={complaint.status} />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="card lg:col-span-2">
              <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
                Details
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300">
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
                {complaint.resolutionNotes && (
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Resolution Notes</dt>
                    <dd className="text-right text-slate-900 dark:text-slate-100">
                      {complaint.resolutionNotes}
                    </dd>
                  </div>
                )}
              </dl>
              {complaint.image && (
                <img
                  src={complaint.image}
                  alt="Complaint"
                  className="mt-4 max-h-64 w-full rounded-lg object-cover"
                />
              )}
            </div>
            <div className="space-y-4">
              <div className="card">
                <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-50">
                  Map (demo)
                </h2>
                <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
                  Embedded OpenStreetMap preview (static for demo). Integrate geocoding to link this
                  to exact coordinates.
                </p>
                <div className="h-40 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
                  <iframe src={mapUrl} className="h-full w-full" loading="lazy" />
                </div>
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
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

