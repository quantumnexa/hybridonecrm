"use client";

import { usePathname } from "next/navigation";

const APP_NAME = "Hybrid One Crm";

const PAGE_TITLES = {
  "/": "Sign In",
  "/login": "Sign In",
  "/auth/update-password": "Update Password",
  "/admin": "Admin",
  "/admin/dashboard": "Dashboard",
  "/admin/leads": "Leads",
  "/admin/appointments": "Appointments",
  "/admin/projects": "Projects",
  "/admin/tasks": "Tasks",
  "/admin/notifications": "Notifications",
  "/admin/quotation": "Quotation",
  "/admin/users": "User Management",
  "/admin/attendance": "Attendance",
  "/admin/shifts": "Shifts",
  "/admin/reports": "Reports & Analytics",
  "/admin/daily-reports": "Daily Reports",
  "/sales": "Sales",
  "/sales/dashboard": "Dashboard",
  "/sales/tasks": "Tasks",
  "/sales/notifications": "Notifications",
  "/sales/daily-reports": "Daily Reports",
  "/sales/notes": "My Notes",
  "/sales/shifts": "My Shifts",
  "/sales/leads": "Leads",
  "/sales/appointments": "Appointments",
  "/sales/projects": "Projects",
  "/sales/quotation": "Quotation",
  "/sales/profile": "Profile",
  "/general": "Tasks",
  "/general/notifications": "Notifications",
  "/general/notes": "My Notes",
  "/general/shifts": "My Shifts",
  "/general/profile": "Profile",
  "/general/daily-reports": "Daily Reports",
};

const DETAIL_TITLES = [
  [/^\/admin\/leads\/[^/]+$/, "Lead Details"],
  [/^\/admin\/projects\/[^/]+$/, "Project Details"],
  [/^\/admin\/tasks\/[^/]+$/, "Task Details"],
  [/^\/admin\/users\/[^/]+$/, "User Details"],
  [/^\/sales\/leads\/[^/]+$/, "Lead Details"],
  [/^\/sales\/tasks\/[^/]+$/, "Task Details"],
  [/^\/general\/tasks\/[^/]+$/, "Task Details"],
];

function getPageTitle(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";

  if (PAGE_TITLES[path]) return PAGE_TITLES[path];

  for (const [pattern, title] of DETAIL_TITLES) {
    if (pattern.test(path)) return title;
  }

  const lastSegment = path.split("/").filter(Boolean).pop();
  if (!lastSegment) return null;

  return lastSegment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function PageTitle() {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);

  return <title>{pageTitle ? `${APP_NAME} - ${pageTitle}` : APP_NAME}</title>;
}
