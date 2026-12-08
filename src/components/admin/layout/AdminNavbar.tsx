import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  Search,
  ExternalLink,
  Settings,
  LogOut,
  Mail,
  CheckCircle2,
  ChevronRight,
  LayoutDashboard,
  Newspaper,
  BriefcaseBusiness,
  MessageSquareQuote,
  ArrowUpRight,
} from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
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
import type { ContactSubmissionRow } from "@/types/database";
import { authorInitials, cn, formatDate } from "@/lib/utils";

const ROUTE_LABELS: Record<string, { title: string; category: string }> = {
  "/admin": { title: "Overview", category: "Analytics" },
  "/admin/blogs": { title: "Blogs", category: "Content" },
  "/admin/case-studies": { title: "Case Studies", category: "Portfolio" },
  "/admin/testimonials": { title: "Testimonials", category: "Social Proof" },
  "/admin/messages": { title: "Messages", category: "Leads & Contacts" },
  "/admin/settings": { title: "Settings", category: "System" },
};

const QUICK_ROUTES = [
  { to: "/admin", label: "Overview", hint: "Analytics & recent leads", icon: LayoutDashboard },
  { to: "/admin/blogs", label: "Blog Posts", hint: "Write, edit, publish articles", icon: Newspaper },
  { to: "/admin/case-studies", label: "Case Studies", hint: "Manage portfolio projects", icon: BriefcaseBusiness },
  { to: "/admin/testimonials", label: "Testimonials", hint: "Moderate client reviews", icon: MessageSquareQuote },
  { to: "/admin/messages", label: "Inbound Messages", hint: "Contact & consultation leads", icon: Mail },
  { to: "/admin/settings", label: "Account Settings", hint: "Email & admin provisioning", icon: Settings },
];

export default function AdminNavbar() {
  const { profile, user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [newContacts, setNewContacts] = useState<ContactSubmissionRow[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const currentRouteInfo = ROUTE_LABELS[location.pathname] || {
    title: "Admin Console",
    category: "Management",
  };

  useEffect(() => {
    let mounted = true;
    const fetchContacts = async () => {
      const res = await getRecentContacts(6);
      if (mounted && res.data) {
        setNewContacts(res.data.filter((c) => c.status === "new"));
      }
    };
    fetchContacts();
    const interval = window.setInterval(fetchContacts, 30_000);
    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, []);

  // Keyboard shortcut Cmd/Ctrl + K focuses quick jump search.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      } else if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  // Close quick jump popover when clicking outside.
  useEffect(() => {
    if (!searchOpen) return;
    const onMouseDown = (e: MouseEvent) => {
      if (!searchBoxRef.current?.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [searchOpen]);

  const matchingRoutes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return QUICK_ROUTES;
    return QUICK_ROUTES.filter(
      (r) =>
        r.label.toLowerCase().includes(q) || r.hint.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleJump = (to: string) => {
    setSearchOpen(false);
    setSearchQuery("");
    navigate(to);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  const userName = profile?.full_name || "Administrator";
  const userEmail = user?.email || "admin@navyaedtech.com";

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <SidebarTrigger className="h-9 w-9 rounded-lg border border-border bg-white text-slate-600 hover:bg-slate-50 hover:text-heading" />
        <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-sm sm:flex">
          <Link
            to="/admin"
            className="font-medium text-muted-foreground transition-colors hover:text-heading"
          >
            Admin
          </Link>
          <ChevronRight className="size-3.5 text-slate-400" />
          <span className="font-semibold tracking-tight text-heading">
            {currentRouteInfo.title}
          </span>
        </nav>
      </div>

      <div ref={searchBoxRef} className="relative mx-4 hidden max-w-md flex-1 md:block">
        <div className="relative w-full">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Jump to section..."
            aria-label="Quick jump to admin section"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && matchingRoutes.length > 0) {
                e.preventDefault();
                handleJump(matchingRoutes[0].to);
              }
            }}
            className="w-full rounded-xl border border-border bg-slate-50/80 py-2 pl-10 pr-12 text-xs font-medium text-heading placeholder:text-slate-500 transition-colors focus:border-[#081E4D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#081E4D]/10"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 hidden h-5 -translate-y-1/2 select-none items-center gap-1 rounded border border-border bg-white px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-flex">
            ⌘K
          </kbd>
        </div>

        {searchOpen && (
          <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-border bg-white p-1.5 shadow-xl">
            <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Quick Navigation
            </p>
            {matchingRoutes.length === 0 ? (
              <p className="px-3 py-4 text-center text-xs text-muted-foreground">
                No matching section.
              </p>
            ) : (
              <ul className="space-y-0.5">
                {matchingRoutes.map(({ to, label, hint, icon: Icon }) => {
                  const active =
                    to === "/admin"
                      ? location.pathname === "/admin"
                      : location.pathname.startsWith(to);
                  return (
                    <li key={to}>
                      <button
                        type="button"
                        onClick={() => handleJump(to)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors",
                          active
                            ? "bg-[#081E4D]/[0.07] text-[#081E4D]"
                            : "text-heading hover:bg-slate-50"
                        )}
                      >
                        <Icon className="size-4 shrink-0 text-slate-500" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold">{label}</p>
                          <p className="truncate text-[11px] text-muted-foreground">
                            {hint}
                          </p>
                        </div>
                        <ArrowUpRight className="size-3.5 shrink-0 text-slate-400" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          title="Open public website in new tab"
          className="hidden items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-heading sm:inline-flex"
        >
          <span>Live Site</span>
          <ExternalLink className="size-3.5" />
        </a>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              aria-label="View notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-heading"
            >
              <Bell className="size-4" />
              {newContacts.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white tabular-nums ring-2 ring-white">
                  {newContacts.length}
                </span>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="bionis-dashboard w-80 rounded-2xl border border-border bg-white p-2 shadow-xl sm:w-96"
          >
            <DropdownMenuLabel className="flex items-center justify-between px-3 py-2">
              <div className="flex items-center gap-2">
                <Mail className="size-4 text-[#081E4D]" />
                <span className="text-sm font-semibold text-heading">
                  Inbound Inquiries
                </span>
              </div>
              {newContacts.length > 0 ? (
                <span className="rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-xs font-semibold text-rose-700 tabular-nums">
                  {newContacts.length} new
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs font-normal text-muted-foreground">
                  <CheckCircle2 className="size-3.5 text-emerald-600" />
                  All caught up
                </span>
              )}
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="my-1" />

            {newContacts.length === 0 ? (
              <div className="py-6 text-center text-xs text-muted-foreground">
                No unread messages. All inquiries have been handled.
              </div>
            ) : (
              <div className="max-h-72 divide-y divide-border/60 overflow-y-auto py-1">
                {newContacts.map((c) => (
                  <Link
                    key={c.id}
                    to="/admin/messages"
                    className="flex flex-col gap-1 rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="max-w-[190px] truncate text-xs font-semibold text-heading">
                        {c.name}
                      </span>
                      <span className="shrink-0 text-[11px] text-muted-foreground">
                        {formatDate(c.created_at)}
                      </span>
                    </div>
                    <p className="line-clamp-1 text-xs text-muted-foreground">
                      {c.message}
                    </p>
                  </Link>
                ))}
              </div>
            )}

            <DropdownMenuSeparator className="my-1" />
            <Link
              to="/admin/messages"
              className="flex items-center justify-center rounded-xl p-2 text-xs font-semibold text-[#081E4D] transition-colors hover:bg-slate-50"
            >
              Open Messages Dashboard &rarr;
            </Link>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              aria-label="Account menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-[#081E4D]/10 text-xs font-semibold text-[#081E4D] transition-colors hover:bg-[#081E4D]/15"
            >
              {authorInitials(userName)}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="bionis-dashboard w-56 rounded-xl border border-border bg-white p-1.5 shadow-xl"
          >
            <DropdownMenuLabel className="px-2.5 py-2 font-normal">
              <p className="text-sm font-semibold leading-tight text-heading">{userName}</p>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">{userEmail}</p>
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
      </div>
    </header>
  );
}
