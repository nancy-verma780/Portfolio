"use client";

import { useState } from "react";
import { skills } from "@/data/profile";
import { Section } from "./Section";

export function Skills() {
  const [pick, setPick] = useState<{ name: string; where: string } | null>(null);
  return (
    <Section id="skills" title="Tools I actually use" dek="Tap or hover a highlighted tool to see where I've used it.">
      <div className="space-y-6">
        {skills.map((g) => (
          <div key={g.group} className="grid gap-3 sm:grid-cols-[8rem_1fr]">
            <h3 className="pt-2 text-sm text-mist">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => {
                const show = () => s.where && setPick({ name: s.name, where: s.where });
                return (
                  <li key={s.name}>
                    <button type="button" onClick={show} onMouseEnter={show} onFocus={show} className={`rounded-full border px-4 py-2 text-sm transition-all hover:-translate-y-0.5 ${pick?.name === s.name ? "border-rose bg-rose/10 text-paper" : s.where ? "border-violet/50 text-paper" : "border-line text-mist"}`}>
                      {s.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-8 min-h-[1.75rem] text-lg">
        {pick && <><span className="text-wash font-semibold">{pick.name}</span><span className="text-mist">: {pick.where}</span></>}
      </p>
    </Section>
  );
}
