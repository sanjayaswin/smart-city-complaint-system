export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16 pt-10 lg:px-6 lg:pt-16">
      <section className="space-y-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          About the Smart City Complaint System
        </h1>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The Smart City Complaint Monitoring and Resolution System is designed to bridge the gap
          between citizens and city administration. It provides a single, transparent platform where
          problems can be reported, tracked, and resolved efficiently.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card space-y-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              For Citizens
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Submit complaints with detailed descriptions, categories, and photos. Track your issue
              from submission to resolution, with timeline updates and notifications when the status
              changes.
            </p>
          </div>
          <div className="card space-y-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              For Authorities
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Manage city complaints in a centralized dashboard. Filter by category, area, and
              status; update progress; add resolution notes; and ensure timely closures.
            </p>
          </div>
        </div>
        <div className="card space-y-2">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            Higher-Level Governance
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Higher authorities gain visibility into escalated complaints, departmental performance,
            and city-wide trends through analytics dashboards, helping them make data-driven
            decisions and policy interventions.
          </p>
        </div>
      </section>
    </main>
  );
}

AboutPage.publicPage = true;

