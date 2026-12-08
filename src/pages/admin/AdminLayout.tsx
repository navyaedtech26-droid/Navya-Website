import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import AdminSidebar from "@/components/admin/layout/AdminSidebar";
import AdminNavbar from "@/components/admin/layout/AdminNavbar";
import AdminFooter from "@/components/admin/layout/AdminFooter";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/geist-mono/500.css";
import "@/components/watermelon/bionis-dashboard/dashboard.css";

export default function AdminLayout() {
  return (
    <TooltipProvider>
      <SidebarProvider
        defaultOpen
        className="bionis-dashboard h-svh overflow-hidden bg-background text-foreground"
        style={
          {
            "--sidebar-width": "16.5rem",
            "--sidebar-width-icon": "4.25rem",
          } as React.CSSProperties
        }
      >
        <AdminSidebar />
        <main className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[#F6F8FB]">
          <AdminNavbar />
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <div className="mx-auto w-full max-w-7xl">
              <Outlet />
            </div>
            <div className="mx-auto w-full max-w-7xl">
              <AdminFooter />
            </div>
          </div>
        </main>
      </SidebarProvider>
    </TooltipProvider>
  );
}
