import { createFileRoute } from "@tanstack/react-router";
import { MarketingNav, MarketingFooter } from "@/components/marketing/MarketingNav";
import { Library, Sparkles, Code2, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — SmartLib" },
      { name: "description", content: "SmartLib is a final-year project that reimagines library management with smart indoor navigation and modern dashboards." },
    ],
  }),
  component: About,
});

const team = [
  { name: "Aarav S.", role: "Frontend & UX", color: "from-violet-500 to-fuchsia-500" },
  { name: "Priya M.", role: "Smart Map Engine", color: "from-cyan-500 to-blue-600" },
  { name: "Karan R.", role: "Auth & Dashboards", color: "from-emerald-500 to-teal-600" },
  { name: "Sneha V.", role: "Design System", color: "from-amber-500 to-orange-600" },
];

function About() {
  return (
    <div className="min-h-screen">
      <MarketingNav />
      <section className="max-w-5xl mx-auto px-4 lg:px-8 py-20">
        <span className="text-xs uppercase tracking-widest text-primary font-semibold">About SmartLib</span>
        <h1 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight">
          We're rebuilding the library experience for a generation that lives on its phone.
        </h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-3xl">
          SmartLib started as a final-year engineering project, born from a simple frustration: it shouldn't take 15 minutes to find one book. We combined a clean React frontend, a real-time data model, and an animated 2D indoor map to make every shelf a tap away.
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {[
            { icon: Sparkles, title: "Our mission", desc: "Turn every library — campus, public, or private — into a smart, navigable, delightful space." },
            { icon: Library, title: "Built for librarians", desc: "Dashboards that answer the questions librarians actually ask, not the ones vendors invent." },
            { icon: Code2, title: "Open & modern", desc: "React 19, TanStack Start, Framer Motion, Tailwind — modern stack, no legacy baggage." },
          ].map((c) => (
            <div key={c.title} className="glass rounded-2xl p-6 shadow-glass">
              <c.icon className="size-6 text-primary" />
              <h3 className="font-semibold mt-3">{c.title}</h3>
              <p className="text-sm text-muted-foreground mt-1.5">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold flex items-center gap-2"><Users className="size-5" /> The team</h2>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {team.map((t) => (
              <div key={t.name} className="glass rounded-2xl p-5 text-center shadow-glass">
                <div className={`mx-auto size-16 rounded-full bg-gradient-to-br ${t.color} grid place-items-center text-white text-xl font-bold shadow-glow`}>{t.name[0]}</div>
                <div className="mt-3 font-medium">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}
