import { createFileRoute } from "@tanstack/react-router";
import { monthlyStats, categoryStats, books } from "@/data/library";
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from "recharts";

export const Route = createFileRoute("/dashboard/reports")({
  component: Reports,
});

function Reports() {
  const topBooks = [...books].sort((a, b) => b.rating - a.rating).slice(0, 6);
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold">Reports & Analytics</h1>
        <p className="text-muted-foreground text-sm">Circulation, categories, and the books your readers love.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-5 shadow-glass">
          <h3 className="font-semibold mb-3">Issued vs Returned</h3>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={monthlyStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Bar dataKey="issued" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="returned" fill="var(--color-accent)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5 shadow-glass">
          <h3 className="font-semibold mb-3">By category</h3>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={categoryStats} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={3}>
                  {categoryStats.map((c, i) => <Cell key={i} fill={c.fill} />)}
                </Pie>
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass rounded-2xl p-5 shadow-glass">
        <h3 className="font-semibold mb-4">Top rated</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {topBooks.map((b, i) => (
            <div key={b.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
              <div className="text-2xl font-bold w-8 text-muted-foreground">#{i + 1}</div>
              <div className={`size-12 rounded-md bg-gradient-to-br ${b.cover}`} />
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{b.title}</div>
                <div className="text-xs text-muted-foreground truncate">{b.author}</div>
              </div>
              <div className="text-sm font-semibold text-primary">{b.rating}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
