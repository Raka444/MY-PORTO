import { BadgeCheck, Calendar, Users, Trophy } from "lucide-react";

type Item = {
  title: string;
  org: string;
  period: string;
  points: string[];
  tags: string[];
};

const items: Item[] = [
  {
    title: "Head of Student Association (Ketua HIMA Teknik Informatika)",
    org: "Universitas Anda",
    period: "2025 — Present",
    points: [
      "Led a team to plan and execute academic & non-academic programs for Informatics Engineering students.",
      "Coordinated events, internal operations, and external collaborations with departments/partners.",
      "Managed communication, documentation, budgeting, and committee coordination across divisions.",
    ],
    tags: ["Leadership", "Project Management", "Public Speaking", "Collaboration"],
  },
  {
    title: "Committee / Event Organizer",
    org: "Informatics Engineering Department",
    period: "2024 — 2025",
    points: [
      "Designed event flow and timeline; ensured smooth execution and stakeholder alignment.",
      "Handled communication and promotional materials, improving participation and engagement.",
    ],
    tags: ["Event Management", "Teamwork", "Communication"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="container-max">
        <div className="text-center">
          <div className="text-xs font-semibold tracking-[0.18em] text-[rgb(var(--p1))]">
            EXPERIENCE
          </div>
          <h2 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Organization & Leadership
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
            Highlights of my leadership and organizational experience that strengthen my readiness for internships.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {items.map((it) => (
            <div key={it.title} className="card p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">{it.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-700">{it.org}</p>

                  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-black/5 px-4 py-2 text-xs font-semibold text-slate-700">
                    <Calendar className="h-4 w-4" />
                    {it.period}
                  </div>
                </div>

                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-black/5 bg-violet-500/15 text-violet-700">
                  <BadgeCheck className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm leading-7 text-slate-600">
                {it.points.map((p) => (
                  <div key={p} className="flex gap-3">
                    <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[rgb(var(--p1))]" />
                    <p>{p}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {it.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* mini stats */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <Stat icon={<Users className="h-4 w-4" />} label="Team" value="20+" />
                <Stat icon={<Trophy className="h-4 w-4" />} label="Programs" value="10+" />
                <Stat icon={<BadgeCheck className="h-4 w-4" />} label="Impact" value="High" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-black/10 bg-black/5 p-4 text-center">
      <div className="mx-auto mb-2 grid h-8 w-8 place-items-center rounded-xl bg-white text-slate-900">
        {icon}
      </div>
      <div className="text-sm font-extrabold text-slate-900">{value}</div>
      <div className="text-xs font-semibold text-slate-600">{label}</div>
    </div>
  );
}
