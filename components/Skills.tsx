"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

type Skill = {
  name: string;
  value: number;
  color: string;
  badgeBg: string;
  badgeText: string;
  iconText: string;
};

const skills: Skill[] = [
  { name: "HTML/CSS", value: 92, color: "#ea580c", badgeBg: "rgba(251,146,60,.18)", badgeText: "#ea580c", iconText: "5" },
  { name: "JavaScript", value: 88, color: "#a16207", badgeBg: "rgba(250,204,21,.22)", badgeText: "#a16207", iconText: "JS" },
  { name: "React", value: 85, color: "#2563eb", badgeBg: "rgba(147,197,253,.30)", badgeText: "#2563eb", iconText: "⚛" },
  { name: "Node.js", value: 80, color: "#16a34a", badgeBg: "rgba(134,239,172,.30)", badgeText: "#16a34a", iconText: "node" },
  { name: "Figma", value: 90, color: "#7c3aed", badgeBg: "rgba(196,181,253,.35)", badgeText: "#7c3aed", iconText: "8" },
  { name: "Python", value: 84, color: "#4f46e5", badgeBg: "rgba(165,180,252,.35)", badgeText: "#4f46e5", iconText: "py" },
];

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="relative"
    >
      {/* Animated Border */}
      <motion.div
        className="absolute -inset-[1px] rounded-2xl opacity-0"
        style={{
          background: `linear-gradient(135deg, ${skill.color}, ${skill.badgeText})`,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Card Content */}
      <div className="card relative p-6 bg-white">
        <div className="flex items-center gap-4">
          <motion.div
            className="grid h-12 w-12 place-items-center rounded-xl border border-black/5 text-sm font-extrabold"
            style={{ background: skill.badgeBg, color: skill.badgeText }}
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            {skill.iconText}
          </motion.div>
          <div className="text-base font-semibold">{skill.name}</div>
        </div>

        <div className="mt-4 h-2 w-full rounded-full bg-black/10 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: skill.color }}
            initial={{ width: 0 }}
            animate={isInView ? { width: `${skill.value}%` } : { width: 0 }}
            transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "easeOut" }}
          />
        </div>

        {/* Percentage Badge */}
        <motion.div
          className="mt-2 text-right text-xs font-bold"
          style={{ color: skill.color }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
        >
          {skill.value}%
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="text-xs font-semibold tracking-[0.18em] text-[rgb(var(--p1))]">
            MY SKILLS
          </div>
          <h2 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Technical Expertise
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 sm:grid-cols-2">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}