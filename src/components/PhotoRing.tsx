import Image from "next/image";

/** A round photo inside a slowly turning gradient ring. */
export function PhotoRing({ src, priority, still, sizes = "368px", className = "" }: { src: string; priority?: boolean; /** Show the file as it is: no hover zoom, no recompression. */ still?: boolean; sizes?: string; className?: string }) {
  return (
    <div className={`group relative aspect-square ${className}`}>
      <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(51,133,255,0.35),transparent_68%)] blur-2xl" />
      <div aria-hidden="true" className="ring-spin absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#3385ff,#4fe0c2,transparent_55%,#3385ff)]" />
      <div aria-hidden="true" className="absolute -inset-4 rounded-full border border-dashed border-line" />
      <div className="absolute inset-[5px] overflow-hidden rounded-full border-4 border-ink bg-ink">
        <Image src={src} alt="Nancy Verma" fill priority={priority} sizes={sizes} unoptimized={still} className={`object-cover object-top ${still ? "" : "transition-transform duration-700 group-hover:scale-105"}`} />
      </div>
    </div>
  );
}
