"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, GitMerge } from "lucide-react";
import github from "@/data/github.json";
import { contributions } from "@/data/contributions";
import { Section } from "./Section";

const merged = new Map(github.pullRequests.mergedByRepo.map((r) => [r.repo, r.count]));

function Card({ href, title, sub, brief, badge }: { href: string; title: string; sub: string; brief: [string, string]; badge: React.ReactNode }) {
  return (
    <m.li layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
      <a href={href} target="_blank" rel="noopener" onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
      }} className="spot wash-border group flex h-full flex-col rounded-xl border border-line bg-ink-2/60 p-5 transition-transform duration-300 hover:-translate-y-1">
        <span className="flex items-start justify-between gap-3">
          <span className="text-lg font-semibold leading-tight tracking-tight">{title}</span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-mist group-hover:text-paper" aria-hidden="true" />
        </span>
        <span className="mt-1 break-all font-mono text-xs text-dim">{sub}</span>
        <span className="mt-3 text-sm leading-relaxed text-mist">
          <span className="block text-paper/85">{brief[0]}</span>
          <span className="block">{brief[1]}</span>
        </span>
        <span className="mt-auto flex items-center gap-1.5 pt-4 text-xs text-mist">{badge}</span>
      </a>
    </m.li>
  );
}

export function Contributed() {
  const [all, setAll] = useState(false);
  const list = contributions.filter((c) => merged.has(c.repo)).sort((a, b) => merged.get(b.repo)! - merged.get(a.repo)!);
  return (
    <Section id="contributions" title="Projects I've contributed to" dek="Other people's codebases where my pull requests were merged.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.slice(0, all ? list.length : 6).map((c) => {
            const n = merged.get(c.repo)!;
            return (
              <Card
                key={c.repo}
                title={c.name}
                sub={c.repo}
                brief={c.brief}
                href={`https://github.com/${c.repo}/pulls?q=is%3Apr+author%3A${github.user}`}
                badge={<><GitMerge className="h-3.5 w-3.5 text-violet" aria-hidden="true" />{n} merged PR{n > 1 ? "s" : ""}</>}
              />
            );
          })}
        </AnimatePresence>
      </ul>
      <button type="button" onClick={() => setAll(!all)} aria-expanded={all} className="mt-8 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:bg-ink-2">
        {all ? "Show fewer" : `Show all ${list.length} projects`}
      </button>
    </Section>
  );
}
