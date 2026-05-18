import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  BookOpen, ArrowRight, BookCopy, Clock, IndianRupee, TrendingUp, Sparkles,
} from "lucide-react";
import { books, recentActivities, monthlyStats } from "@/data/library";
import { useAuth } from "@/context/AuthContext";
import {
  AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid,
} from "recharts";

export const Route = createFileRoute("/dashboard/")({
  component: Overview,
});

const stats = [
  { label: "Books in catalog", value: "48,210", delta: "+1.2%", icon: BookOpen, color: "from-violet-500 to-fuchsia-500" },
  { label: "Active issues", value: "1,284", delta: "+8.4%", icon: BookCopy, color: "from-cyan-500 to-blue-600" },
  { label: "Overdue", value: "37", delta: "-3.1%", icon: Clock, color: "from-amber-500 to-orange-600" },
  { label: "Fines this month", value: "₹4,920", delta: "+12%", icon: IndianRupee, color: "from-emerald-500 to-teal-600" },
];

function Counter({ value }: { value: string }) {
  return <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>{value}</motion.span>;
}

function Overview() {
  const { user } = useAuth();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-widest text-primary font-semibold">Welcome back</div>
          <h1 className="text-3xl font-bold mt-1">Hi {user?.username} 👋</h1>
          <p className="text-muted-foreground text-sm">Here's what's happening across your library today.</p>
        </div>
        <Link to="/dashboard/navigate" className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm shadow-glass hover:shadow-glow transition">
          <Sparkles className="size-4 text-primary" /> Open smart map <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass rounded-2xl p-5 shadow-glass relative overflow-hidden">
            <div className={`absolute -right-6 -top-6 size-24 rounded-full bg-gradient-to-br ${s.color} opacity-20 blur-2xl`} />
            <div className="flex items-center justify-between">
              <div className={`size-10 rounded-xl bg-gradient-to-br ${s.color} grid place-items-center shadow-glow`}><s.icon className="size-5 text-white" /></div>
              <span className="text-xs flex items-center gap-1 text-success"><TrendingUp className="size-3" /> {s.delta}</span>
            </div>
            <div className="text-2xl font-bold mt-4"><Counter value={s.value} /></div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass rounded-2xl p-5 shadow-glass">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Circulation trend</h3>
            <span className="text-xs text-muted-foreground">Last 6 months</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyStats}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="issued" stroke="var(--color-primary)" fill="url(#g1)" strokeWidth={2} />
                <Area type="monotone" dataKey="returned" stroke="var(--color-accent)" fill="url(#g2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5 shadow-glass">
          <h3 className="font-semibold mb-3">Recent activity</h3>
          <ul className="space-y-3">
            {recentActivities.map((a) => (
              <li key={a.id} className="flex items-start gap-3 text-sm">
                <div className="size-8 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-white text-xs font-bold">{a.user[0]}</div>
                <div className="flex-1 min-w-0">
                  <div className="truncate"><span className="font-medium">{a.user}</span> <span className="text-muted-foreground">{a.action.toLowerCase()}</span> <span className="font-medium">{a.book}</span></div>
                  <div className="text-xs text-muted-foreground">{a.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="glass rounded-2xl p-5 shadow-glass">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Recently added books</h3>
          <Link to="/dashboard/search" className="text-sm text-primary hover:underline">View all →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {books.slice(0, 6).map((b) => (
            <Link key={b.id} to="/dashboard/navigate" search={{ book: b.id } as any} className="group">
              <div className={`aspect-[3/4] rounded-xl bg-gradient-to-br ${b.cover} shadow-elegant flex items-end p-3 text-white relative overflow-hidden group-hover:scale-[1.03] transition`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="relative">
                  <div className="text-[10px] uppercase opacity-80">{b.category}</div>
                  <div className="text-sm font-semibold leading-tight">{b.title}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
