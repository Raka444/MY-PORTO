"use client";

import clsx from "clsx";
import { useEffect, useMemo, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
  { id: "experience", label: "Experience" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");

  const sections = useMemo(
    () => links.map((l) => ({ ...l, el: () => document.getElementById(l.id) })),
    []
  );

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 140;
      let current = "home";
      for (const s of sections) {
        const el = s.el();
        if (el && el.offsetTop <= y) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/75 backdrop-blur">
      <div className="container-max flex h-[74px] items-center justify-between">
        <div className="text-[35px] font-extrabold tracking-tight text-[rgb(var(--p1))]">
          Portofolio
        </div>

        <nav className="flex items-center gap-4 sm:gap-7">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={clsx(
                "rounded-xl px-3 py-2 text-sm font-medium text-slate-900/75 transition hover:bg-violet-600/10 hover:text-slate-900",
                active === l.id && "text-slate-900"
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
