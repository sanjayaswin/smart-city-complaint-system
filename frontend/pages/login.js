import { useState } from "react";
import { useRouter } from "next/router";
import api from "../utils/api";
import { useAuth } from "../components/auth/AuthContext";
import { useToast } from "../components/ui/ToastContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { addToast } = useToast();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data);
      addToast("Logged in successfully!", "success");
      const role = res.data.user.role;
      if (role === "citizen") router.push("/citizen/dashboard");
      else if (role === "authority") router.push("/authority/dashboard");
      else router.push("/admin/dashboard");
    } catch (err) {
      addToast(err.response?.data?.message || "Login failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 dark:bg-slate-950">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Login
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Sign in to access your dashboard.
          </p>
        </div>
        <div className="card space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <button
              type="submit"
              className="btn-primary flex w-full justify-center"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Demo users after seeding:
            <br />
            citizen@example.com / password123
            <br />
            authority@example.com / password123
            <br />
            admin@example.com / password123
          </p>
        </div>
      </div>
    </main>
  );
}

LoginPage.noLayout = true;

