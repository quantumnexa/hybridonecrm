import Link from "next/link";
import Image from "next/image";

const features = [
  {
    title: "Lead management",
    description: "Capture enquiries, track follow-ups and move every lead through one clear pipeline.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
      </svg>
    ),
  },
  {
    title: "Projects",
    description: "Keep site progress, timelines and project details organised in a single workspace.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  {
    title: "Tasks",
    description: "Assign work, set priorities and keep the whole team aligned on what happens next.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: "Quotations",
    description: "Build priced quotations from leads and projects, then export them as professional PDFs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
    ),
  },
  {
    title: "Attendance & shifts",
    description: "Track work sessions, shift assignments and daily attendance without spreadsheets.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: "Daily reports & analytics",
    description: "See team activity, daily reports and performance trends from one dashboard.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
  },
];

const workflow = [
  { step: "01", title: "Capture lead", text: "New enquiries land in the pipeline with contact details and source." },
  { step: "02", title: "Book appointment", text: "Schedule a site visit or call and keep the follow-up on record." },
  { step: "03", title: "Send quotation", text: "Prepare a priced quotation for the lead or project in minutes." },
  { step: "04", title: "Run the project", text: "Move the deal into a project with owners, timelines and tasks." },
  { step: "05", title: "Report & review", text: "Daily reports, attendance and analytics keep everyone accountable." },
];

const roles = [
  {
    name: "Super Admin",
    tag: "Full control",
    points: ["All leads, projects and tasks", "User management and roles", "Attendance, shifts and analytics"],
    accent: "from-[#1e9df7] to-[#254b79]",
  },
  {
    name: "Sales",
    tag: "Revenue team",
    points: ["Leads, appointments and follow-ups", "Quotations and projects", "Daily reports and personal shifts"],
    accent: "from-[#7c5cff] to-[#1e9df7]",
  },
  {
    name: "Team Member",
    tag: "On the ground",
    points: ["Assigned tasks and updates", "Shift timings and notes", "Daily reports and profile"],
    accent: "from-[#254b79] to-[#1e9df7]",
  },
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1e9df7]">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-relaxed text-slate-600">{text}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2.5 hover:text-inherit">
            <Image src="/hybrid%20logo.webp" alt="Hybrid One CRM logo" width={40} height={40} className="h-9 w-9 object-contain" />
            <span className="text-base font-semibold text-slate-900">Hybrid One CRM</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-[#1e9df7]">Features</a>
            <a href="#workflow" className="transition hover:text-[#1e9df7]">Workflow</a>
            <a href="#roles" className="transition hover:text-[#1e9df7]">Roles</a>
          </nav>
          <Link
            href="/login"
            className="rounded-lg bg-[#1e9df7] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#254b79] hover:text-white"
          >
            Sign in
          </Link>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_70%_10%,rgba(30,157,247,0.14),transparent_60%),radial-gradient(50%_50%_at_10%_20%,rgba(124,92,255,0.08),transparent_60%)]"
            aria-hidden
          />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1e9df7]/30 bg-[#e8f4fe] px-3 py-1 text-xs font-semibold text-[#14547f]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1e9df7]" />
                Construction management CRM
              </span>
              <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem]">
                One workspace for <span className="text-[#1e9df7]">leads, projects</span> and on-site teams.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
                Hybrid One CRM connects your pipeline, projects, tasks, quotations, attendance and daily
                reports — so every role sees the same up-to-date picture instead of chasing updates.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/login"
                  className="rounded-lg bg-[#1e9df7] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#1e9df7]/25 transition hover:bg-[#254b79] hover:text-white"
                >
                  Sign in to your workspace
                </Link>
                <a
                  href="#features"
                  className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#1e9df7] hover:text-[#1e9df7]"
                >
                  Explore features
                </a>
              </div>
              <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-slate-200 pt-6">
                <div>
                  <dt className="text-xs text-slate-500">Modules</dt>
                  <dd className="mt-1 text-2xl font-bold text-slate-900">12+</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Portals</dt>
                  <dd className="mt-1 text-2xl font-bold text-slate-900">3</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Source of truth</dt>
                  <dd className="mt-1 text-2xl font-bold text-slate-900">1</dd>
                </div>
              </dl>
            </div>

            <div className="relative" aria-hidden>
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-[#1e9df7]/15 via-[#7c5cff]/10 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-300/50">
                <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                  <div className="ml-3 flex-1 rounded-md border border-slate-200 bg-white px-3 py-1 text-[10px] text-slate-400">
                    Hybrid One CRM · Admin Dashboard
                  </div>
                </div>
                <div className="flex">
                  <aside className="hidden w-14 flex-col items-center gap-4 bg-[#0f2740] py-4 sm:flex">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1e9df7] text-[10px] font-bold text-white">H</div>
                    {Array.from({ length: 7 }).map((_, i) => (
                      <div key={i} className={`h-6 w-6 rounded-md ${i === 0 ? "bg-white/20" : "bg-white/5"}`} />
                    ))}
                  </aside>
                  <div className="flex-1 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-slate-800">Dashboard</div>
                        <div className="text-[10px] text-slate-400">Tuesday, 8 December</div>
                      </div>
                      <div className="rounded-full bg-[#e8f4fe] px-2.5 py-1 text-[10px] font-medium text-[#14547f]">Super Admin</div>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                      {[
                        { label: "Active leads", value: "128", trend: "+12" },
                        { label: "Projects", value: "24", trend: "+3" },
                        { label: "Open tasks", value: "56", trend: "9 due" },
                      ].map((kpi) => (
                        <div key={kpi.label} className="rounded-lg border border-slate-200 bg-white p-2.5">
                          <div className="text-[9px] text-slate-400">{kpi.label}</div>
                          <div className="mt-1 text-base font-bold text-slate-900">{kpi.value}</div>
                          <div className="text-[9px] font-medium text-emerald-600">{kpi.trend}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 rounded-lg border border-slate-200 p-3">
                      <div className="flex items-center justify-between">
                        <div className="text-[10px] font-semibold text-slate-700">Pipeline</div>
                        <div className="text-[9px] text-slate-400">This week</div>
                      </div>
                      <div className="mt-3 flex h-20 items-end gap-2">
                        {[45, 68, 52, 84, 62, 95, 74].map((h, i) => (
                          <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-[#1e9df7]/25 to-[#1e9df7]" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                    <div className="mt-3 space-y-2">
                      {[
                        { name: "Villa extension — quotation", tag: "Quotation" },
                        { name: "Site visit follow-up", tag: "Lead" },
                      ].map((row) => (
                        <div key={row.name} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2">
                          <div className="flex items-center gap-2">
                            <div className="h-5 w-5 rounded-full bg-[#e8f4fe]" />
                            <div className="text-[10px] font-medium text-slate-700">{row.name}</div>
                          </div>
                          <div className="rounded-full bg-slate-100 px-2 py-0.5 text-[8px] font-medium text-slate-500">{row.tag}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="border-y border-slate-200 bg-[#f7fbff] py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading
              eyebrow="Everything in one place"
              title="The modules your team already needs"
              text="Every part of the day-to-day — from the first enquiry to the final report — lives in the same system with role-based access."
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#1e9df7]/40 hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f4fe] text-[#1e9df7]">
                    {feature.icon}
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="workflow" className="py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading
              eyebrow="How it flows"
              title="From first enquiry to finished project"
              text="The CRM follows the same journey your business does, so nothing falls between the cracks."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-5">
              {workflow.map((item, index) => (
                <div key={item.step} className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#1e9df7]">{item.step}</span>
                    {index < workflow.length - 1 && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="hidden h-4 w-4 text-slate-300 md:block">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    )}
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="roles" className="border-y border-slate-200 bg-[#f7fbff] py-20">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading
              eyebrow="Built for every role"
              title="Everyone sees exactly what they need"
              text="Separate portals keep the team focused — admins get the full picture, sales works the pipeline, and team members get their tasks."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {roles.map((role) => (
                <div key={role.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className={`bg-gradient-to-r ${role.accent} px-6 py-5 text-white`}>
                    <p className="text-xs font-medium uppercase tracking-wider text-white/80">{role.tag}</p>
                    <h3 className="mt-1 text-xl font-bold text-white">{role.name}</h3>
                  </div>
                  <ul className="space-y-3 p-6 text-sm text-slate-600">
                    {role.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 h-4 w-4 shrink-0 text-[#1e9df7]">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="relative overflow-hidden rounded-3xl bg-[#0f2740] px-8 py-14 text-center sm:px-14">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(30,157,247,0.35),transparent_65%)]" aria-hidden />
              <div className="relative">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to get back to work?</h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                  Sign in to your workspace to pick up the pipeline, projects and tasks right where you left off.
                </p>
                <Link
                  href="/login"
                  className="mt-8 inline-flex rounded-lg bg-[#1e9df7] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#1e9df7]/30 transition hover:bg-white hover:text-[#0f2740]"
                >
                  Sign in to Hybrid One CRM
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <Image src="/hybrid%20logo.webp" alt="Hybrid One CRM logo" width={36} height={36} className="h-8 w-8 object-contain" />
            <div>
              <p className="text-sm font-semibold text-slate-900">Hybrid One CRM</p>
              <p className="text-xs text-slate-500">Construction management, in one place.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-600">
            <a href="#features" className="transition hover:text-[#1e9df7]">Features</a>
            <a href="#workflow" className="transition hover:text-[#1e9df7]">Workflow</a>
            <a href="#roles" className="transition hover:text-[#1e9df7]">Roles</a>
            <Link href="/login" className="font-semibold text-[#1e9df7] transition hover:text-[#254b79]">
              Sign in
            </Link>
          </div>
        </div>
        <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Hybrid One CRM. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
