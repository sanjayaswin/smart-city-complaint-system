import { useState } from "react";
import { useRouter } from "next/router";
import api from "../utils/api";
import { useAuth } from "../components/auth/AuthContext";
import { useToast } from "../components/ui/ToastContext";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    role: "citizen"
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { addToast } = useToast();
  const router = useRouter();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/register", form);
      login(res.data);
      addToast("Registered successfully!", "success");
      const role = res.data.user.role;
      if (role === "citizen") router.push("/citizen/dashboard");
      else if (role === "authority") router.push("/authority/dashboard");
      else router.push("/admin/dashboard");
    } catch (err) {
      addToast(err.response?.data?.message || "Registration failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 dark:bg-slate-950">
      <div className="w-full max-w-xl space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Create an account
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Join as a citizen, municipal authority, or admin.
          </p>
        </div>
        <div className="card space-y-4">
          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-1">
              <label className="label">Name</label>
              <input
                name="name"
                className="input"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="md:col-span-1">
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="md:col-span-1">
              <label className="label">Phone</label>
              <input
                name="phone"
                className="input"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="md:col-span-1">
              <label className="label">Address</label>
              <input
                name="address"
                className="input"
                value={form.address}
                onChange={handleChange}
              />
            </div>
            <div className="md:col-span-1">
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                className="input"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>
            <div className="md:col-span-1">
              <label className="label">Role</label>
              <select
                name="role"
                className="input"
                value={form.role}
                onChange={handleChange}
              >
                <option value="citizen">Citizen</option>
                <option value="authority">Municipal Authority</option>
                <option value="admin">Higher Authority / Admin</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="btn-primary flex w-full justify-center"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Register"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

RegisterPage.noLayout = true;

