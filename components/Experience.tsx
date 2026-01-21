"use client";

import { BadgeCheck, Calendar, Users, Trophy, ChevronDown } from "lucide-react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

type Item = {
  title: string;
  org: string;
  period: string;
  points: string[];
  tags: string[];
  stats?: {
    team?: string;
    programs?: string;
    impact?: string;
  };
};

type Category = {
  id: string;
  label: string;
  items: Item[];
};

const categories: Category[] = [
  {
    id: "organization",
    label: "Organisasi",
    items: [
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
        stats: { team: "20+", programs: "10+", impact: "High" },
      },
      {
        title: "Vice Head of Technology Division",
        org: "HIMA Teknik Informatika",
        period: "2024 — 2025",
        points: [
          "Managed technology infrastructure for student association activities.",
          "Developed internal tools and systems for event management.",
        ],
        tags: ["Web Development", "System Management", "Technical Support"],
        stats: { team: "8+", programs: "5+", impact: "Medium" },
      },
    ],
  },
  {
    id: "programs",
    label: "Program Kegiatan",
    items: [
      {
        title: "Seminar Teknologi & Workshop",
        org: "HIMA Teknik Informatika",
        period: "2024",
        points: [
          "Organized technology seminar with 200+ participants.",
          "Coordinated with speakers and managed event logistics.",
          "Handled sponsorship and partnership relations.",
        ],
        tags: ["Event Management", "Coordination", "Public Relations"],
        stats: { team: "15+", programs: "3+", impact: "High" },
      },
      {
        title: "Bakti Sosial & Community Service",
        org: "Universitas Anda",
        period: "2023 — 2024",
        points: [
          "Led community service programs in local areas.",
          "Organized educational workshops for underprivileged students.",
        ],
        tags: ["Social Impact", "Community Service", "Leadership"],
        stats: { team: "25+", programs: "4+", impact: "High" },
      },
    ],
  },
  {
    id: "competition",
    label: "Kompetisi & Lomba",
    items: [
      {
        title: "Hackathon UI/UX Design Competition",
        org: "Tech Festival 2024",
        period: "2024",
        points: [
          "Achieved 2nd place in UI/UX Design category.",
          "Designed mobile app prototype for education platform.",
          "Presented solution to panel of industry experts.",
        ],
        tags: ["UI/UX Design", "Figma", "Presentation"],
      },
      {
        title: "Web Development Competition",
        org: "Code Fest 2023",
        period: "2023",
        points: [
          "Built full-stack web application in 48 hours.",
          "Collaborated with team using Git and Agile methodologies.",
        ],
        tags: ["React", "Node.js", "Teamwork"],
      },
    ],
  },
  {
    id: "volunteer",
    label: "Volunteer & Panitia",
    items: [
      {
        title: "IT Support - Tech Conference",
        org: "National IT Conference 2024",
        period: "2024",
        points: [
          "Provided technical support for conference systems.",
          "Managed registration and participant database.",
        ],
        tags: ["Technical Support", "Event Management"],
      },
      {
        title: "Creative Team - Campus Festival",
        org: "Dies Natalis Universitas",
        period: "2023",
        points: [
          "Designed promotional materials and social media content.",
          "Coordinated with multiple divisions for integrated campaigns.",
        ],
        tags: ["Graphic Design", "Social Media", "Teamwork"],
      },
    ],
  },
];

export default function Experience() {
  const [selectedCategory, setSelectedCategory] = useState("organization");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const currentCategory = categories.find((c) => c.id === selectedCategory)!;

  return (
    <section id="experience" className="py-16 sm:py-20 relative">
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="text-xs font-semibold tracking-[0.18em] text-[rgb(var(--p1))]">
            EXPERIENCE
          </div>
          <h2 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Organization & Leadership
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
            Highlights of my leadership and organizational experience during college.
          </p>
        </motion.div>

        {/* Dropdown Category Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 flex justify-center relative z-50"
        >
          <div className="relative">
            <motion.button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 rounded-2xl border-2 border-[rgb(var(--p1))]/20 bg-white px-8 py-4 shadow-[0_8px_30px_rgba(139,92,246,0.12)] hover:shadow-[0_8px_30px_rgba(139,92,246,0.2)] transition-all"
            >
              <span className="text-base font-bold text-slate-900">
                {currentCategory.label}
              </span>
              <motion.div
                animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="h-5 w-5 text-[rgb(var(--p1))]" />
              </motion.div>
            </motion.button>

            <AnimatePresence>
              {isDropdownOpen && (
                <>
                  {/* Backdrop/Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsDropdownOpen(false)}
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                  />

                  {/* Dropdown Menu */}
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 rounded-2xl border-2 border-[rgb(var(--p1))]/20 bg-white shadow-[0_20px_60px_rgba(139,92,246,0.25)] overflow-hidden z-50"
                  >
                    {categories.map((cat, index) => (
                      <motion.button
                        key={cat.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full px-6 py-4 text-left text-sm font-semibold transition-all ${
                          selectedCategory === cat.id
                            ? "bg-gradient-to-r from-violet-500/15 to-purple-500/15 text-[rgb(var(--p1))] border-l-4 border-[rgb(var(--p1))]"
                            : "text-slate-700 hover:bg-violet-500/5 border-l-4 border-transparent"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{cat.label}</span>
                          {selectedCategory === cat.id && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="h-2 w-2 rounded-full bg-[rgb(var(--p1))]"
                            />
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Experience Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mt-12 grid gap-6 lg:grid-cols-2"
          >
            {currentCategory.items.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.01 }}
                className="card p-7 relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900">{item.title}</h3>
                      <p className="mt-1 text-sm font-semibold text-slate-700">{item.org}</p>

                      <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-black/5 px-4 py-2 text-xs font-semibold text-slate-700">
                        <Calendar className="h-4 w-4" />
                        {item.period}
                      </div>
                    </div>

                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="grid h-12 w-12 place-items-center rounded-2xl border border-black/5 bg-violet-500/15 text-violet-700"
                    >
                      <BadgeCheck className="h-6 w-6" />
                    </motion.div>
                  </div>

                  <div className="mt-6 space-y-3 text-sm leading-7 text-slate-600">
                    {item.points.map((p) => (
                      <div key={p} className="flex gap-3">
                        <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[rgb(var(--p1))]" />
                        <p>{p}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <motion.span
                        key={t}
                        whileHover={{ scale: 1.05 }}
                        className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>

                  {/* Mini Stats */}
                  {item.stats && (
                    <div className="mt-6 grid grid-cols-3 gap-3">
                      <Stat icon={<Users className="h-4 w-4" />} label="Team" value={item.stats.team!} />
                      <Stat icon={<Trophy className="h-4 w-4" />} label="Programs" value={item.stats.programs!} />
                      <Stat icon={<BadgeCheck className="h-4 w-4" />} label="Impact" value={item.stats.impact!} />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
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
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      className="rounded-2xl border border-black/10 bg-black/5 p-4 text-center"
    >
      <div className="mx-auto mb-2 grid h-8 w-8 place-items-center rounded-xl bg-white text-slate-900">
        {icon}
      </div>
      <div className="text-sm font-extrabold text-slate-900">{value}</div>
      <div className="text-xs font-semibold text-slate-600">{label}</div>
    </motion.div>
  );
}