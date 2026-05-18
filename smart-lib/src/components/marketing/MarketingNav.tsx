import { Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 glass border-b border-glass-border">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-9 rounded-xl gradient-primary grid place-items-center shadow-glow">
            <BookOpen className="size-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="font-semibold">SmartLib</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Library OS</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1 ml-4 text-sm">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "text-foreground" }} inactiveProps={{ className: "text-muted-foreground" }} className="px-3 py-2 rounded-md hover:text-foreground">Home</Link>
          <Link to="/about" activeProps={{ className: "text-foreground" }} inactiveProps={{ className: "text-muted-foreground" }} className="px-3 py-2 rounded-md hover:text-foreground">About</Link>
          <Link to="/contact" activeProps={{ className: "text-foreground" }} inactiveProps={{ className: "text-muted-foreground" }} className="px-3 py-2 rounded-md hover:text-foreground">Contact</Link>
          <Link to="/admin-login" activeProps={{ className: "text-foreground" }} inactiveProps={{ className: "text-muted-foreground" }} className="px-3 py-2 rounded-md hover:text-foreground">Admin</Link>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link to="/login"><Button variant="ghost">Sign in</Button></Link>
          <Link to="/signup"><Button className="gradient-primary shadow-glow text-primary-foreground">Get started</Button></Link>
        </div>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="size-8 rounded-lg gradient-primary grid place-items-center">
              <BookOpen className="size-4 text-white" />
            </div>
            <span className="font-semibold">SmartLib</span>
          </div>
          <p className="text-muted-foreground">A smart library OS with indoor book navigation.</p>
        </div>
        <div>
          <div className="font-medium mb-3">Product</div>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground">Features</Link></li>
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-3">Account</div>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/login" className="hover:text-foreground">Sign in</Link></li>
            <li><Link to="/signup" className="hover:text-foreground">Create account</Link></li>
            <li><Link to="/admin-login" className="hover:text-foreground">Admin login</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-3">Stay in touch</div>
          <p className="text-muted-foreground mb-3">Get product updates and library tips.</p>
          <form className="flex gap-2">
            <input className="flex-1 rounded-md bg-muted px-3 py-2 text-sm border border-border" placeholder="you@email.com" />
            <Button type="button" className="gradient-primary text-primary-foreground">Join</Button>
          </form>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">© 2026 SmartLib · Final-year project demo</div>
    </footer>
  );
}