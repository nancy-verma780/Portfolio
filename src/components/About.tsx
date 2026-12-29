import { Code2, Handshake, Sprout } from "lucide-react";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const notes = [
  { Icon: Sprout, title: "How it started", text: "Small Python programs: a guessing game, a to-do list, a quiz. Each one taught me one new thing, and I kept going." },
  { Icon: Code2, title: "How I work", text: "I read the code first, find where a change belongs, and explain it clearly enough that a maintainer can say yes." },
  { Icon: Handshake, title: "What I'm looking for", text: "Internships, open-source collaborations and hackathon teams. If you're building something useful, I'd love to hear about it." },
];

export function About() {
  return (
    <Section id="about" title="A little about me" dek="I'm a second-year CSE (AI & ML) student in Delhi who likes turning everyday problems into apps people can actually use.">
      <ul className="grid gap-5 md:grid-cols-3">
        {notes.map(({ Icon, title, text }, i) => (
          <li key={title}>
            <Reveal delay={i * 0.08} className="h-full rounded-3xl border border-line bg-ink-2/70 p-7 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-violet/60">
              <span className="inline-flex rounded-2xl bg-violet/15 p-3 text-apricot"><Icon className="h-5 w-5" aria-hidden="true" /></span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-mist">{text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
