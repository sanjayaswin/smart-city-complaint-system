import { useState, useEffect } from "react";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import { useAuth } from "../../components/auth/AuthContext";
import { useToast } from "../../components/ui/ToastContext";
import api from "../../utils/api";

const categories = [
  "Road Damage / Potholes",
  "Garbage Dump",
  "Drainage Issue",
  "Streetlight Damage",
  "Water Supply Issue",
  "Others"
];

export default function SubmitComplaintPage() {
  const { requireRole } = useAuth();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: categories[0],
    location: ""
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Run role check only in browser
  useEffect(() => {
    requireRole("citizen");
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    setImageFile(file || null);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const fd = new FormData();

      Object.entries(form).forEach(([k, v]) => {
        fd.append(k, v);
      });

      if (imageFile) {
        fd.append("image", imageFile);
      }

      await api.post("/complaints", fd, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      addToast("Complaint submitted successfully!", "success");

      setForm({
        title: "",
        description: "",
        category: categories[0],
        location: ""
      });

      setImageFile(null);
      setImagePreview(null);

    } catch (err) {
      addToast(
        err.response?.data?.message || "Failed to submit complaint",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Submit a Complaint
        </h1>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="label">Title</label>
              <input
                name="title"
                className="input"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="label">Description</label>
              <textarea
                name="description"
                rows={4}
                className="input"
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">

              <div>
                <label className="label">Category</label>
                <select
                  name="category"
                  className="input"
                  value={form.category}
                  onChange={handleChange}
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Location</label>
                <input
                  name="location"
                  className="input"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g., Main Street near City Mall"
                  required
                />
              </div>

            </div>

            <div>
              <label className="label">Upload Photo (optional)</label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />

              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="mt-2 h-32 w-full rounded-lg object-cover"
                />
              )}
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Complaint"}
            </button>

          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}