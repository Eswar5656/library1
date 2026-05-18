import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth, getAdminCreds, setAdminCreds } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Moon, Bell, Lock, Palette } from "lucide-react";

export const Route = createFileRoute("/dashboard/settings")({
  component: Settings,
});

function Settings() {
  const { user } = useAuth();
  const [dark, setDark] = useState(false);
  const [notif, setNotif] = useState(true);
  const creds = getAdminCreds();
  const [adminEmail, setAdminEmail] = useState(creds.email);
  const [adminPass, setAdminPass] = useState(creds.password);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground text-sm">Personalize your SmartLib experience.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card icon={Palette} title="Appearance">
          <Row label="Dark mode" desc="Use dark UI throughout the app.">
            <Toggle on={dark} onChange={(v) => { setDark(v); document.documentElement.classList.toggle("dark", v); }} />
          </Row>
        </Card>
        <Card icon={Bell} title="Notifications">
          <Row label="Due-date reminders" desc="Get an alert 1 day before due.">
            <Toggle on={notif} onChange={setNotif} />
          </Row>
        </Card>
        <Card icon={Moon} title="Privacy">
          <Row label="Public reading list" desc="Allow others to see what you read.">
            <Toggle on={false} onChange={() => toast.message("Coming soon")} />
          </Row>
        </Card>

        {user?.role === "admin" && (
          <Card icon={Lock} title="Admin credentials">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAdminCreds(adminEmail, adminPass);
                toast.success("Admin credentials updated");
              }}
              className="space-y-3"
            >
              <div>
                <label className="text-xs">Email</label>
                <input value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)}
                  className="mt-1 w-full rounded-md bg-muted/60 border border-border px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="text-xs">Password</label>
                <input value={adminPass} onChange={(e) => setAdminPass(e.target.value)}
                  className="mt-1 w-full rounded-md bg-muted/60 border border-border px-3 py-2 text-sm" />
              </div>
              <Button className="gradient-primary text-primary-foreground">Save credentials</Button>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
}

function Card({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-5 shadow-glass">
      <div className="flex items-center gap-2 mb-4"><Icon className="size-4 text-primary" /><h3 className="font-semibold">{title}</h3></div>
      {children}
    </div>
  );
}

function Row({ label, desc, children }: { label: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div>
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      {children}
    </div>
  );
}

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!on)} className={`w-11 h-6 rounded-full transition relative ${on ? "gradient-primary" : "bg-muted"}`}>
      <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : ""}`} />
    </button>
  );
}
