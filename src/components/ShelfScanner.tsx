"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";

const ITEMS = [
  { name: "Juice", color: "#f4c28c", rate: 9 },
  { name: "Milk", color: "#ece9f1", rate: 7 },
  { name: "Chips", color: "#ee8db9", rate: 4 },
];
const SLOTS = 6;

/** Toy version of Shelfora: take products off the shelf and watch the refill list reorder. */
export function ShelfScanner() {
  const [shelf, setShelf] = useState(() => ITEMS.map((_, r) => Array.from({ length: SLOTS }, (_, c) => !(r === 0 && c === 3))));
  const toggle = (r: number, c: number) => setShelf((s) => s.map((row, i) => (i === r ? row.map((v, j) => (j === c ? !v : v)) : row)));
  const queue = ITEMS.map((it, r) => ({ ...it, gaps: shelf[r].filter((v) => !v).length }))
    .filter((it) => it.gaps)
    .sort((a, b) => b.gaps * b.rate - a.gaps * a.rate);

  return (
    <figure className="rounded-2xl border border-line bg-ink-2/80 p-4 backdrop-blur sm:p-5">
      <div className="mb-3 flex items-center justify-between text-xs text-mist">
        <span className="font-medium text-paper">Shelfora, mini demo</span>
        <span>simulated shelf, tap a product</span>
      </div>
      <div className="relative overflow-hidden rounded-xl bg-ink p-3">
        <div aria-hidden="true" className="scanline pointer-events-none absolute inset-x-0 top-0 h-10" />
        {shelf.map((row, r) => (
          <div key={ITEMS[r].name} className="grid grid-cols-6 gap-2 border-b-2 border-line py-2 last:border-0">
            {row.map((full, c) => (
              <button
                key={c}
                type="button"
                onClick={() => toggle(r, c)}
                aria-label={`${full ? "Take" : "Restock"} ${ITEMS[r].name}, slot ${c + 1}`}
                className={`flex h-14 items-end justify-center rounded border p-1 transition-colors ${full ? "border-violet/50" : "border-dashed border-rose bg-rose/10"}`}
              >
                <AnimatePresence>
                  {full && (
                    <m.span
                      initial={{ y: -16, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -16, opacity: 0 }}
                      className="h-10 w-full max-w-6 rounded-t-md rounded-b-sm"
                      style={{ background: ITEMS[r].color }}
                    />
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 min-h-[5.5rem] text-sm" aria-live="polite">
        <p className="mb-1.5 text-mist">Refill first</p>
        {queue.length === 0 && <p className="text-paper">Shelf is full. Nothing to do.</p>}
        <ol>
          {queue.map((q) => (
            <m.li layout key={q.name} className="flex items-center gap-2 py-0.5">
              <span className="h-2 w-2 rounded-full" style={{ background: q.color }} />
              <span className="text-paper">{q.name}</span>
              <span className="ml-auto tabular-nums text-mist">{q.gaps} empty</span>
            </m.li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
