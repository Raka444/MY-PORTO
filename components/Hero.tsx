"use client";

import { Github, Instagram, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      <div className="hero-blobs" />

      <div className="container-max relative w-full py-20 sm:py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-5 inline-flex items-center justify-center rounded-full border border-violet-600/10 bg-violet-500/15 px-5 py-2 text-sm font-medium text-[rgb(var(--p1))]"
        >
          Informatics Engineering Student
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mx-auto max-w-4xl text-4xl sm:text-6xl font-extrabold tracking-tight"
        >
          Hi, I&apos;m{" "}
          <span className="text-[rgb(var(--p1))]">Raka Adrian Hartono</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-700"
        >
          6th Semester Student specializing in Web Development, UI/UX Design,{" "}
          <br className="hidden sm:block" />
          and Software Engineering
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="#portfolio"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="min-w-[170px] rounded-xl bg-gradient-to-r from-[rgb(var(--p1))] to-[rgb(var(--p2))] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(91,95,230,.28)] transition"
          >
            View My Work
          </motion.a>

          <motion.a
            href="/cv.pdf"
            download
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="min-w-[170px] rounded-xl border border-black/20 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-black/5"
          >
            Download CV
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="min-w-[170px] rounded-xl border border-black/20 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-black/5"
          >
            Get in Touch
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          {[
            { Icon: Github, label: "GitHub", href: "https://github.com/Raka444" },
            { Icon: Linkedin, label: "LinkedIn", href: "#" },
            { Icon: Instagram, label: "Instagram", href: "#" },
          ].map(({ Icon, label, href }, index) => (
            <motion.a
              key={label}
              href={href}
              aria-label={label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
              whileHover={{ scale: 1.15, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white shadow-[0_12px_20px_rgba(15,23,42,.08)] transition"
            >
              <Icon className="h-5 w-5 text-slate-900" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}