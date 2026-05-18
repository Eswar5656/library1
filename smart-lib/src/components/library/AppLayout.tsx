import { Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Search, Map, BookCopy, BarChart3, Bell, User as UserIcon,
  Settings, LogOut, BookOpen, Menu, Moon, Sun, ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/search", label: "Search Books", icon: Search },
  { to: "/dashboard/navigate", label: "Book Navigation", icon: Map },
  { to: "/dashboard/issue", label: "Issue / Return", icon: BookCopy },
  { to: "/dashboard/reports", label: "Reports", icon: BarChart3 },
  { to: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { to: "/dashboard/profile", label: "Profile", icon: UserIcon },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function AppLayout() {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login" });
  }, [loading, user, navigate]);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background gradient-mesh">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 bg-sidebar text-sidebar-foreground border-r border-sidebar-border transform transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-16 flex items-center gap-2 px-5 border-b border-sidebar-border">
          <div className="size-9 rounded-xl gradient-primary grid place-items-center shadow-glow">
            <BookOpen className="size-5 text-white" />
          </div>
          <div>
            <div className="font-semibold leading-tight">SmartLib</div>
            <div className="text-[10px] uppercase tracking-widest text-sidebar-foreground/60">Library OS</div>
          </div>
        </div>
        <nav className="px-3 py-4 space-y-1">
          {nav.map((item) => {
            const active = item.exact ? loc.pathname === item.to : loc.pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${active ? "bg-sidebar-accent text-sidebar-primary shadow-glow" : "hover:bg-sidebar-accent/60 text-sidebar-foreground/80"}`}
              >
                <Icon className="size-4" />
                <span>{item.label}</span>
                {active && <span className="ml-auto size-1.5 rounded-full bg-sidebar-primary animate-pulse" />}
              </Link>
            );
          })}
          {user.role === "admin" && (
            <Link
              to="/dashboard/admin"
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${loc.pathname.startsWith("/dashboard/admin") ? "bg-sidebar-accent text-sidebar-primary shadow-glow" : "hover:bg-sidebar-accent/60 text-sidebar-foreground/80"}`}
            >
              <ShieldCheck className="size-4" />
              <span>Admin Console</span>
            </Link>
          )}
        </nav>
        <div className="absolute bottom-4 left-3 right-3">
          <div className="rounded-xl bg-sidebar-accent/60 p-3 flex items-center gap-3">
            <div className={`size-9 rounded-full bg-gradient-to-br ${user.avatarColor} grid place-items-center text-white text-sm font-bold`}>
              {user.username[0]?.toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-sm truncate">{user.username}</div>
              <div className="text-[10px] uppercase tracking-wider text-sidebar-foreground/60">{user.role}</div>
            </div>
            <button onClick={() => { logout(); navigate({ to: "/" }); }} className="ml-auto p-2 rounded-md hover:bg-sidebar-accent" aria-label="Logout">
              <LogOut className="size-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 h-16 glass border-b border-glass-border flex items-center gap-3 px-4 lg:px-8">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen((v) => !v)}>
            <Menu className="size-5" />
          </Button>
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              placeholder="Search books, authors, ISBN..."
              className="w-full rounded-full bg-muted/60 border border-border pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              onKeyDown={(e) => {
                if (e.key === "Enter") navigate({ to: "/dashboard/search" });
              }}
            />
          </div>
          <Button variant="ghost" size="icon" onClick={() => setDark((d) => !d)} aria-label="Toggle theme">
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          <Link to="/dashboard/notifications" className="relative p-2 rounded-md hover:bg-muted">
            <Bell className="size-5" />
            <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive animate-pulse" />
          </Link>
        </header>
        <main className="p-4 lg:p-8">
          <Outlet />
        </main>
      </div>

      {open && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setOpen(false)} />}
    </div>
  );
}