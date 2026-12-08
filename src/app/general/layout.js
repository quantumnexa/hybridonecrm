import AuthGuard from "@/components/AuthGuard";
import Sidebar from "@/components/Sidebar";

export const metadata = {
  title: "Team Portal",
};

export default function GeneralLayout({ children }) {
  return (
    <AuthGuard allowedRoles={["general_user"]}>
      <div className="h-screen overflow-hidden bg-background flex">
        <Sidebar
          title="General"
          items={[
            { href: "/general", label: "Tasks", icon: "tasks" },
            { href: "/general/notifications", label: "Notifications", icon: "notifications" },
            { href: "/general/notes", label: "My Notes", icon: "profile" },
            { href: "/general/shifts", label: "My Shifts", icon: "appointments" },
            { href: "/general/profile", label: "Profile", icon: "profile" },
            { href: "/general/daily-reports", label: "Daily Reports", icon: "tasks" },
          ]}
        />
        <main className="flex-1 h-full overflow-y-auto px-6 py-6">{children}</main>
      </div>
    </AuthGuard>
  );
}
