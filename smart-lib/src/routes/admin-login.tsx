import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, ArrowRight, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth, getAdminCreds } from "@/context/AuthContext";
import { toast } from "sonner";

export const Route = createFileRoute("/admin-login")({
  head: () => ({ meta: [{ title: "Admin login — SmartLib" }, { name: "description", content: "Administrator access." }] }),
  component: AdminLogin,
});

function AdminLogin() {
  const { loginAdmin } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await loginAdmin(email, password);
      toast.success("Welcome, admin");
      nav({ to: "/dashboard/admin" });
    } catch (err: any) { toast.error(err.message || "Login failed"); }
    finally { setLoading(false); }
  };

  const fill = () => { const c = getAdminCreds(); setEmail(c.email); setPassword(c.password); };

  return (
    <div className="min-h-screen grid place-items-center p-6 gradient-hero">
      <form onSubmit={onSubmit} className="w-full max-w-md glass rounded-2xl p-8 shadow-elegant">
        <div className="size-12 rounded-xl gradient-primary grid place-items-center shadow-glow mb-4"><ShieldCheck className="size-6 text-white" /></div>
        <h1 className="text-2xl font-bold">Admin Console</h1>
        <p className="text-sm text-muted-foreground mt-1">Restricted area. Use your admin credentials.</p>
        <div className="mt-6 space-y-3">
          <div>
            <label className="text-xs font-medium">Admin email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} required
              className="mt-1 w-full rounded-md bg-muted/60 border border-border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="text-xs font-medium">Password</label>
            <div className="relative mt-1">
              <input type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required
                className="w-full rounded-md bg-muted/60 border border-border px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground">
                {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full gradient-primary text-primary-foreground shadow-glow">
            {loading ? "Signing in..." : (<>Enter console <ArrowRight className="size-4 ml-1" /></>)}
          </Button>
          <button type="button" onClick={fill} className="text-xs text-muted-foreground hover:text-foreground w-full">
            Use default demo credentials
          </button>
          <p className="text-xs text-center text-muted-foreground">
            Not an admin? <Link to="/login" className="text-primary hover:underline">User login</Link>
          </p>
        </div>
      </form>
    </div>
  );
}
