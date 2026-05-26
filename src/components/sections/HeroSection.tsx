"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import React from "react";

export function HeroSection() {
  // Strict Framer Motion Variants for Premium Feel
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  } as const;

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 18 },
    },
  } as const;

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 90, damping: 16, delay: 0.3 },
    },
  } as const;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-[#06060f] pt-28 pb-16 selection:bg-primary/30 overflow-hidden"
    >
      {/* Premium Background Visual Elements (Constellation & Connected Navy mesh) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        
        {/* Subtle Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        
        {/* Soft Glowing Center Gradient Mesh */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent rounded-full blur-[130px]" />
        
        {/* Soft Glowing Visual Bridge Beam Between Text & Profile Image */}
        <div className="absolute top-[45%] left-[45%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-gradient-to-r from-blue-500/10 via-purple-500/15 to-indigo-500/10 rounded-full blur-[90px] mix-blend-screen animate-pulse duration-[7s]" />

        {/* Dynamic Glow Circles in corners */}
        <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[110px]" />
        <div className="absolute bottom-[15%] right-[5%] w-[350px] h-[350px] bg-accent/5 rounded-full blur-[120px]" />
        
        {/* Animated Curved Line / Orbit Path Connecting Left and Right Sides */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="orbit-beam-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.1" />
              <stop offset="35%" stopColor="#8b5cf6" stopOpacity="0.4" />
              <stop offset="65%" stopColor="#ec4899" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          <motion.path
            d="M 120 400 Q 500 200, 880 380"
            stroke="url(#orbit-beam-grad)"
            strokeWidth="1.75"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="6 14"
            animate={{
              strokeDashoffset: [0, -100]
            }}
            transition={{
              repeat: Infinity,
              duration: 14,
              ease: "linear"
            }}
          />

          <motion.path
            d="M 250 250 Q 550 480, 780 200"
            stroke="url(#orbit-beam-grad)"
            strokeWidth="1"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="4 10"
            animate={{
              strokeDashoffset: [0, 80]
            }}
            transition={{
              repeat: Infinity,
              duration: 18,
              ease: "linear"
            }}
          />

          {/* Connection glowing node circles */}
          <circle cx="120" cy="400" r="3" className="fill-blue-500/50" />
          <circle cx="120" cy="400" r="7" className="stroke-blue-500/20 stroke-1 fill-none animate-ping" />
          
          <circle cx="880" cy="380" r="3" className="fill-purple-500/50" />
          <circle cx="880" cy="380" r="7" className="stroke-purple-500/20 stroke-1 fill-none animate-ping" />
        </svg>
      </div>

      <div className="container relative z-10 mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        {/* Tighter responsive composition: Mobile stacks image ABOVE text */}
        <div className="flex flex-col items-center lg:flex-row gap-12 lg:gap-6 justify-between">
          
          {/* Right Column (Image Card): Render first on Mobile via order-1, pulled closer and vertically centered */}
          <div className="w-full lg:w-[42%] flex justify-center items-center order-1 lg:order-2 z-10">
            <motion.div
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="w-full max-w-[320px] aspect-[3/4] sm:max-w-[340px] rounded-[2.5rem] p-3 bg-white/[0.02] border border-white/5 shadow-2xl relative group overflow-hidden hover:border-purple-500/30 transition-colors duration-300 cursor-pointer"
            >
              {/* Soft neon glowing border blur effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-indigo-500/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10 pointer-events-none" />
              
              <div className="w-full h-full rounded-[2rem] overflow-hidden relative border border-white/10 select-none pointer-events-none bg-black/40">
                <img
                  src="/Navanee.jpeg"
                  alt="Navaneetha Priyan K"
                  className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.03] group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
                
                {/* Premium Glassmorphic card overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#06060f]/95 via-black/15 to-transparent flex flex-col justify-end p-6 text-left">
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-white leading-tight">
                    Navaneetha Priyan K
                  </h3>
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase font-mono bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 mt-2">
                    FULL STACK DEVELOPER
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Left Column (Typographic Core): Text side, order-2 on mobile */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 z-10"
          >
            {/* Upper label: FULL STACK DEVELOPER */}
            <motion.span
              variants={itemVariants}
              className="text-xs font-bold text-slate-500 uppercase tracking-[0.25em] mb-4 font-mono block"
            >
              FULL STACK DEVELOPER
            </motion.span>

            {/* Main Heading: Turning ideas into products people use */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] font-black tracking-tight mb-6 font-heading text-white leading-[1.1] md:leading-[1.08]"
            >
              Turning ideas <br />
              into <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
                products
              </span> <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400">
                people use.
              </span>
            </motion.h1>

            {/* Bio Description Tagline */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl text-slate-400 font-light leading-relaxed mb-8 text-sm sm:text-base md:text-lg"
            >
              CS &amp; Design undergrad at SKCET &middot; I build full-stack web apps &mdash; clean interfaces, solid backends, shipped code.
            </motion.p>

            {/* Premium CTA triggers with rounded glows */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 w-full sm:w-auto"
            >
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                <Button
                  asChild
                  size="lg"
                  className="relative bg-gradient-to-r from-primary to-accent hover:opacity-95 text-white rounded-full px-8 w-full sm:w-auto h-12 text-xs font-bold uppercase tracking-wider cursor-pointer border border-primary/20 shadow-[0_0_25px_rgba(124,106,239,0.4)] hover:shadow-[0_0_35px_rgba(124,106,239,0.55)] transition-all duration-300"
                >
                  <a href="#projects">
                    View Projects <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 bg-white/[0.02] border-white/10 hover:bg-white/5 hover:border-white/20 w-full sm:w-auto h-12 text-xs font-bold uppercase tracking-wider backdrop-blur-md transition-all duration-300 text-slate-200 cursor-pointer shadow-lg"
                >
                  <a href="#contact">Get in Touch</a>
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="rounded-full px-6 bg-transparent border border-white/5 hover:bg-white/[0.02] w-full sm:w-auto h-12 text-xs font-bold uppercase tracking-wider group text-slate-400 hover:text-white transition-all duration-300 cursor-pointer"
                >
                  <a href="/Final Last Resume.pdf" download="Navaneetha_Priyan_Resume.pdf">
                    <Download className="mr-2 w-4 h-4 group-hover:translate-y-[1px] transition-transform" /> Resume
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
