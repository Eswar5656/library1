import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/context/AuthContext";
import { books, recentActivities, monthlyStats, categoryStats } from "@/data/library";
import { ShieldCheck, Users, BookOpen, AlertTriangle, IndianRupee } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from "recharts";

export const Route = createFileRoute("/dashboard/admin")({
  component: AdminConsole,
});

function AdminConsole() {
  const { user } = useAuth();
  const nav = useNavigate();
  useEffect(() => {
    if (user && user.role !== "admin") nav({ to: "/dashboard" });
  }, [user, nav]);
  if (!user || user.role !== "admin") return null;

  const stats = [
    { label: "Total books", value: books.reduce((s, b) => s + b.quantity, 0), icon: BookOpen, color: "from-violet-500 to-fuchsia-500" },
    { label: "Active users", value: 1240, icon: Users, color: "from-cyan-500 to-blue-600" },
    { label: "Overdue", value: 37, icon: AlertTriangle, color: "from-amber-500 to-orange-600" },
    { label: "Fines (₹)", value: "4,920", icon: IndianRupee, color: "from-emerald-500 to-teal-600" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-xl gradient-primary grid place-items-center shadow-glow"><ShieldCheck className="size-5 text-white" /></div>
        <div>
          <h1 className="text-3xl font-bold">Admin Console</h1>
          <p className="text-muted-foreground text-sm">System-wide controls and analytics.</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="glass rounded-2xl p-5 shadow-glass relative overflow-hidden">
            <div className={`absolute -right-6 -top-6 size-24 rounded-full bg-gradient-to-br ${s.color} opacity-20 blur-2xl`} />
            <div className={`size-10 rounded-xl bg-gradient-to-br ${s.color} grid place-items-center shadow-glow`}><s.icon className="size-5 text-white" /></div>
            <div className="text-2xl font-bold mt-4">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass rounded-2xl p-5 shadow-glass">
          <h3 className="font-semibold mb-3">Circulation</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={monthlyStats}>
                <defs>
                  <linearGradient id="ad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="issued" stroke="var(--color-primary)" fill="url(#ad1)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass rounded-2xl p-5 shadow-glass">
          <h3 className="font-semibold mb-3">Categories</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={categoryStats} dataKey="value" nameKey="name" innerRadius={40} outerRadius={80} paddingAngle={3}>
                  {categoryStats.map((c, i) => <Cell key={i} fill={c.fill} />)}
                </Pie>
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass rounded-2xl p-5 shadow-glass">
        <h3 className="font-semibold mb-3">Recent activity</h3>
        <ul className="divide-y divide-border">
          {recentActivities.map((a) => (
            <li key={a.id} className="py-3 flex items-center gap-3 text-sm">
              <div className="size-8 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-white text-xs font-bold">{a.user[0]}</div>
              <div className="flex-1"><span className="font-medium">{a.user}</span> <span className="text-muted-foreground">{a.action.toLowerCase()}</span> <span className="font-medium">{a.book}</span></div>
              <span className="text-xs text-muted-foreground">{a.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
