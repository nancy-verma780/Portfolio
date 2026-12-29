"use client";

import { useEffect, useRef, useState } from "react";
import { animate, m, useInView, useScroll } from "motion/react";
import github from "@/data/github.json";
import { repos } from "@/data/repos";

export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  return <m.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[65] h-0.5 origin-left bg-[image:var(--wash)]" />;
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => a.stop();
  }, [seen, to]);
  return <span ref={ref}>{n.toLocaleString("en-IN")}</span>;
}

export function Stats() {
  const stats = [
    { n: github.contributionsLastYear, label: "GitHub contributions in a year" },
    { n: github.pullRequests.merged, label: "pull requests merged" },
    { n: github.pullRequests.reposWithMerged, label: "outside projects that merged my code" },
    { n: 307, pre: "#", label: "of 47,926 in GSSoC'26" },
  ];
  const names = [...repos.filter((r) => r.kind !== "Practice").map((r) => r.name), ...github.pullRequests.mergedByRepo.slice(0, 10).map((r) => r.repo.split("/")[1])];
  return (
    <div className="border-y border-line bg-ink-2/50">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 sm:px-8 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="mt-1 text-sm text-mist">{s.label}</dt>
            <dd className="text-4xl font-semibold tracking-tight md:text-5xl">
              <span className="text-wash">{s.pre}<Count to={s.n} /></span>
            </dd>
          </div>
        ))}
      </dl>
      <div aria-hidden="true" className="overflow-hidden border-t border-line py-4">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0">
              {names.map((n) => (
                <li key={n} className="flex items-center gap-6 pr-6 text-lg font-medium text-mist">
                  {n}
                  <span className="h-1.5 w-1.5 rounded-full bg-rose" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
