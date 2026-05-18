import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — SmartLib" }, { name: "description", content: "Sign in to SmartLib." }] }),
  component: Login,
});

function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [identifier, setId] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(identifier, password);
      toast.success("Welcome back!");
      nav({ to: "/dashboard" });
    } catch (err: any) {
      toast.error(err.message || "Login failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div className="hidden lg:flex relative gradient-hero p-12 flex-col justify-between overflow-hidden">
        <Link to="/" className="flex items-center gap-2 relative z-10">
          <div className="size-9 rounded-xl gradient-primary grid place-items-center shadow-glow"><BookOpen className="size-5 text-white" /></div>
          <span className="font-semibold">SmartLib</span>
        </Link>
        <div className="relative z-10">
          <h2 className="text-4xl font-bold leading-tight">A library that<br />guides you to the <span className="text-gradient">exact shelf.</span></h2>
          <p className="text-muted-foreground mt-4 max-w-md">Sign in to issue books, navigate floors, and track your reading history — all in one place.</p>
        </div>
        <div className="absolute -bottom-20 -right-20 size-96 rounded-full gradient-primary opacity-20 blur-3xl" />
      </div>

      <div className="flex items-center justify-center p-6 md:p-12">
        <form onSubmit={onSubmit} className="w-full max-w-md">
          <h1 className="text-3xl font-bold">Welcome back</h1>
          <p className="text-muted-foreground mt-1">Sign in to your SmartLib account.</p>
          <div className="mt-8 space-y-4">
            <div>
              <label className="text-xs font-medium">Email or mobile</label>
              <input required value={identifier} onChange={(e) => setId(e.target.value)} placeholder="you@email.com"
                className="mt-1 w-full rounded-md bg-muted/60 border border-border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div>
              <label className="text-xs font-medium">Password</label>
              <div className="relative mt-1">
                <input required type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md bg-muted/60 border border-border px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground">
                  {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
              <button type="button" onClick={() => toast.message("A reset link would be sent to your email.")} className="text-primary hover:underline">Forgot password?</button>
            </div>
            <Button type="submit" disabled={loading} className="w-full gradient-primary text-primary-foreground shadow-glow">
              {loading ? "Signing in..." : (<>Sign in <ArrowRight className="size-4 ml-1" /></>)}
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              Don't have an account? <Link to="/signup" className="text-primary hover:underline">Create one</Link>
            </p>
            <p className="text-xs text-center text-muted-foreground">
              Administrator? <Link to="/admin-login" className="text-primary hover:underline">Admin login</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
