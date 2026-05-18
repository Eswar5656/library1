import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { issueRecords, books } from "@/data/library";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { BookCopy, RotateCcw, Plus } from "lucide-react";

export const Route = createFileRoute("/dashboard/issue")({
  component: IssuePage,
});

function IssuePage() {
  const [tab, setTab] = useState<"issue" | "return" | "history">("issue");
  const [bookId, setBookId] = useState("");
  const [userName, setUserName] = useState("");

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold">Issue & Return</h1>
        <p className="text-muted-foreground text-sm">Manage checkouts, returns, and fines.</p>
      </div>

      <div className="inline-flex glass rounded-full p-1 shadow-glass text-sm">
        {(["issue", "return", "history"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-full capitalize transition ${tab === t ? "gradient-primary text-primary-foreground shadow-glow" : "text-muted-foreground hover:text-foreground"}`}>
            {t}
          </button>
        ))}
      </div>

      {tab !== "history" && (
        <div className="glass rounded-2xl p-6 shadow-glass max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            {tab === "issue" ? <Plus className="size-4 text-primary" /> : <RotateCcw className="size-4 text-primary" />}
            <h3 className="font-semibold capitalize">{tab} a book</h3>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success(tab === "issue" ? `Issued to ${userName || "user"} ✓` : `Return processed for ${bookId} ✓`);
              setBookId(""); setUserName("");
            }}
            className="space-y-3"
          >
            <div>
              <label className="text-xs">User</label>
              <input value={userName} onChange={(e) => setUserName(e.target.value)} required placeholder="Student name or ID"
                className="mt-1 w-full rounded-md bg-muted/60 border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div>
              <label className="text-xs">Book</label>
              <select value={bookId} onChange={(e) => setBookId(e.target.value)} required
                className="mt-1 w-full rounded-md bg-muted/60 border border-border px-3 py-2 text-sm">
                <option value="">Select a book</option>
                {books.map((b) => <option key={b.id} value={b.id}>{b.title} — {b.author}</option>)}
              </select>
            </div>
            <Button type="submit" className="gradient-primary text-primary-foreground shadow-glow">
              <BookCopy className="size-4 mr-1" /> {tab === "issue" ? "Issue book" : "Return book"}
            </Button>
          </form>
        </div>
      )}

      <div className="glass rounded-2xl shadow-glass overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h3 className="font-semibold">Recent records</h3>
          <span className="text-xs text-muted-foreground">{issueRecords.length} entries</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs uppercase text-muted-foreground bg-muted/40">
              <tr>
                <th className="text-left p-3">ID</th>
                <th className="text-left p-3">User</th>
                <th className="text-left p-3">Book</th>
                <th className="text-left p-3">Issued</th>
                <th className="text-left p-3">Due</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Fine</th>
              </tr>
            </thead>
            <tbody>
              {issueRecords.map((r) => {
                const due = new Date(r.due);
                const today = new Date("2026-05-17");
                const overdue = r.status === "Overdue" ? Math.ceil((+today - +due) / 86400000) : 0;
                const fine = overdue > 0 ? overdue * 10 : 0;
                return (
                  <tr key={r.id} className="border-t border-border hover:bg-muted/30">
                    <td className="p-3 font-mono text-xs">{r.id}</td>
                    <td className="p-3">{r.user}</td>
                    <td className="p-3">{r.book}</td>
                    <td className="p-3 text-muted-foreground">{r.issued}</td>
                    <td className="p-3 text-muted-foreground">{r.due}</td>
                    <td className="p-3">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${r.status === "Active" ? "bg-primary/15 text-primary" : r.status === "Overdue" ? "bg-destructive/15 text-destructive" : "bg-success/15 text-success"}`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="p-3">{fine > 0 ? `₹${fine}` : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
