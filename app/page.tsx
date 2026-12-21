
const projects = [
  {
    id: "PF-2026-001",
    title: "AI-Based Healthcare Monitoring System",
    department: "Computer Science",
    status: "In Progress",
    date: "18 Dec 2026",
    color: "blue",
  },
  {
    id: "PF-2026-002",
    title: "Smart Irrigation and Water Management",
    department: "Agricultural Engineering",
    status: "Under Review",
    date: "16 Dec 2026",
    color: "amber",
  },
  {
    id: "PF-2026-003",
    title: "IoT Enabled Industrial Safety System",
    department: "Mechanical Engineering",
    status: "Completed",
    date: "12 Dec 2026",
    color: "green",
  },
  {
    id: "PF-2026-004",
    title: "Machine Learning Based Diagnostic Tool",
    department: "Computer Science",
    status: "In Progress",
    date: "10 Dec 2026",
    color: "blue",
  },
];

const stats = [
  { label: "Total Projects", value: "48", change: "+12% this month", icon: "▤" },
  { label: "In Progress", value: "18", change: "Currently active", icon: "◷" },
  { label: "Under Review", value: "12", change: "Awaiting review", icon: "⌕" },
  { label: "Completed", value: "18", change: "Successfully completed", icon: "✓" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:flex">
      <aside className="w-full bg-slate-950 px-5 py-6 text-white md:min-h-screen md:w-64 md:shrink-0">
        <div className="mb-10">
          <div className="text-2xl font-bold tracking-tight">
            PatentFlow<span className="text-blue-400"> AI</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Patent Management Platform
          </p>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Workspace
        </p>

        <nav className="space-y-2">
          {[
            ["▦", "Dashboard"],
            ["▤", "Patent Projects"],
            ["♙", "Associates"],
            ["▧", "Documents"],
            ["◈", "AI Automation"],
          ].map(([icon, label], index) => (
            <div
              key={label}
              className={`flex cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-sm ${
                index === 0
                  ? "bg-blue-600 font-semibold text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span className="text-lg">{icon}</span>
              {label}
            </div>
          ))}
        </nav>

        <div className="mt-10 border-t border-slate-800 pt-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Administration
          </p>
          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-300">
            <span className="text-lg">⚙</span>
            Settings
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-sm font-semibold">PatentFlow AI</p>
          <p className="mt-1 text-xs text-slate-400">
            Intelligent patent workflow management.
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5 md:px-9">
          <div>
            <p className="text-sm text-slate-500">Workspace / Dashboard</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">
              Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600">
              ◷ Notifications
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              A
            </div>
          </div>
        </header>

        <div className="space-y-8 px-6 py-8 md:px-9">
          <section className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Welcome back!</h2>
              <p className="mt-1 text-sm text-slate-500">
                Here's an overview of your patent management workspace.
              </p>
            </div>
            <button className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
              + Create New Project
            </button>
          </section>

          <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-600">
                    {stat.icon}
                  </span>
                </div>
                <p className="mt-4 text-3xl font-bold">{stat.value}</p>
                <p className="mt-2 text-xs text-slate-500">{stat.change}</p>
              </div>
            ))}
          </section>

          <section className="grid gap-6 xl:grid-cols-3">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white xl:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-5">
                <div>
                  <h2 className="font-semibold">Recent Projects</h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Overview of recently updated patent projects
                  </p>
                </div>
                <button className="text-sm font-semibold text-blue-600">
                  View all →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-4 font-medium">Project</th>
                      <th className="px-5 py-4 font-medium">Department</th>
                      <th className="px-5 py-4 font-medium">Status</th>
                      <th className="px-5 py-4 font-medium">Updated</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {projects.map((project) => (
                      <tr key={project.id} className="hover:bg-slate-50">
                        <td className="px-5 py-4">
                          <p className="font-medium text-slate-800">
                            {project.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {project.id}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-slate-500">
                          {project.department}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                              project.color === "green"
                                ? "bg-green-100 text-green-700"
                                : project.color === "amber"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {project.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-slate-500">
                          {project.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-semibold">Recent Activity</h2>
              <p className="mt-1 text-xs text-slate-500">
                Latest workspace updates
              </p>

              <div className="mt-6 space-y-6">
                {[
                  ["New project created", "AI Healthcare Monitoring System", "Today"],
                  ["Document updated", "Smart Irrigation System", "Yesterday"],
                  ["Project completed", "Industrial Safety System", "12 Dec"],
                ].map(([title, description, date]) => (
                  <div key={title} className="flex gap-3">
                    <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500" />
                    <div>
                      <p className="text-sm font-medium">{title}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {description}
                      </p>
                      <p className="mt-2 text-xs text-slate-400">{date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <footer className="border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
            PatentFlow AI · Intelligent Patent Management
          </footer>
        </div>
      </main>
    </div>
  );
}
