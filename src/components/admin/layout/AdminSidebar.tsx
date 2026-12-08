import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Newspaper,
  BriefcaseBusiness,
  MessageSquareQuote,
  Mail,
  Settings,
  ExternalLink,
  LogOut,
  ChevronsUpDown,
  ShieldCheck,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/AuthContext";
import { getRecentContacts } from "@/services/admin";
import { authorInitials, cn } from "@/lib/utils";

const NAV_ITEMS = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/blogs", label: "Blogs", icon: Newspaper, end: false },
  { to: "/admin/case-studies", label: "Case Studies", icon: BriefcaseBusiness, end: false },
  { to: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote, end: false },
  { to: "/admin/messages", label: "Messages", icon: Mail, end: false, hasBadge: true },
  { to: "/admin/settings", label: "Settings", icon: Settings, end: false },
];

export default function AdminSidebar() {
  const { profile, user, signOut } = useAuth();
  const { isMobile, setOpenMobile } = useSidebar();
  const location = useLocation();
  const navigate = useNavigate();
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    let mounted = true;
    const fetchBadge = async () => {
      const res = await getRecentContacts(10);
      if (mounted && res.data) {
        setNewCount(res.data.filter((c) => c.status === "new").length);
      }
    };
    fetchBadge();
    const interval = window.setInterval(fetchBadge, 30_000);
    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, []);

  const handleSignOut = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  const userName = profile?.full_name || "Administrator";
  const userEmail = user?.email || "admin@navyaedtech.com";

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="h-16 justify-center border-b border-sidebar-border px-4">
        <Link
          to="/admin"
          className="flex items-center gap-3 overflow-hidden group-data-[collapsible=icon]:justify-center"
          onClick={() => isMobile && setOpenMobile(false)}
        >
          <img
            src="/logo-navy.webp"
            alt="Navya EdTech"
            className="h-8 w-8 shrink-0 rounded-lg object-contain"
          />
          <div className="flex min-w-0 flex-col group-data-[collapsible=icon]:hidden">
            <span className="truncate text-sm font-semibold tracking-tight text-heading leading-tight">
              Navya EdTech
            </span>
            <span className="truncate text-[11px] font-medium text-muted-foreground">
              Admin Console
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4">
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Workspace
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {NAV_ITEMS.map(({ to, label, icon: Icon, end, hasBadge }) => {
                const isActive = end
                  ? location.pathname === to
                  : location.pathname.startsWith(to);

                return (
                  <SidebarMenuItem key={to}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={label}
                      className={cn(
                        "h-10 gap-3 rounded-xl px-3 text-sm font-medium text-slate-600 transition-colors duration-150",
                        "hover:bg-slate-100 hover:text-heading",
                        isActive &&
                          "!bg-[#081E4D]/[0.07] font-semibold !text-[#081E4D] hover:!bg-[#081E4D]/[0.1]",
                        "[&_svg]:!size-4",
                        "group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:[&>span]:hidden"
                      )}
                    >
                      <NavLink
                        to={to}
                        end={end}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => isMobile && setOpenMobile(false)}
                      >
                        <Icon
                          className={cn(
                            "shrink-0",
                            isActive ? "text-[#081E4D]" : "text-slate-500"
                          )}
                        />
                        <span>{label}</span>
                        {hasBadge && newCount > 0 && (
                          <SidebarMenuBadge className="static ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1.5 text-[11px] font-semibold text-white tabular-nums group-data-[collapsible=icon]:hidden">
                            {newCount}
                          </SidebarMenuBadge>
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-5 p-0">
          <SidebarGroupLabel className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            External
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  tooltip="View Website"
                  className={cn(
                    "h-10 gap-3 rounded-xl px-3 text-sm font-medium text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-heading",
                    "[&_svg]:!size-4",
                    "group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:[&>span]:hidden"
                  )}
                >
                  <a href="/" target="_blank" rel="noreferrer">
                    <ExternalLink className="shrink-0 text-slate-500" />
                    <span>View Website</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  className={cn(
                    "h-12 rounded-xl px-2.5 text-left transition-colors hover:bg-slate-100",
                    "group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:!p-0"
                  )}
                >
                  <div className="relative shrink-0">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#081E4D]/10 text-xs font-semibold text-[#081E4D]">
                      {authorInitials(userName)}
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col text-left group-data-[collapsible=icon]:hidden">
                    <span className="truncate text-sm font-semibold leading-tight text-heading">
                      {userName}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {userEmail}
                    </span>
                  </div>
                  <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                align="start"
                className="bionis-dashboard w-60 rounded-xl border border-border bg-white p-1.5 shadow-xl"
              >
                <DropdownMenuLabel className="px-2.5 py-2 font-normal">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="size-4 text-emerald-600" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-heading">
                      Verified Admin
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {userEmail}
                  </p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="my-1" />
                <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                  <Link to="/admin/settings" className="flex items-center gap-2 px-2.5 py-2 text-sm">
                    <Settings className="size-4 text-muted-foreground" />
                    <span>Account Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-rose-600 focus:bg-rose-50 focus:text-rose-700"
                >
                  <LogOut className="size-4" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
