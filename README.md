# Hybrid One CRM

A construction-focused CRM for managing leads, appointments, projects, quotations, tasks, attendance, shifts and daily reports — with separate portals for admins, sales and team members.

Built with **Next.js 16 (App Router)** and **Supabase** (Postgres + Auth). The public landing page lives at `/`, and authenticated users work inside one of three role-based portals.

> Note: this repository has `"private": true` in `package.json` — it is a portfolio/internal project, not a published package.

---

## Portals & routes

| Route | Description |
| --- | --- |
| `/` | Public landing page (features, workflow, roles, sign-in CTA) |
| `/login` | Sign in with email & password (Supabase Auth) |
| `/auth/update-password` | Set a new password after a reset link |
| `/admin/*` | Super Admin portal |
| `/sales/*` | Sales portal |
| `/general/*` | Team member portal |

After sign-in, users are redirected by role: `super_admin → /admin/dashboard`, `general_user → /general`, everything else `→ /sales/dashboard`.

Every page's browser title follows the format **"Hybrid One Crm - PageName"** (handled by `src/components/PageTitle.js`).

## Roles

| Role | Portal | Access |
| --- | --- | --- |
| `super_admin` | `/admin` | Everything: leads, appointments, projects, tasks, quotations, users, attendance, shifts, daily reports, reports & analytics |
| `sales` | `/sales` | Dashboard, leads, appointments, projects, quotations, tasks, notes, shifts, daily reports, profile |
| `general_user` | `/general` | Assigned tasks, notes, shifts, daily reports, notifications, profile |

Role checks are enforced client-side by `src/components/AuthGuard.js` (using `app_metadata.role`, falling back to `user_metadata.role` and the `profiles` table). The schema also allows `lead_generator` and `appointment_setter` roles, though the current UI only creates the three roles above.

## Features

- **Leads** — pipeline with statuses (New, Contacted, Qualified, follow-ups, Appointment confirmed, Converted, Lost), priority, service type and source; lead notes, activity timeline and document metadata.
- **Appointments** — scheduled meetings linked to leads with `scheduled / completed / canceled` states.
- **Projects** — project records linked to leads, with status, value and document metadata (contract, BOQ, other).
- **Quotations** — line items, subtotal/tax/total, status workflow (Draft → Sent → Accepted/Rejected) and printable PDF output.
- **Tasks** — assignment, due dates, statuses, sub-tasks (`parent_task_id`), revisions, daily updates, documents and Excel export.
- **Attendance & work sessions** — clock-in/clock-out widget, shift-window validation, half days, late/early flags, and manual session editing for admins.
- **Shifts** — shift definitions (including night shifts), per-day assignments, and a database trigger that blocks assignments before a user's joining date.
- **Daily reports** — end-of-day logs with file attachments, visible to the author and super admins.
- **Notes** — personal notes per user.
- **Notifications** — per-user notifications with read/unread state, used for activity alerts (e.g. work session started/ended).
- **Reports & analytics** — aggregated activity, attendance and team performance on the admin side.
- **User management** — create users, edit profiles, change roles, reset passwords, disable/enable accounts, and download Excel reports.
- **Activity log** — `activity_logs` records user actions across the system.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.1.6 (App Router, Turbopack, React Compiler enabled) |
| UI | React 19.2.3, Tailwind CSS v4, custom theme tokens in `src/app/globals.css` |
| Fonts | Geist Sans / Geist Mono via `next/font` |
| Backend / DB | Supabase Postgres + Auth (`@supabase/supabase-js` v2) |
| Exports | `xlsx` for Excel workbooks |
| Language | JavaScript (JSX), path alias `@/* → src/*` |

## Project structure

```text
src/
  app/
    layout.js                  Root layout, fonts, global <PageTitle />
    page.js                    Public landing page
    login/                     Sign-in screen
    auth/update-password/      Password reset screen
    admin/                     Super Admin portal (layout + pages)
    sales/                     Sales portal (layout + pages)
    general/                   Team member portal (layout + pages)
    api/
      seed/                    Bootstraps org + demo users (service role)
      admin-users/             User CRUD (service role)
      admin-work-sessions/     Manual attendance editing (service role)
  components/
    AuthGuard.js               Client-side role guard
    Sidebar.js                 Portal navigation (collapsible)
    ClockWidget.js             Work-session clock in/out
    PageTitle.js               "Hybrid One Crm - Page" titles
    LoginForm.js, LogoutButton.js, MyShifts.js, SupabaseStatus.js
  lib/
    supabase.js                Browser client + shared data helpers
    supabaseServer.js          Server client (service role)
    timeFormat.js              Time formatting helpers
supabase/
  schema.sql                   Full database schema, indexes and RLS policies
public/                        Logo and static assets
```

## Getting started

### Prerequisites

- Node.js 20.9 or newer
- A Supabase project (Postgres + Auth enabled)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
SUPABASE_SERVICE_ROLE=your-service-role-key
```

| Variable | Where it is used |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser client (`src/lib/supabase.js`) and server client |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser client (anon key, subject to RLS) |
| `SUPABASE_SERVICE_ROLE` | Server-only client (`src/lib/supabaseServer.js`); bypasses RLS — never expose it to the browser |

If the variables are missing, the UI shows **"Missing Supabase environment variables."** instead of failing silently.

### 3. Create the database schema

Open the Supabase dashboard → **SQL Editor** and run the contents of [`supabase/schema.sql`](supabase/schema.sql). It creates all tables, indexes, the shift-assignment trigger and the RLS policies.

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you will see the landing page. Sign in at `/login`.

### 5. Seed demo users (optional)

With the environment configured, open `http://localhost:3000/api/seed` once. It creates the organization **Hybrid One CRM** and two demo accounts:

| Email | Password | Role |
| --- | --- | --- |
| `admin@hybridonecrm.com` | `Admin123` | `super_admin` |
| `sale@hybridonecrm.com` | `Sale123` | `sales` |

Change or delete these credentials before any real deployment.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (`eslint-config-next`) |

## API routes

These route handlers run on the server with the **service role** key.

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/seed` | Create the default organization and demo admin/sales users |
| `GET` | `/api/admin-users` | List auth users merged with their profiles |
| `POST` | `/api/admin-users` | Create a user (email, password, role, profile fields) |
| `PATCH` | `/api/admin-users` | Update profile/email/password, or disable/enable/reset a user |
| `POST` | `/api/admin-work-sessions` | Insert or replace a work session (manual attendance, half days, late/early flags) |

## Data model

Defined in `supabase/schema.sql`:

- **Core**: `organizations`, `profiles`, `websites`
- **Leads**: `leads`, `lead_notes`, `lead_activities`, `lead_documents`, `appointments`
- **Delivery**: `projects`, `project_documents`, `quotes`
- **Work**: `tasks`, `task_updates`, `task_revisions`, `task_revision_documents`, `task_documents`
- **People & time**: `work_sessions`, `shifts`, `shift_assignments`, `daily_reports`, `daily_report_documents`, `user_notes`
- **Platform**: `activity_logs`, `notifications`

Most tables store `org_id` for multi-tenant grouping, plus `created_by` / `assignee_id` references to `auth.users`.

## Deployment

The app deploys as a standard Next.js project (e.g. Vercel):

1. Import the repository and set the three environment variables in the hosting dashboard.
2. Run `supabase/schema.sql` against the production Supabase project.
3. Deploy, then sign in and create real users via the admin portal.

## Security notes

Before exposing this app publicly, review the following:

- **AuthGuard is client-side.** Protected pages render after a browser-side session/role check. Actual data protection must come from Supabase RLS.
- **RLS is disabled on most tables** in `supabase/schema.sql`; only `work_sessions`, `daily_reports` and their document tables have policies. With the anon key in the browser, anyone holding a valid session could read/write other tables through the API. Enable RLS + policies for production.
- **Service-role API routes do not verify the caller.** `/api/seed`, `/api/admin-users` and `/api/admin-work-sessions` accept requests without checking for an authenticated super admin. Anyone who can reach these endpoints on a configured deployment can create users or edit sessions. Protect them (session check or middleware) or remove the seed route in production.
- **Demo credentials are public** in `src/app/api/seed/route.js`. Rotate them immediately after setup.

## Known limitations

- The sales `Projects` and `Quotation` pages are placeholders; the full implementations live in the admin portal.
- There is no `middleware.js`; all redirects and role gating happen in the browser.
- Dates and shift windows are computed in the user's local timezone.
