import Link from "next/link";
import { ArrowRight, AlertTriangle, BarChart3, ShieldCheck, MapPinned } from "lucide-react";

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="card h-full space-y-2 transition-transform hover:-translate-y-1 hover:shadow-md">
      <div className="inline-flex rounded-lg bg-primary/10 p-2 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">{title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  );
}

function CategoryPill({ label }) {
  return (
    <div className="card flex items-center justify-between px-3 py-2">
      <span className="text-sm font-medium text-slate-800 dark:text-slate-100">{label}</span>
      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">
        Report
      </span>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-10 lg:px-6 lg:pt-16">
      <section className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            Smart City Platform
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-slate-50">
            Report city issues in seconds.{" "}
            <span className="text-primary">Get them resolved faster.</span>
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            A modern, responsive web portal for citizens, municipal authorities, and higher
            administrators to collaboratively track, manage, and resolve complaints across the city.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/register" className="btn-primary">
              Get Started Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/about" className="btn-outline">
              Learn more
            </Link>
          </div>
          <div className="flex flex-wrap gap-4 pt-2 text-xs text-slate-500 dark:text-slate-400">
            <div>✅ Real-time status updates</div>
            <div>✅ Escalations to higher authority</div>
            <div>✅ Analytics for better governance</div>
          </div>
        </div>
        <div className="space-y-4 rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-4 shadow-inner dark:from-primary/15 dark:via-secondary/15 dark:to-accent/15">
          <div className="grid gap-4 sm:grid-cols-2">
            <FeatureCard
              icon={AlertTriangle}
              title="Smart Complaint Tracking"
              description="Submit complaints with photos, precise locations, and track their status in real time."
            />
            <FeatureCard
              icon={ShieldCheck}
              title="Authority Workflow"
              description="Municipal officers manage, update, and resolve complaints with full history."
            />
            <FeatureCard
              icon={BarChart3}
              title="Powerful Analytics"
              description="Dashboards for higher authorities to monitor performance and identify hotspots."
            />
            <FeatureCard
              icon={MapPinned}
              title="Map Integration"
              description="Visualize complaint locations on the map for faster field response."
            />
          </div>
        </div>
      </section>

      <section className="mt-16 space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
              Complaint Categories
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Capture the most common urban issues with clear categorization.
            </p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Road Damage / Potholes",
            "Garbage Dump",
            "Drainage Issue",
            "Streetlight Damage",
            "Water Supply Issue",
            "Others"
          ].map((label) => (
            <CategoryPill key={label} label={label} />
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
            How it works
          </h2>
          <ol className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <li>
              <span className="font-semibold text-primary">1. Citizens report issues</span> with
              title, description, category, location, and photos.
            </li>
            <li>
              <span className="font-semibold text-primary">2. Municipal authorities act</span> by
              updating status, adding notes, and resolving complaints.
            </li>
            <li>
              <span className="font-semibold text-primary">3. Escalations happen automatically</span>{" "}
              if complaints are not resolved within 3 days.
            </li>
            <li>
              <span className="font-semibold text-primary">4. Higher authorities monitor</span>{" "}
              performance and city health via dashboards and charts.
            </li>
          </ol>
        </div>
        <div className="card space-y-4">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            Ready to improve your city?
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Join the platform as a citizen, municipal officer, or administrator and help build a
            cleaner, safer, and more responsive city.
          </p>
          <Link href="/register" className="btn-secondary w-full justify-center">
            Create your account
          </Link>
        </div>
      </section>
    </main>
  );
}

HomePage.publicPage = true;

