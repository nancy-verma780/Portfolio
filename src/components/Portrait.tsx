import Image from "next/image";
import { profile } from "@/data/profile";

/** Round portrait inside a slowly turning ring, with her current goal underneath. */
export function Portrait() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="group relative aspect-square w-60 sm:w-72 lg:w-[23rem]">
        <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(51,133,255,0.35),transparent_68%)] blur-2xl" />
        <div aria-hidden="true" className="ring-spin absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#3385ff,#4fe0c2,transparent_55%,#3385ff)]" />
        <div aria-hidden="true" className="absolute -inset-4 rounded-full border border-dashed border-line" />
        <div className="absolute inset-[5px] overflow-hidden rounded-full border-4 border-ink bg-ink">
          <Image src={profile.photo} alt="Nancy Verma" fill priority sizes="368px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
      </div>
      <p className="flex items-center gap-2.5 rounded-full border border-line bg-ink-2/80 px-4 py-2 text-sm text-mist backdrop-blur">
        <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-apricot" />
        Goal: <span className="font-semibold text-paper">Google Summer of Code 2027</span>
      </p>
    </div>
  );
}
