import { PhotoRing } from "./PhotoRing";

const corners = ["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"];

const tags = [
  { text: "const me = 'Nancy'", at: "-left-2 top-8" },
  { text: "CSE · AI & ML", at: "-right-2 top-1/2" },
  { text: "● status: building", at: "bottom-8 left-0" },
];

/** A round photo framed like a scanner view: brackets, tick marks, a sweeping arc and code labels. */
export function TechPhoto({ src }: { src: string }) {
  return (
    <div className="relative p-9">
      {corners.map((c) => (
        <span key={c} aria-hidden="true" className={`absolute h-8 w-8 border-rose/70 ${c}`} />
      ))}
      <svg aria-hidden="true" viewBox="0 0 100 100" className="ring-spin-reverse absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]" fill="none">
        <circle cx="50" cy="50" r="48" stroke="#3385ff" strokeOpacity=".6" strokeWidth="1.6" strokeDasharray=".35 2.165" />
        <circle cx="50" cy="50" r="49.5" stroke="#4fe0c2" strokeWidth=".5" strokeDasharray="42 269" strokeLinecap="round" />
      </svg>
      <PhotoRing src={src} still className="w-56 sm:w-64" />
      {tags.map((t, i) => (
        <span key={t.text} aria-hidden="true" style={{ animationDelay: `${i * -2}s` }} className={`float absolute ${t.at} whitespace-nowrap rounded-lg border border-line bg-ink-2/90 px-3 py-1.5 font-mono text-[11px] text-apricot backdrop-blur`}>
          {t.text}
        </span>
      ))}
    </div>
  );
}
