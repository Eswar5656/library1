import { useMemo } from "react";
import type { Book } from "@/data/library";

type Props = {
  selected: Book | null;
  floor?: number;
};

type Shelf = { id: string; block: string; row: number; shelf: number; x: number; y: number; w: number; h: number; busy: boolean };

function buildShelves(floor: number): Shelf[] {
  const blocks = floor === 1 ? ["A", "B"] : ["C", "D"];
  const shelves: Shelf[] = [];
  blocks.forEach((block, bi) => {
    for (let r = 1; r <= 4; r++) {
      for (let s = 1; s <= 4; s++) {
        const x = 80 + bi * 320 + (s - 1) * 70;
        const y = 80 + (r - 1) * 90;
        shelves.push({
          id: `${block}-${r}-${s}`,
          block,
          row: r,
          shelf: s,
          x,
          y,
          w: 56,
          h: 60,
          busy: ((bi + r + s) % 5) === 0,
        });
      }
    }
  });
  return shelves;
}

export function LibraryMap({ selected }: Props) {
  const floor = selected?.floor ?? 1;
  const shelves = useMemo(() => buildShelves(floor), [floor]);

  const entrance = { x: 40, y: 460 };
  const target = selected
    ? shelves.find((s) => s.block === selected.block && s.row === selected.row && s.shelf === selected.shelf)
    : null;

  const pathD = target
    ? `M${entrance.x},${entrance.y} L${entrance.x},${target.y + target.h + 30} L${target.x - 20},${target.y + target.h + 30} L${target.x - 20},${target.y + target.h / 2} L${target.x},${target.y + target.h / 2}`
    : "";

  return (
    <div className="relative rounded-2xl glass shadow-glass overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-40 pointer-events-none" />
      <div className="relative px-5 pt-4 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="size-2 rounded-full bg-success inline-block" /> Available
          <span className="size-2 rounded-full bg-destructive inline-block ml-3" /> Selected
          <span className="size-2 rounded-full bg-warning inline-block ml-3" /> Busy
        </div>
        <div className="text-xs font-mono text-muted-foreground">FLOOR {floor} · TOP VIEW</div>
      </div>
      <svg viewBox="0 0 760 520" className="w-full h-[520px]">
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
          <linearGradient id="floorbg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <rect x="20" y="20" width="720" height="480" rx="16" fill="url(#floorbg)" stroke="currentColor" strokeOpacity="0.15" />
        <rect x="20" y="20" width="720" height="480" rx="16" fill="url(#grid)" />

        {/* Block labels */}
        {(floor === 1 ? ["A", "B"] : ["C", "D"]).map((b, i) => (
          <text key={b} x={80 + i * 320 + 120} y={50} textAnchor="middle" className="fill-muted-foreground" fontSize="14" fontWeight="600">
            BLOCK {b}
          </text>
        ))}

        {/* Shelves */}
        {shelves.map((s) => {
          const isSelected = target?.id === s.id;
          const fill = isSelected
            ? "var(--color-destructive)"
            : s.busy
              ? "var(--color-warning)"
              : "var(--color-success)";
          return (
            <g key={s.id}>
              <rect
                x={s.x}
                y={s.y}
                width={s.w}
                height={s.h}
                rx="6"
                fill={fill}
                fillOpacity={isSelected ? 0.85 : 0.25}
                stroke={fill}
                strokeWidth={isSelected ? 2 : 1}
                className={isSelected ? "animate-pulse-glow" : ""}
              />
              <text x={s.x + s.w / 2} y={s.y + s.h / 2 + 4} textAnchor="middle" fontSize="10" className="fill-foreground" fontWeight="600">
                {s.block}{s.row}-{s.shelf}
              </text>
            </g>
          );
        })}

        {/* Entrance */}
        <g>
          <rect x={entrance.x - 18} y={entrance.y - 10} width="60" height="22" rx="6" fill="var(--color-primary)" fillOpacity="0.15" stroke="var(--color-primary)" />
          <text x={entrance.x + 12} y={entrance.y + 5} fontSize="10" fontWeight="700" className="fill-primary">ENTRANCE</text>
        </g>

        {/* Navigation path */}
        {target && (
          <>
            <path d={pathD} fill="none" stroke="var(--color-primary)" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 8" className="animate-dash" />
            <circle cx={entrance.x} cy={entrance.y} r="6" fill="var(--color-primary)" />
            <circle cx={target.x + 4} cy={target.y + target.h / 2} r="7" fill="var(--color-destructive)" className="animate-pulse-glow" />
          </>
        )}
      </svg>
    </div>
  );
}