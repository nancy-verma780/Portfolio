"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { ArrowDown, FileText } from "lucide-react";
import { hero, profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { NameToggle } from "./NameToggle";
import { Portrait } from "./Portrait";
import { TechScene } from "./TechScene";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="-mt-[0.18em] block overflow-hidden pb-[0.08em] pt-[0.18em]">
      <m.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </m.span>
    </span>
  );
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export function Hero({ resumeHref }: { resumeHref: string | null }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const washY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [first, last] = profile.name.split(" ");

  return (
    <section
      id="top"
      ref={ref}
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden"
    >
      {/* Grid and angled bands, moving a little slower than the page. */}
      <m.div aria-hidden="true" style={{ y: washY }} className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-band absolute -right-1/4 top-[58%] h-40 w-[90%] bg-gradient-to-r from-transparent via-violet/15 to-violet/25" />
        <div className="hero-band absolute -right-1/4 top-[76%] h-16 w-[70%] bg-gradient-to-r from-transparent to-apricot/15" />
      </m.div>

      <m.div style={{ y: textY, opacity: fadeOut }} className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="order-2 lg:order-1">
        <m.p {...fade(0.1)} className="mb-4 text-sm text-mist sm:text-base">
          {profile.location} <span className="mx-2 text-dim" aria-hidden="true">/</span> second-year B.Tech, CSE (AI &amp; ML)
        </m.p>

        <m.p {...fade(0.12)} className="mb-3 text-xl font-semibold text-paper sm:text-2xl">
          <span aria-hidden="true" className="wave mr-2 inline-block">👋</span>Hi there, I&apos;m
        </m.p>

        <h1 className="text-[clamp(3.25rem,9vw,6.5rem)] font-extrabold leading-[1] tracking-[-0.04em]">
          <Line delay={0.15}>
            <NameToggle en={first} hi={profile.nameHindi} />
          </Line>
          <Line delay={0.27}>
            <span className="text-wash">{last}</span>
          </Line>
        </h1>

        <div className="mt-6 flex flex-col gap-6">
          <div className="max-w-xl">
            <m.p {...fade(0.55)} className="text-xl font-medium leading-snug tracking-tight text-paper sm:text-2xl">
              {profile.identity}
            </m.p>
            <m.p {...fade(0.68)} className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
              {hero.intro}
            </m.p>
          </div>

          <m.div {...fade(0.82)} className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-violet px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_#3385ff] transition-transform duration-300 hover:-translate-y-0.5"
              >
                View my work
              </a>
              {resumeHref && (
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener"
                  className="wash-border inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium transition-colors hover:bg-ink-2"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View resume
                </a>
              )}
              <a
                href="#contact"
                className="wash-border inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium transition-colors hover:bg-ink-2"
              >
                Let&apos;s connect
              </a>
            </div>
            <div className="flex items-center gap-1 text-mist">
              <a href={profile.links.github} target="_blank" rel="noopener" aria-label="GitHub profile" className="rounded-full p-2 transition-colors hover:text-paper">
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn profile" className="rounded-full p-2 transition-colors hover:text-paper">
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </m.div>
        </div>

        <m.a
          href="#projects"
          {...fade(1.1)}
          className="mt-10 inline-flex items-center gap-2 text-sm text-dim transition-colors hover:text-mist"
        >
          <ArrowDown className="h-4 w-4 motion-safe:animate-bounce" aria-hidden="true" />
          See the projects
        </m.a>
        </div>
        <m.div {...fade(0.3)} className="relative order-1 lg:order-2">
          {/* The system she builds with, wired into the portrait. */}
          <TechScene className="scene-fade pointer-events-none absolute left-1/2 top-[42%] -z-10 w-[30rem] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[36rem] lg:w-[46rem]" />
          <Portrait />
        </m.div>
      </m.div>
    </section>
  );
}
