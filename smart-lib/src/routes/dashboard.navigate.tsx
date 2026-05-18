import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { books, type Book } from "@/data/library";
import { LibraryMap } from "@/components/library/LibraryMap";
import { Search, MapPin, ArrowRight, Footprints } from "lucide-react";

export const Route = createFileRoute("/dashboard/navigate")({
  validateSearch: (s: Record<string, unknown>) => ({ book: (s.book as string) || "" }),
  component: NavigatePage,
});

function NavigatePage() {
  const { book: bookParam } = Route.useSearch();
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Book | null>(books.find((b) => b.id === bookParam) || books[0]);

  const filtered = books.filter((b) => !q || b.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-bold">Smart book navigation</h1>
        <p className="text-muted-foreground text-sm">Select a book — we'll light up the exact shelf and draw a path from the entrance.</p>
      </div>

      <div className="grid lg:grid-cols-[320px_1fr] gap-5">
        <aside className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search books..."
              className="w-full rounded-lg bg-muted/60 border border-border pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="glass rounded-2xl shadow-glass max-h-[520px] overflow-y-auto p-2">
            {filtered.map((b) => (
              <button key={b.id} onClick={() => setSelected(b)}
                className={`w-full text-left flex items-center gap-3 p-2 rounded-lg transition ${selected?.id === b.id ? "bg-primary/10 ring-1 ring-primary" : "hover:bg-muted"}`}>
                <div className={`size-10 rounded-md bg-gradient-to-br ${b.cover}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{b.title}</div>
                  <div className="text-xs text-muted-foreground truncate">F{b.floor} · {b.block}{b.row}-{b.shelf}</div>
                </div>
                <ArrowRight className="size-4 text-muted-foreground" />
              </button>
            ))}
          </div>
        </aside>

        <div className="space-y-4">
          <LibraryMap selected={selected} />

          {selected && (
            <div className="grid md:grid-cols-2 gap-4">
              <div className="glass rounded-2xl p-5 shadow-glass">
                <div className="flex items-center gap-3">
                  <div className={`size-14 rounded-lg bg-gradient-to-br ${selected.cover}`} />
                  <div>
                    <div className="text-xs text-muted-foreground">{selected.category}</div>
                    <div className="font-semibold">{selected.title}</div>
                    <div className="text-xs text-muted-foreground">{selected.author}</div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                  {[
                    { l: "Floor", v: selected.floor },
                    { l: "Block", v: selected.block },
                    { l: "Row", v: selected.row },
                    { l: "Shelf", v: selected.shelf },
                  ].map((c) => (
                    <div key={c.l} className="rounded-lg bg-muted/60 p-2">
                      <div className="text-[10px] uppercase text-muted-foreground">{c.l}</div>
                      <div className="font-bold">{c.v}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-xs text-muted-foreground flex items-center gap-1">
                  <MapPin className="size-3" /> Section: {selected.category} · ISBN {selected.isbn}
                </div>
              </div>

              <div className="glass rounded-2xl p-5 shadow-glass">
                <div className="flex items-center gap-2 mb-3"><Footprints className="size-4 text-primary" /><h3 className="font-semibold">Step-by-step directions</h3></div>
                <ol className="space-y-3 text-sm">
                  {[
                    `Enter through the main entrance on Floor ${selected.floor}.`,
                    `Walk straight ahead toward Row ${selected.row}.`,
                    `Turn ${selected.shelf < 3 ? "left" : "right"} toward Block ${selected.block}.`,
                    `Shelf ${selected.shelf} contains "${selected.title}".`,
                  ].map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <div className="size-6 rounded-full gradient-primary text-primary-foreground text-xs font-bold grid place-items-center shrink-0">{i + 1}</div>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-4 text-xs text-muted-foreground">Estimated walk time: ≈ 22 seconds</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
