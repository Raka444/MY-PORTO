"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import clsx from "clsx";

type Cat = "all" | "web" | "mobile" | "uiux";

type Project = {
  title: string;
  desc: string;
  cat: Exclude<Cat, "all">;
  img: string;
};

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    desc: "Modern online shopping experience with seamless checkout",
    cat: "web",
    img: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Fitness Tracker App",
    desc: "Track your workouts and monitor health progress",
    cat: "mobile",
    img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Food Delivery App",
    desc: "Order your favorite meals with just a few taps",
    cat: "mobile",
    img: "https://images.unsplash.com/photo-1523475496153-3d6cc450b06a?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Creative Agency Site",
    desc: "Showcasing creative work with stunning visuals",
    cat: "web",
    img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Task Management Tool",
    desc: "Organize your work and boost productivity",
    cat: "web",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Social Platform",
    desc: "Connect with friends and share moments",
    cat: "uiux",
    img: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1600&auto=format&fit=crop",
  },
];

const tabs: { key: Cat; label: string }[] = [
  { key: "all", label: "All" },
  { key: "web", label: "Web Design" },
  { key: "mobile", label: "Mobile App" },
  { key: "uiux", label: "UI/UX" },
];

export default function Projects() {
  const [cat, setCat] = useState<Cat>("all");

  const filtered = useMemo(() => {
    if (cat === "all") return projects;
    return projects.filter((p) => p.cat === cat);
  }, [cat]);

  return (
    <section id="portfolio" className="py-16 sm:py-20">
      <div className="container-max">
        <div className="text-center">
          <div className="text-xs font-semibold tracking-[0.18em] text-[rgb(var(--p1))]">
            MY WORK
          </div>
          <h2 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Featured Projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
            Explore some of my recent projects showcasing my skills in web development and design
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setCat(t.key)}
              className={clsx(
                "rounded-full px-6 py-3 text-sm font-semibold transition",
                cat === t.key
                  ? "bg-gradient-to-r from-[rgb(var(--p1))] to-[rgb(var(--p2))] text-white shadow-[0_12px_24px_rgba(91,95,230,.22)]"
                  : "bg-black/5 text-slate-900 hover:bg-black/10"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-3 sm:grid-cols-2">
          {filtered.map((p) => (
            <article key={p.title} className="group">
              <div className="soft-shadow overflow-hidden rounded-2xl border border-black/10 bg-white h-[230px]">
                <Image
                  src={p.img}
                  alt={p.title}
                  width={1600}
                  height={900}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{p.desc}</p>
            </article>
          ))}
        </div>
      </div>

      {/* CTA exactly like screenshot */}
      <div className="container-max pt-20 text-center">
        <div className="text-xs font-semibold tracking-[0.18em] text-[rgb(var(--p1))]">
          GET IN TOUCH
        </div>
        <h3 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight">
          Let&apos;s Work Together
        </h3>
        <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
          Have a project in mind? Feel free to reach out and let&apos;s create something amazing together
        </p>
      </div>
    </section>
  );
}
