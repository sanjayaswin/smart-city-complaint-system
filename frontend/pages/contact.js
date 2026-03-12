export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16 pt-10 lg:px-6 lg:pt-16">
      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Contact & Support
          </h1>
          <p className="text-sm text-slate-700 dark:text-slate-300">
            Have questions, feedback, or ideas to improve this platform? Reach out to the Smart City
            governance team and we will get back to you.
          </p>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li>
              <span className="font-semibold">Email:</span> support@smartcity.gov
            </li>
            <li>
              <span className="font-semibold">Phone:</span> +91-0000-000-000
            </li>
            <li>
              <span className="font-semibold">Office:</span> Smart City Mission Control Center
            </li>
          </ul>
        </div>
        <div className="card space-y-3">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            Send us a quick message
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            This is a demo contact form (no actual email is sent). Use it to test validation and UI.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! This is a demo contact form.");
            }}
            className="space-y-3"
          >
            <div>
              <label className="label">Name</label>
              <input className="input" required />
            </div>
            <div>
              <label className="label">Email</label>
              <input type="email" className="input" required />
            </div>
            <div>
              <label className="label">Message</label>
              <textarea rows={3} className="input" required />
            </div>
            <button type="submit" className="btn-primary w-full justify-center">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

ContactPage.publicPage = true;

