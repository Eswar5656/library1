import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Eye, EyeOff, BookOpen, ArrowRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Sign up — SmartLib" }, { name: "description", content: "Create a SmartLib account." }] }),
  component: Signup,
});

function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ username: "", email: "", mobile: "", password: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const checks = useMemo(() => ({
    len: f.password.length >= 8,
    upper: /[A-Z]/.test(f.password),
    special: /[!@#$%^&*(),.?":{}|<>_\-+=/\\[\]]/.test(f.password),
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email),
    mobile: /^\d{10}$/.test(f.mobile),
    match: f.password.length > 0 && f.password === f.confirm,
  }), [f]);
  const strength = (Number(checks.len) + Number(checks.upper) + Number(checks.special)) / 3;
  const allOk = Object.values(checks).every(Boolean) && f.username.length >= 3;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allOk) { toast.error("Please fix the highlighted issues."); return; }
    setLoading(true);
    try {
      await signup({ username: f.username, email: f.email, mobile: f.mobile, password: f.password });
      toast.success("Account created!");
      nav({ to: "/dashboard" });
    } catch (err: any) { toast.error(err.message || "Signup failed"); }
    finally { setLoading(false); }
  };

  const Bar = ({ ok, label }: { ok: boolean; label: string }) => (
    <div className={`flex items-center gap-1.5 text-xs ${ok ? "text-success" : "text-muted-foreground"}`}>
      {ok ? <Check className="size-3" /> : <X className="size-3" />} {label}
    </div>
  );

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div className="flex items-center justify-center p-6 md:p-12 order-2 lg:order-1">
        <form onSubmit={onSubmit} className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-6 lg:hidden">
            <div className="size-9 rounded-xl gradient-primary grid place-items-center"><BookOpen className="size-5 text-white" /></div>
            <span className="font-semibold">SmartLib</span>
          </Link>
          <h1 className="text-3xl font-bold">Create your account</h1>
          <p className="text-muted-foreground mt-1">Join SmartLib and find books in seconds.</p>
          <div className="mt-6 space-y-3">
            <div>
              <label className="text-xs font-medium">Username</label>
              <input required value={f.username} onChange={(e) => setF({ ...f, username: e.target.value })}
                className="mt-1 w-full rounded-md bg-muted/60 border border-border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div>
              <label className="text-xs font-medium">Email</label>
              <input required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} type="email"
                className={`mt-1 w-full rounded-md bg-muted/60 border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring ${f.email && !checks.email ? "border-destructive" : "border-border"}`} />
              {f.email && !checks.email && <p className="text-xs text-destructive mt-1">Enter a valid email.</p>}
            </div>
            <div>
              <label className="text-xs font-medium">Mobile (10 digits)</label>
              <input required value={f.mobile} onChange={(e) => setF({ ...f, mobile: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                className={`mt-1 w-full rounded-md bg-muted/60 border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring ${f.mobile && !checks.mobile ? "border-destructive" : "border-border"}`} />
            </div>
            <div>
              <label className="text-xs font-medium">Password</label>
              <div className="relative mt-1">
                <input required type={show ? "text" : "password"} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })}
                  className="w-full rounded-md bg-muted/60 border border-border px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground">
                  {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {f.password && (
                <>
                  <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full transition-all" style={{ width: `${strength * 100}%`, background: strength < 0.5 ? "var(--color-destructive)" : strength < 1 ? "var(--color-warning)" : "var(--color-success)" }} />
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-1">
                    <Bar ok={checks.len} label="8+ characters" />
                    <Bar ok={checks.upper} label="1 uppercase" />
                    <Bar ok={checks.special} label="1 special char" />
                  </div>
                </>
              )}
            </div>
            <div>
              <label className="text-xs font-medium">Confirm password</label>
              <input required type={show ? "text" : "password"} value={f.confirm} onChange={(e) => setF({ ...f, confirm: e.target.value })}
                className={`mt-1 w-full rounded-md bg-muted/60 border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring ${f.confirm && !checks.match ? "border-destructive" : "border-border"}`} />
              {f.confirm && !checks.match && <p className="text-xs text-destructive mt-1">Passwords don't match.</p>}
            </div>
            <Button type="submit" disabled={loading} className="w-full gradient-primary text-primary-foreground shadow-glow mt-2">
              {loading ? "Creating..." : (<>Create account <ArrowRight className="size-4 ml-1" /></>)}
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
            </p>
          </div>
        </form>
      </div>
      <div className="hidden lg:flex relative gradient-hero p-12 flex-col justify-between overflow-hidden order-1 lg:order-2">
        <Link to="/" className="flex items-center gap-2 relative z-10 ml-auto">
          <div className="size-9 rounded-xl gradient-primary grid place-items-center shadow-glow"><BookOpen className="size-5 text-white" /></div>
          <span className="font-semibold">SmartLib</span>
        </Link>
        <div className="relative z-10">
          <h2 className="text-4xl font-bold leading-tight">Find your next read.<br />Navigate to it. <span className="text-gradient">Done.</span></h2>
          <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><Check className="size-4 text-success mt-0.5" /> Smart indoor 2D navigation</li>
            <li className="flex gap-2"><Check className="size-4 text-success mt-0.5" /> Live availability & reservations</li>
            <li className="flex gap-2"><Check className="size-4 text-success mt-0.5" /> Personal reading dashboard</li>
          </ul>
        </div>
        <div className="absolute -top-20 -left-20 size-96 rounded-full gradient-primary opacity-20 blur-3xl" />
      </div>
    </div>
  );
}
