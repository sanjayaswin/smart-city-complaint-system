export default function StatusBadge({ status }) {
  const base = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium";

  const map = {
    Pending: `${base} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100`,
    "In Progress": `${base} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100`,
    Resolved: `${base} bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100`,
    Escalated: `${base} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100`
  };

  return <span className={map[status] || base}>{status}</span>;
}

