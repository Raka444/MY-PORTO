type Skill = {
  name: string;
  value: number;
  color: string;     // bar color
  badgeBg: string;   // icon background
  badgeText: string; // icon text color
  iconText: string;  // small label (HTML/JS/etc)
};

const skills: Skill[] = [
  { name: "HTML/CSS", value: 92, color: "#ea580c", badgeBg: "rgba(251,146,60,.18)", badgeText: "#ea580c", iconText: "5" },
  { name: "JavaScript", value: 88, color: "#a16207", badgeBg: "rgba(250,204,21,.22)", badgeText: "#a16207", iconText: "JS" },
  { name: "React", value: 85, color: "#2563eb", badgeBg: "rgba(147,197,253,.30)", badgeText: "#2563eb", iconText: "⚛" },
  { name: "Node.js", value: 80, color: "#16a34a", badgeBg: "rgba(134,239,172,.30)", badgeText: "#16a34a", iconText: "node" },
  { name: "Figma", value: 90, color: "#7c3aed", badgeBg: "rgba(196,181,253,.35)", badgeText: "#7c3aed", iconText: "8" },
  { name: "Python", value: 84, color: "#4f46e5", badgeBg: "rgba(165,180,252,.35)", badgeText: "#4f46e5", iconText: "py" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="container-max">
        <div className="text-center">
          <div className="text-xs font-semibold tracking-[0.18em] text-[rgb(var(--p1))]">
            MY SKILLS
          </div>
          <h2 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Technical Expertise
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.name} className="card p-6">
              <div className="flex items-center gap-4">
                <div
                  className="grid h-12 w-12 place-items-center rounded-xl border border-black/5 text-sm font-extrabold"
                  style={{ background: s.badgeBg, color: s.badgeText }}
                >
                  {s.iconText}
                </div>
                <div className="text-base font-semibold">{s.name}</div>
              </div>

              <div className="mt-4 h-2 w-full rounded-full bg-black/10 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${s.value}%`, background: s.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
