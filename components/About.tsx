"use client";

import Image from "next/image";
import { Code2, Palette } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="container-max">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="text-xs font-semibold tracking-[0.18em] text-[rgb(var(--p1))]">
            ABOUT ME
          </div>
          <h2 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Who I Am
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_1fr] items-center">
          {/* Draggable Photo Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <motion.div
              drag
              dragConstraints={{ left: -20, right: 20, top: -20, bottom: 20 }}
              dragElastic={0.1}
              whileHover={{ scale: 1.02, rotate: 2 }}
              whileTap={{ scale: 0.98, cursor: "grabbing" }}
              className="soft-shadow rounded-[22px] border-2 border-dashed border-[rgb(var(--p1))]/30 bg-gradient-to-br from-violet-500/20 to-purple-500/20 p-6 cursor-grab relative"
            >
              {/* Animated Corner Borders */}
              <motion.div
                className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[rgb(var(--p1))] rounded-tl-[22px]"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[rgb(var(--p1))] rounded-tr-[22px]"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
              <motion.div
                className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[rgb(var(--p1))] rounded-bl-[22px]"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
              <motion.div
                className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[rgb(var(--p1))] rounded-br-[22px]"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
              />

              {/* Photo Container */}
              <motion.div
                className="overflow-hidden rounded-2xl bg-white shadow-xl relative"
                whileHover={{ boxShadow: "0 20px 50px rgba(139, 92, 246, 0.3)" }}
              >
                <Image
                  src="/images/Ramen.JPG"
                  alt="Profile Picture"
                  width={1200}
                  height={900}
                  className="h-[380px] w-full object-cover"
                  priority
                />

                {/* Drag Hint Badge */}
                <motion.div
                  initial={{ opacity: 1 }}
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-[rgb(var(--p1))] shadow-lg"
                >
                  🖐️ Drag me!
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-3xl sm:text-4xl font-extrabold tracking-tight"
            >
              Passionate Developer &amp; Designer
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-4 leading-8 text-slate-600"
            >
              I&apos;m currently a 6th semester Informatics Engineering student with a strong passion
              for creating innovative digital solutions. My expertise spans across web development,
              UI/UX design, and software engineering.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-4 leading-8 text-slate-600"
            >
              I believe in crafting user-centered experiences that not only look great but also solve
              real-world problems. Always eager to learn new technologies and take on challenging projects.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-7 grid gap-5 sm:grid-cols-2"
            >
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="card p-5 relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-violet-500/15 text-[rgb(var(--p2))]"
                  >
                    <Code2 className="h-5 w-5" />
                  </motion.div>
                  <div className="font-semibold">Web Development</div>
                  <div className="mt-1 text-sm text-slate-500">HTML, CSS, JavaScript, React</div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="card p-5 relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-violet-500/15 text-[rgb(var(--p2))]"
                  >
                    <Palette className="h-5 w-5" />
                  </motion.div>
                  <div className="font-semibold">UI/UX Design</div>
                  <div className="mt-1 text-sm text-slate-500">Figma, Adobe XD, Prototyping</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              whileHover={{ scale: 1.02, y: -2 }}
              className="mt-6 rounded-2xl border border-black/10 bg-white p-5 shadow-[0_10px_24px_rgba(15,23,42,.08)] relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-violet-500/5 to-purple-500/5 opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <div className="relative z-10">
                <div className="text-sm font-semibold text-slate-900">Leadership Highlight</div>
                <div className="mt-1 text-sm leading-7 text-slate-600">
                  Currently serving as <span className="font-semibold">Head of Informatics Engineering Student Association (HIMA)</span>,
                  experienced in leading teams, managing programs, and collaborating with stakeholders.
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}