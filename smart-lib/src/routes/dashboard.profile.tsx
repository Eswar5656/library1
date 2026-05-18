import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/context/AuthContext";
import { books } from "@/data/library";
import { Mail, Phone, BookOpen, Award, Calendar } from "lucide-react";

export const Route = createFileRoute("/dashboard/profile")({
  component: Profile,
});

function Profile() {
  const { user } = useAuth();
  if (!user) return null;
  const history = books.slice(0, 4);
  return (
    <div className="space-y-5">
      <div className="glass rounded-2xl p-6 shadow-glass relative overflow-hidden">
        <div className="absolute -right-10 -top-10 size-60 gradient-primary opacity-20 blur-3xl rounded-full" />
        <div className="flex flex-col md:flex-row md:items-center gap-5 relative">
          <div className={`size-20 rounded-2xl bg-gradient-to-br ${user.avatarColor} grid place-items-center text-white text-3xl font-bold shadow-glow`}>
            {user.username[0]?.toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{user.username}</h1>
            <div className="text-sm text-muted-foreground mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="flex items-center gap-1"><Mail className="size-3.5" /> {user.email}</span>
              {user.mobile && <span className="flex items-center gap-1"><Phone className="size-3.5" /> {user.mobile}</span>}
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 text-primary px-2 py-0.5 text-xs font-medium uppercase">{user.role}</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 md:w-80">
            {[{ l: "Borrowed", v: 24, icon: BookOpen }, { l: "Streak", v: "12d", icon: Calendar }, { l: "Points", v: 1840, icon: Award }].map((s) => (
              <div key={s.l} className="rounded-xl bg-muted/60 p-3 text-center">
                <s.icon className="size-4 mx-auto text-primary" />
                <div className="text-lg font-bold mt-1">{s.v}</div>
                <div className="text-[10px] uppercase text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass rounded-2xl p-5 shadow-glass">
        <h3 className="font-semibold mb-3">Borrowing history</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {history.map((b) => (
            <div key={b.id} className="flex gap-3 items-center">
              <div className={`size-14 rounded-md bg-gradient-to-br ${b.cover} shrink-0`} />
              <div className="min-w-0">
                <div className="font-medium text-sm truncate">{b.title}</div>
                <div className="text-xs text-muted-foreground truncate">{b.author}</div>
                <div className="text-xs text-success mt-0.5">Returned</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
