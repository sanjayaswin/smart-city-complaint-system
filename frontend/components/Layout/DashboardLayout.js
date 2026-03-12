import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import Navbar from "./Navbar";
import { useAuth } from "../auth/AuthContext";

const citizenLinks = [
  { href: "/citizen/dashboard", label: "Dashboard" },
  { href: "/citizen/submit-complaint", label: "Submit Complaint" },
  { href: "/citizen/my-complaints", label: "My Complaints" }
];

const authorityLinks = [
  { href: "/authority/dashboard", label: "Dashboard" },
  { href: "/authority/complaints", label: "Complaint Management" }
];

const adminLinks = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/escalated", label: "Escalated Complaints" }
];

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  let links = [];
  if (user?.role === "citizen") links = citizenLinks;
  if (user?.role === "authority") links = authorityLinks;
  if (user?.role === "admin") links = adminLinks;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar onToggleSidebar={() => setSidebarOpen((v) => !v)} />
      <div className="mx-auto flex max-w-7xl">
        <aside
          className={`fixed inset-y-16 left-0 z-20 w-64 border-r border-slate-200 bg-white/90 px-4 py-4 backdrop-blur transition-transform dark:border-slate-800 dark:bg-slate-900/90 lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <nav className="space-y-1 text-sm font-medium text-slate-700 dark:text-slate-200">
            {links.map((link) => {
              const active = router.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block rounded-lg px-3 py-2 transition-colors ${
                    active
                      ? "bg-primary/10 text-primary dark:bg-primary/20"
                      : "hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="mt-4 w-full px-4 pb-10 lg:mt-6 lg:px-6">
          {children}
        </main>
      </div>
    </div>
  );
}

