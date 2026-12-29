"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

/** A friendly shortcut to email that appears once the visitor scrolls past the top. */
export function SayHi() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => {
      const contact = document.getElementById("contact")?.getBoundingClientRect().top ?? Infinity;
      setShow(scrollY > innerHeight * 0.7 && contact > innerHeight * 0.6);
    };
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);
  return (
    <a
      href={`mailto:${profile.email}`}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-violet px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_#3385ff] transition-all duration-300 hover:-translate-y-1 ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <span aria-hidden="true" className="wave inline-block">👋</span> Say hi
    </a>
  );
}
