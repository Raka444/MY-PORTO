import Image from "next/image";
import { Code2, Palette } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="container-max">
        <div className="text-center">
          <div className="text-xs font-semibold tracking-[0.18em] text-[rgb(var(--p1))]">
            ABOUT ME
          </div>
          <h2 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Who I Am
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_1fr] items-center">
          <div className="soft-shadow rounded-[22px] border border-black/10 bg-violet-500/15 p-6">
            <div className="overflow-hidden rounded-2xl bg-white">
              <Image
                src="https://images.unsplash.com/photo-1520975958225-3f61b69b8c0c?q=80&w=1200&auto=format&fit=crop"
                alt="Profile"
                width={1200}
                height={900}
                className="h-[380px] w-full object-cover"
                priority
              />
            </div>
          </div>

          <div>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Passionate Developer &amp; Designer
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              I&apos;m currently a 6th semester Informatics Engineering student with a strong passion
              for creating innovative digital solutions. My expertise spans across web development,
              UI/UX design, and software engineering.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              I believe in crafting user-centered experiences that not only look great but also solve
              real-world problems. Always eager to learn new technologies and take on challenging projects.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div className="card p-5">
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-violet-500/15 text-[rgb(var(--p2))]">
                  <Code2 className="h-5 w-5" />
                </div>
                <div className="font-semibold">Web Development</div>
                <div className="mt-1 text-sm text-slate-500">HTML, CSS, JavaScript, React</div>
              </div>

              <div className="card p-5">
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-violet-500/15 text-[rgb(var(--p2))]">
                  <Palette className="h-5 w-5" />
                </div>
                <div className="font-semibold">UI/UX Design</div>
                <div className="mt-1 text-sm text-slate-500">Figma, Adobe XD, Prototyping</div>
              </div>
            </div>

            {/* tambahan “ketua himpunan” biar relevan buat magang */}
            <div className="mt-6 rounded-2xl border border-black/10 bg-white p-5 shadow-[0_10px_24px_rgba(15,23,42,.08)]">
              <div className="text-sm font-semibold text-slate-900">Leadership Highlight</div>
              <div className="mt-1 text-sm leading-7 text-slate-600">
                Currently serving as <span className="font-semibold">Head of Informatics Engineering Student Association (HIMA)</span>,
                experienced in leading teams, managing programs, and collaborating with stakeholders.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
