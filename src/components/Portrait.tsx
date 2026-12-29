import { profile } from "@/data/profile";
import { PhotoRing } from "./PhotoRing";

const badges = [
  { label: "</> React · Next.js", at: "-left-6 top-6 sm:-left-12" },
  { label: "AI / ML", at: "-right-4 top-1/3 sm:-right-10" },
  { label: "Python", at: "-left-4 bottom-8 sm:-left-8" },
];

/** Round portrait with a few of her tools floating around it, and her current goal underneath. */
export function Portrait() {
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative">
        <PhotoRing src={profile.photo} priority className="w-60 sm:w-72 lg:w-[23rem]" />
        {badges.map((b, i) => (
          <span key={b.label} aria-hidden="true" style={{ animationDelay: `${i * -2}s` }} className={`float absolute ${b.at} whitespace-nowrap rounded-xl border border-line bg-ink-2/85 px-3 py-1.5 font-mono text-xs text-paper shadow-[0_10px_30px_-12px_#3385ff] backdrop-blur`}>
            {b.label}
          </span>
        ))}
      </div>
      <p className="flex items-center gap-2.5 rounded-full border border-line bg-ink-2/80 px-4 py-2 text-sm text-mist backdrop-blur">
        <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-apricot" />
        Goal: <span className="font-semibold text-paper">Google Summer of Code 2027</span>
      </p>
    </div>
  );
}
