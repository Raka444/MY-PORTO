"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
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
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-black/10 bg-white/75 backdrop-blur"
    >
      <div className="container-max flex h-[74px] items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-[35px] font-extrabold tracking-tight text-[rgb(var(--p1))]"
        >
          Portofolio
        </motion.div>

        <nav className="flex items-center gap-4 sm:gap-7">
          {links.map((l, index) => (
            <motion.div
              key={l.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              className="relative"
            >
              <motion.a
                href={`#${l.id}`}
                className={clsx(
                  "relative z-10 rounded-xl px-3 py-2 text-sm font-medium transition",
                  active === l.id
                    ? "text-[rgb(var(--p1))]"
                    : "text-slate-900/75 hover:text-slate-900"
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {l.label}
                {active === l.id && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 rounded-xl bg-violet-600/10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.a>
            </motion.div>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}