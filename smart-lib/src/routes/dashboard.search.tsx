import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Sparkles, Mic, QrCode, Star, MapPin } from "lucide-react";
import { books, categories } from "@/data/library";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/search")({
  component: SearchPage,
});

function SearchPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [avail, setAvail] = useState<"all" | "available" | "out">("all");
  const [sort, setSort] = useState<"relevance" | "rating" | "title">("relevance");

  const results = useMemo(() => {
    let r = books.filter((b) => {
      const matches = !q || b.title.toLowerCase().includes(q.toLowerCase()) || b.author.toLowerCase().includes(q.toLowerCase()) || b.isbn.includes(q);
      const c = cat === "All" || b.category === cat;
      const a = avail === "all" || (avail === "available" ? b.available > 0 : b.available === 0);
      return matches && c && a;
    });
    if (sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    if (sort === "title") r = [...r].sort((a, b) => a.title.localeCompare(b.title));
    return r;
  }, [q, cat, avail, sort]);

  const suggestions = q.length > 0 ? books.filter((b) => b.title.toLowerCase().includes(q.toLowerCase())).slice(0, 4) : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Search the catalog</h1>
        <p className="text-muted-foreground text-sm">AI-style search with smart suggestions. Try a title, author, or ISBN.</p>
      </div>

      <div className="relative glass rounded-2xl p-2 shadow-glass">
        <div className="absolute -inset-1 gradient-primary opacity-20 blur-xl rounded-2xl -z-10" />
        <div className="flex items-center gap-2">
          <Search className="size-5 text-primary ml-3" />
          <input
            autoFocus
            placeholder="Search books, authors, or ISBN..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 bg-transparent px-2 py-3 text-base focus:outline-none"
          />
          <button onClick={() => toast.message("Voice search demo: 'Atomic Habits'")} className="p-2.5 rounded-lg hover:bg-muted" aria-label="Voice"><Mic className="size-4" /></button>
          <button onClick={() => toast.message("QR scan demo: aim at a book code")} className="p-2.5 rounded-lg hover:bg-muted" aria-label="QR"><QrCode className="size-4" /></button>
        </div>
        {suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 glass rounded-2xl p-2 shadow-elegant z-20">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground px-3 pt-2 flex items-center gap-1"><Sparkles className="size-3" /> Smart suggestions</div>
            {suggestions.map((s) => (
              <button key={s.id} onClick={() => setQ(s.title)} className="w-full text-left flex items-center gap-3 p-2 rounded-lg hover:bg-muted">
                <div className={`size-8 rounded bg-gradient-to-br ${s.cover}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{s.title}</div>
                  <div className="text-xs text-muted-foreground truncate">{s.author} · {s.category}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="rounded-md bg-muted/60 border border-border px-3 py-2 text-sm">
          <option>All</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={avail} onChange={(e) => setAvail(e.target.value as any)} className="rounded-md bg-muted/60 border border-border px-3 py-2 text-sm">
          <option value="all">Any availability</option>
          <option value="available">Available</option>
          <option value="out">Out of stock</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="rounded-md bg-muted/60 border border-border px-3 py-2 text-sm">
          <option value="relevance">Relevance</option>
          <option value="rating">Top rated</option>
          <option value="title">Title A–Z</option>
        </select>
        <span className="ml-auto text-sm text-muted-foreground">{results.length} results</span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {results.map((b) => (
          <div key={b.id} className="glass rounded-2xl p-3 shadow-glass hover:shadow-glow transition group">
            <div className={`aspect-[3/4] rounded-xl bg-gradient-to-br ${b.cover} relative overflow-hidden`}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-2 right-2 text-[10px] glass px-2 py-1 rounded-full">{b.available > 0 ? "Available" : "Out"}</div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <div className="text-[10px] uppercase opacity-80">{b.category}</div>
                <div className="font-semibold text-sm leading-tight">{b.title}</div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground truncate">{b.author}</span>
              <span className="flex items-center gap-1"><Star className="size-3 fill-warning text-warning" />{b.rating}</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><MapPin className="size-3" /> Floor {b.floor} · Block {b.block} · Row {b.row} · Shelf {b.shelf}</div>
            <Link to="/dashboard/navigate" search={{ book: b.id } as any} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
              Navigate to shelf →
            </Link>
          </div>
        ))}
        {results.length === 0 && (
          <div className="col-span-full text-center text-muted-foreground py-16">No books match those filters.</div>
        )}
      </div>
    </div>
  );
}
