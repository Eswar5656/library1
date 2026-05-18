import { createFileRoute } from "@tanstack/react-router";
import { notifications } from "@/data/library";
import { Bell, AlertCircle, CheckCircle2, Info } from "lucide-react";

export const Route = createFileRoute("/dashboard/notifications")({
  component: Notifications,
});

const iconMap = { warning: AlertCircle, success: CheckCircle2, info: Info };

function Notifications() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2"><Bell className="size-7 text-primary" /> Notifications</h1>
        <p className="text-muted-foreground text-sm">Reminders, reservations, and library updates.</p>
      </div>
      <div className="space-y-3">
        {notifications.map((n) => {
          const Icon = iconMap[n.type];
          const color = n.type === "warning" ? "text-warning bg-warning/10" : n.type === "success" ? "text-success bg-success/10" : "text-primary bg-primary/10";
          return (
            <div key={n.id} className="glass rounded-2xl p-4 shadow-glass flex items-start gap-3">
              <div className={`size-10 rounded-xl grid place-items-center ${color}`}><Icon className="size-5" /></div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium">{n.title}</div>
                  <span className="text-xs text-muted-foreground">{n.time}</span>
                </div>
                <div className="text-sm text-muted-foreground mt-0.5">{n.body}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
