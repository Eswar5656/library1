import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Search, Map, BookCopy, BarChart3, ShieldCheck, Sparkles, QrCode, Bot,
  ArrowRight, Star, Library, Users, Clock,
} from "lucide-react";
import { MarketingNav, MarketingFooter } from "@/components/marketing/MarketingNav";
import { Button } from "@/components/ui/button";
import { books } from "@/data/library";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SmartLib — Smart Library Management with Indoor Book Navigation" },
      { name: "description", content: "Find any book in seconds with a 2D indoor map, manage issues and returns, and run your library with beautiful dashboards." },
    ],
  }),
  component: Home,
});

const features = [
  { icon: Map, title: "Indoor Book Navigation", desc: "Animated 2D map shows the exact floor, block, row, and shelf — with a guided path from the entrance." },
  { icon: BarChart3, title: "Live Dashboards", desc: "Real-time stats on issues, returns, overdue items, and fines with rich charts." },
  { icon: BookCopy, title: "Issue & Return Workflow", desc: "One-tap checkout, automatic due-date tracking, and instant fine calculation." },
  { icon: ShieldCheck, title: "Role-Based Access", desc: "Separate admin and student experiences with protected routes and session persistence." },
  { icon: QrCode, title: "QR / Barcode Ready", desc: "Designed for scanner workflows so circulation moves at the speed of a beep." },
  { icon: Bot, title: "Smart Suggestions", desc: "AI-style search with recently viewed books and personal recommendations." },
];

const stats = [
  { label: "Books indexed", value: "48,210" },
  { label: "Active readers", value: "12,450" },
  { label: "Avg. find time", value: "9s" },
  { label: "Uptime", value: "99.99%" },
];

const testimonials = [
  { quote: "We cut book-finding time from minutes to seconds. Students love the indoor map.", name: "Dr. Priya Menon", role: "Head Librarian, NIT-K" },
  { quote: "The dashboard finally tells us what's circulating and what's gathering dust.", name: "Arjun Mehta", role: "Library Tech Lead" },
  { quote: "Setup was painless and the design feels like a consumer product, not enterprise software.", name: "Lisa Cheng", role: "University Librarian" },
];

function Home() {
  return (
    <div className="min-h-screen">
      <MarketingNav />

      {/* Hero */}
      <section className="relative gradient-hero">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium">
              <Sparkles className="size-3 text-primary" /> The smart library OS
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight">
              Find any book in seconds with a <span className="text-gradient">smart indoor map.</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-xl">
              SmartLib turns your library into an interactive, navigable experience — for students and librarians alike. Real-time dashboards, animated shelf-level navigation, and a workflow that just feels good.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/signup">
                <Button size="lg" className="gradient-primary text-primary-foreground shadow-glow">
                  Start free <ArrowRight className="size-4 ml-1" />
                </Button>
              </Link>
              <Link to="/dashboard/navigate">
                <Button size="lg" variant="outline">See the map</Button>
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-xl p-3 text-center shadow-glass">
                  <div className="text-xl font-semibold text-gradient">{s.value}</div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
            <div className="absolute -inset-6 gradient-primary opacity-30 blur-3xl rounded-full" />
            <div className="relative glass rounded-3xl p-6 shadow-elegant">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs font-mono text-muted-foreground">FLOOR 1 · LIVE</div>
                <div className="flex items-center gap-2 text-xs"><span className="size-2 rounded-full bg-success animate-pulse" />4 paths active</div>
              </div>
              <svg viewBox="0 0 360 240" className="w-full rounded-xl bg-muted/40">
                <defs>
                  <linearGradient id="hg" x1="0" x2="1"><stop offset="0%" stopColor="var(--color-primary)" /><stop offset="100%" stopColor="var(--color-accent)" /></linearGradient>
                </defs>
                {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => (
                  <rect key={`${r}-${c}`} x={40 + c * 56} y={30 + r * 46} width={42} height={32} rx={4}
                    fill={(r === 2 && c === 3) ? "var(--color-destructive)" : "var(--color-success)"}
                    fillOpacity={(r === 2 && c === 3) ? 0.85 : 0.18}
                    stroke={(r === 2 && c === 3) ? "var(--color-destructive)" : "var(--color-success)"} />
                )))}
                <rect x={16} y={200} width={50} height={20} rx={5} fill="var(--color-primary)" fillOpacity={0.2} stroke="var(--color-primary)" />
                <text x={41} y={214} textAnchor="middle" fontSize="9" fontWeight="700" className="fill-primary">START</text>
                <path d="M40,210 L40,170 L210,170 L210,80 L240,80" fill="none" stroke="url(#hg)" strokeWidth="3" strokeDasharray="6 6" className="animate-dash" />
                <circle cx={240} cy={80} r={6} fill="var(--color-destructive)" className="animate-pulse-glow" />
              </svg>
              <div className="grid grid-cols-3 gap-3 mt-4">
                {[
                  { icon: Library, label: "Block B" },
                  { icon: Users, label: "Row 3" },
                  { icon: Clock, label: "≈ 22s walk" },
                ].map((c) => (
                  <div key={c.label} className="rounded-lg bg-muted/60 p-3 text-center">
                    <c.icon className="size-4 mx-auto text-primary" />
                    <div className="text-xs mt-1">{c.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-24">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">Features</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">A library platform that actually feels modern.</h2>
          <p className="mt-3 text-muted-foreground">Everything you need to run a smart library — and nothing you don't.</p>
        </div>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="group glass rounded-2xl p-6 shadow-glass hover:shadow-glow transition">
              <div className="size-11 rounded-xl gradient-primary grid place-items-center shadow-glow mb-4 group-hover:scale-110 transition">
                <f.icon className="size-5 text-white" />
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1.5">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular books */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Trending</span>
            <h2 className="mt-2 text-3xl font-bold">Popular this week</h2>
          </div>
          <Link to="/dashboard/search" className="text-sm text-primary hover:underline">Browse catalog →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {books.slice(0, 6).map((b) => (
            <div key={b.id} className="group">
              <div className={`aspect-[3/4] rounded-xl bg-gradient-to-br ${b.cover} shadow-elegant flex items-end p-3 text-white relative overflow-hidden group-hover:scale-[1.03] transition`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="relative">
                  <div className="text-[10px] uppercase tracking-wider opacity-80">{b.category}</div>
                  <div className="text-sm font-semibold leading-tight">{b.title}</div>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-muted-foreground truncate">{b.author}</span>
                <span className="flex items-center gap-1"><Star className="size-3 fill-warning text-warning" />{b.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-center">Loved by libraries</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="glass rounded-2xl p-6 shadow-glass">
              <div className="flex gap-1 mb-3">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-warning text-warning" />)}</div>
              <p className="text-sm">"{t.quote}"</p>
              <div className="mt-4 text-sm">
                <div className="font-medium">{t.name}</div>
                <div className="text-muted-foreground text-xs">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-24">
        <div className="relative rounded-3xl overflow-hidden p-10 md:p-16 gradient-primary text-primary-foreground shadow-glow">
          <div className="absolute inset-0 gradient-mesh opacity-30" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to make your library smart?</h2>
            <p className="mt-3 text-primary-foreground/90">Sign up in seconds — bring your catalog, your readers, and your shelves into one beautiful place.</p>
            <div className="mt-6 flex gap-3">
              <Link to="/signup"><Button size="lg" variant="secondary">Create account</Button></Link>
              <Link to="/contact"><Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/10">Talk to us</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
