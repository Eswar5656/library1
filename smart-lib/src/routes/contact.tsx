import { createFileRoute } from "@tanstack/react-router";
import { MarketingNav, MarketingFooter } from "@/components/marketing/MarketingNav";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — SmartLib" },
      { name: "description", content: "Get in touch with the SmartLib team — questions, demos, or collaboration." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="min-h-screen">
      <MarketingNav />
      <section className="max-w-6xl mx-auto px-4 lg:px-8 py-20 grid lg:grid-cols-2 gap-10">
        <div>
          <span className="text-xs uppercase tracking-widest text-primary font-semibold">Contact</span>
          <h1 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight">Let's talk libraries.</h1>
          <p className="mt-4 text-muted-foreground max-w-md">Have questions, want a walkthrough, or thinking about deploying SmartLib at your institution? We'd love to hear from you.</p>
          <div className="mt-8 space-y-4 text-sm">
            <div className="flex items-center gap-3"><Mail className="size-4 text-primary" /> hello@smartlib.app</div>
            <div className="flex items-center gap-3"><Phone className="size-4 text-primary" /> +91 98765 43210</div>
            <div className="flex items-center gap-3"><MapPin className="size-4 text-primary" /> Bengaluru, India</div>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setLoading(true);
            setTimeout(() => { setLoading(false); toast.success("Message sent — we'll reply within a day."); (e.target as HTMLFormElement).reset(); }, 700);
          }}
          className="glass rounded-2xl p-6 md:p-8 shadow-glass space-y-4"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground">Name</label>
              <input required className="mt-1 w-full rounded-md bg-muted/60 border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Email</label>
              <input required type="email" className="mt-1 w-full rounded-md bg-muted/60 border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Subject</label>
            <input className="mt-1 w-full rounded-md bg-muted/60 border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">Message</label>
            <textarea required rows={5} className="mt-1 w-full rounded-md bg-muted/60 border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <Button type="submit" disabled={loading} className="gradient-primary text-primary-foreground shadow-glow w-full">
            {loading ? "Sending..." : (<>Send message <Send className="size-4 ml-2" /></>)}
          </Button>
        </form>
      </section>
      <MarketingFooter />
    </div>
  );
}
