import { Github, Instagram, Linkedin } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative">
      <div className="hero-blobs" />

      <div className="container-max relative py-20 sm:py-24 text-center">
        <div className="mx-auto mb-5 inline-flex items-center justify-center rounded-full border border-violet-600/10 bg-violet-500/15 px-5 py-2 text-sm font-medium text-[rgb(var(--p1))]">
          Informatics Engineering Student
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl sm:text-6xl font-extrabold tracking-tight">
          Hi, I&apos;m{" "}
          <span className="text-[rgb(var(--p1))]">Raka Adrian Hartono</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-700">
          6th Semester Student specializing in Web Development, UI/UX Design,{" "}
          <br className="hidden sm:block" />
          and Software Engineering
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
      <a
       href="#portfolio"
       className="min-w-[170px] rounded-xl bg-gradient-to-r from-[rgb(var(--p1))] to-[rgb(var(--p2))] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(91,95,230,.28)] transition hover:-translate-y-0.5"
      >
     View My Work
    </a>

    <a
    href="/cv.pdf"
    download
    className="min-w-[170px] rounded-xl border border-black/20 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-black/5"
    >
    Download CV
    </a>

   <a
    href="#contact"
    className="min-w-[170px] rounded-xl border border-black/20 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-black/5"
   >
    Get in Touch
   </a>
   </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          {[
            { Icon: Github, label: "GitHub", href: "#" },
            { Icon: Linkedin, label: "LinkedIn", href: "#" },
            { Icon: Instagram, label: "Instagram", href: "#" },
          ].map(({ Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white shadow-[0_12px_20px_rgba(15,23,42,.08)] transition hover:-translate-y-0.5"
            >
              <Icon className="h-5 w-5 text-slate-900" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
