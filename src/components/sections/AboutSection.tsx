"use client";

import { motion, Variants } from "framer-motion";
import { aboutParagraphs, aboutStats } from "@/lib/data";
import React from "react";

export function AboutSection() {
  
  // Strict Framer Motion Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  } as const;

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 18 },
    },
  } as const;

  return (
    <section
      id="about"
      className="relative py-28 bg-[#0a0a14] selection:bg-primary/30"
    >
      <div className="container relative z-10 mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start"
        >
          
          {/* Left Column (60%): Biography Text */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 space-y-8"
          >
            <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] font-mono block">
              Identity &amp; Background
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading text-white leading-tight">
              Inside the Sandbox.
            </h2>
            <div className="space-y-6 text-slate-400 font-light leading-relaxed text-sm sm:text-base md:text-lg">
              {aboutParagraphs.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right Column (40%): Stacked Stat Counters */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 w-full flex flex-col border-t border-white/5"
          >
            {aboutStats.map((stat, index) => (
              <div
                key={index}
                className="py-6 border-b border-white/5 flex flex-col gap-2 group transition-all duration-300"
              >
                <span className="text-4xl sm:text-5xl font-extrabold font-heading text-primary group-hover:text-accent transition-colors duration-300">
                  {stat.number}
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

