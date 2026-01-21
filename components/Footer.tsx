"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Github, Instagram, Linkedin, Mail, MapPin, Heart, Rocket } from "lucide-react";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  // Scroll animation for rocket
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"]
  });
  
  const rocketY = useTransform(scrollYProgress, [0, 1], [200, -100]);
  const rocketRotate = useTransform(scrollYProgress, [0, 0.5, 1], [0, -10, 0]);
  const rocketOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    "Web Development",
    "UI/UX Design",
    "Mobile App Development",
    "Software Engineering",
  ];

  const socials = [
    { icon: Github, label: "GitHub", href: "https://github.com/Raka444" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
  ];

  return (
    <footer ref={ref} className="relative mt-20 overflow-hidden bg-gradient-to-br from-[#0b1220] via-[#1a1f35] to-[#0b1220] pt-16 pb-8 text-white/90">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-violet-500/20 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-purple-500/20 blur-[100px]" />
      </div>

      {/* Flying Rocket Animation */}
      <motion.div
        className="absolute right-10 pointer-events-none z-20"
        style={{ 
          y: rocketY,
          rotate: rocketRotate,
          opacity: rocketOpacity
        }}
      >
        <motion.div
          animate={{ 
            y: [0, -10, 0],
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative"
        >
          <Rocket className="h-16 w-16 text-violet-400 drop-shadow-[0_0_15px_rgba(139,92,246,0.6)]" />
          
          {/* Rocket Fire Trail */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.6, 0.8, 0.6]
            }}
            transition={{ 
              duration: 0.5, 
              repeat: Infinity,
            }}
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-8 w-6 bg-gradient-to-b from-orange-400 via-red-400 to-transparent rounded-full blur-sm"
          />
          
          {/* Sparkles */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, 20],
                opacity: [1, 0],
                scale: [1, 0.5]
              }}
              transition={{ 
                duration: 1, 
                repeat: Infinity,
                delay: i * 0.3,
              }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 h-2 w-2 bg-yellow-300 rounded-full"
              style={{ left: `${50 + (i - 1) * 20}%` }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Back to Top Button with Rocket */}
      <motion.a
        href="#home"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        className="absolute top-8 right-8 z-30 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-r from-violet-500 to-purple-500 shadow-[0_10px_30px_rgba(139,92,246,0.4)] hover:shadow-[0_10px_40px_rgba(139,92,246,0.6)] transition-all"
      >
        <Rocket className="h-6 w-6 text-white" />
      </motion.a>

      <div className="container-max relative z-10">
        {/* Main Footer Content */}
        <div className="grid gap-10 md:grid-cols-4 pb-10 border-b border-white/10">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <motion.div
              className="text-[32px] font-extrabold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              Portfolio
            </motion.div>
            <p className="mt-4 text-sm text-white/60 leading-relaxed">
              Creating innovative digital solutions with passion and creativity.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socials.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-violet-500/20 hover:border-violet-400/50 transition-all"
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="mb-4 font-bold text-white text-lg">Quick Links</div>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                  whileHover={{ x: 5 }}
                  className="block text-sm text-white/70 hover:text-violet-400 transition-colors"
                >
                  → {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="mb-4 font-bold text-white text-lg">Services</div>
            <div className="space-y-3">
              {services.map((service, index) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                  className="flex items-center gap-2 text-sm text-white/70"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                  {service}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="mb-4 font-bold text-white text-lg">Contact Info</div>
            <div className="space-y-4">
              <motion.a
                href="mailto:yourname@email.com"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: 0.5 }}
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 text-sm text-white/70 hover:text-violet-400 transition-colors"
              >
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-white/10">
                  <Mail className="h-4 w-4" />
                </div>
                rakaadrian707@gmail.com
              </motion.a>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: 0.6 }}
                className="flex items-center gap-3 text-sm text-white/70"
              >
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-white/10">
                  <MapPin className="h-4 w-4" />
                </div>
                Jakarta, Indonesia
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50"
        >
          <div className="flex items-center gap-2">
            <span>© 2025 Raka Adrian Hartono. All rights reserved.</span>
          </div>

          <motion.div
            className="flex items-center gap-1"
            whileHover={{ scale: 1.05 }}
          >
            <span>Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
            >
              <Heart className="h-4 w-4 text-red-400 fill-red-400" />
            </motion.div>
            <span>By Raka</span>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}