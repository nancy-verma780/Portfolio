"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react";
import github from "@/data/github.json";
import { contributions } from "@/data/contributions";
import { repos } from "@/data/repos";
import { Section } from "./Section";

const merged = new Map(github.pullRequests.mergedByRepo.map((r) => [r.repo, r.count]));

function Tabs({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={o === value}
          onClick={() => onChange(o)}
          className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${o === value ? "border-paper bg-paper text-ink" : "border-line text-mist hover:text-paper"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Card({ href, title, sub, brief, badge }: { href: string; title: string; sub: string; brief: [string, string]; badge: React.ReactNode }) {
  return (
    <m.li layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
      <a href={href} target="_blank" rel="noopener" className="wash-border group flex h-full flex-col rounded-xl border border-line bg-ink-2/60 p-5 transition-transform duration-300 hover:-translate-y-1">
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
  const [tab, setTab] = useState("Merged");
  const list = contributions.filter((c) => (tab === "All" ? true : tab === "Merged" ? merged.has(c.repo) : !merged.has(c.repo)));
  return (
    <Section id="contributions" title="Projects I've contributed to" dek="Each project, its repository, and what I did there.">
      <Tabs options={["Merged", "In review", "All"]} value={tab} onChange={setTab} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((c) => {
            const n = merged.get(c.repo);
            return (
              <Card
                key={c.repo}
                title={c.name}
                sub={c.repo}
                brief={c.brief}
                href={`https://github.com/${c.repo}/pulls?q=is%3Apr+author%3A${github.user}`}
                badge={n ? <><GitMerge className="h-3.5 w-3.5 text-violet" aria-hidden="true" />{n} merged PR{n > 1 ? "s" : ""}</> : <><GitPullRequest className="h-3.5 w-3.5 text-apricot" aria-hidden="true" />Open pull request</>}
              />
            );
          })}
        </AnimatePresence>
      </ul>
    </Section>
  );
}

export function Repositories() {
  const [tab, setTab] = useState("Flagship");
  const list = repos.filter((r) => tab === "All" || r.kind === tab);
  return (
    <Section id="repositories" title="All my repositories" dek="Most important first. Forks are left out.">
      <Tabs options={["Flagship", "Apps", "Practice", "All"]} value={tab} onChange={setTab} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((r) => (
            <Card key={r.repo} title={r.name} sub={`${github.user}/${r.repo}`} brief={r.brief} href={`https://github.com/${github.user}/${r.repo}`} badge={<><span className="h-2 w-2 rounded-full bg-rose" />{r.lang}</>} />
          ))}
        </AnimatePresence>
      </ul>
    </Section>
  );
}
