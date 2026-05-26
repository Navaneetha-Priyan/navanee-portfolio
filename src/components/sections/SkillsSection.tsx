"use client";

import { motion, Variants } from "framer-motion";
import React from "react";

interface SkillItem {
  name: string;
  iconPath?: string;
  isFramerMotion?: boolean;
}

export function SkillsSection() {
  // Strict Framer Motion Animation Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.1,
      },
    },
  } as const;

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 18 },
    },
  } as const;

  const technologies: SkillItem[] = [
    { name: "Java", iconPath: "java/java-original.svg" },
    { name: "C++", iconPath: "cplusplus/cplusplus-original.svg" },
    { name: "Python", iconPath: "python/python-original.svg" },
    { name: "JavaScript", iconPath: "javascript/javascript-original.svg" },
    { name: "React.js", iconPath: "react/react-original.svg" },
    { name: "Next.js", iconPath: "nextjs/nextjs-original.svg" },
    { name: "Flutter", iconPath: "flutter/flutter-original.svg" },
    { name: "Spring Boot", iconPath: "spring/spring-original.svg" },
    { name: "FastAPI", iconPath: "fastapi/fastapi-original.svg" },
    { name: "MySQL", iconPath: "mysql/mysql-original.svg" },
    { name: "PostgreSQL", iconPath: "postgresql/postgresql-original.svg" },
    { name: "MongoDB", iconPath: "mongodb/mongodb-original.svg" },
  ];

  const tools: SkillItem[] = [
    { name: "Git", iconPath: "git/git-original.svg" },
    { name: "GitHub", iconPath: "github/github-original.svg" },
    { name: "Docker", iconPath: "docker/docker-original.svg" },
    { name: "Amazon Web Services", iconPath: "amazonwebservices/amazonwebservices-original-wordmark.svg" },
    { name: "Vercel", iconPath: "vercel/vercel-original.svg" },
    { name: "Linux", iconPath: "linux/linux-original.svg" },
    { name: "VS Code", iconPath: "vscode/vscode-original.svg" },
    { name: "Android Studio", iconPath: "androidstudio/androidstudio-original.svg" },
    { name: "Postman", iconPath: "postman/postman-original.svg" },
    { name: "Framer Motion", isFramerMotion: true },
    { name: "Figma", iconPath: "figma/figma-original.svg" },
    { name: "Blender", iconPath: "blender/blender-original.svg" },
  ];

  function renderIcon(skill: SkillItem) {
    if (skill.isFramerMotion) {
      return (
        <svg className="w-10 h-10 fill-purple-400 group-hover:scale-105 transition-transform duration-300" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <polygon points="2 2 22 2 12 12 22 22 2 22 12 12" />
        </svg>
      );
    }
    return (
      <img
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.iconPath}`}
        alt={skill.name}
        className={`w-10 h-10 object-contain filter brightness-90 hover:brightness-100 transition-all duration-300 group-hover:scale-105 ${
          skill.name.toLowerCase() === "github" || 
          skill.name.toLowerCase() === "next.js" || 
          skill.name.toLowerCase() === "vercel" ? "invert" : ""
        }`}
        loading="lazy"
      />
    );
  }

  return (
    <section
      id="skills"
      className="relative py-28 bg-[#0a0a14] selection:bg-primary/30 z-10 overflow-hidden"
    >
      {/* Premium Glowing Top Divider Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/15 to-transparent pointer-events-none" />

      {/* Subtle background glow mesh */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-10">
        <div className="absolute top-[20%] left-[15%] w-[450px] h-[450px] bg-gradient-to-br from-purple-500/5 via-indigo-500/5 to-transparent rounded-full blur-[130px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-gradient-to-br from-blue-500/5 via-primary/5 to-transparent rounded-full blur-[140px]" />
      </div>

      <div className="container relative z-10 mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading - Left-Aligned Structure matching About & Projects */}
        <div className="mb-20 max-w-2xl">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] font-mono block mb-4">
            Capabilities &amp; Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading text-white leading-tight">
            Technical Arsenal.
          </h2>
          <p className="text-slate-400 font-light leading-relaxed mt-4 text-sm sm:text-base">
            A curated stack of technologies, frameworks, and tools I use to design, build, and ship reliable software experiences.
          </p>
        </div>

        {/* Categories (Neat, clean grid layout separated strictly by Technologies & Tools) */}
        <div className="space-y-20">
          
          {/* Category 1: Technologies */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <h3 className="text-xs sm:text-sm font-bold font-heading text-slate-400 tracking-widest uppercase font-mono">
                Technologies
              </h3>
              <div className="h-[1px] flex-grow bg-white/5" />
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
            >
              {technologies.map((skill, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="group p-6 rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-purple-500/20 hover:shadow-[0_0_20px_rgba(124,106,239,0.05)] flex flex-col items-center justify-center text-center gap-4 aspect-square transition-all duration-300 cursor-default"
                >
                  <div className="w-10 h-10 flex items-center justify-center relative select-none pointer-events-none p-0.5 rounded-xl bg-white/[0.01] group-hover:bg-white/[0.03] transition-all duration-300">
                    {renderIcon(skill)}
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-slate-400 group-hover:text-white transition-colors duration-250 font-mono tracking-wide">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Category 2: Tools */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <h3 className="text-xs sm:text-sm font-bold font-heading text-slate-400 tracking-widest uppercase font-mono">
                Tools
              </h3>
              <div className="h-[1px] flex-grow bg-white/5" />
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
            >
              {tools.map((skill, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="group p-6 rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-purple-500/20 hover:shadow-[0_0_20px_rgba(124,106,239,0.05)] flex flex-col items-center justify-center text-center gap-4 aspect-square transition-all duration-300 cursor-default"
                >
                  <div className="w-10 h-10 flex items-center justify-center relative select-none pointer-events-none p-0.5 rounded-xl bg-white/[0.01] group-hover:bg-white/[0.03] transition-all duration-300">
                    {renderIcon(skill)}
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-slate-400 group-hover:text-white transition-colors duration-250 font-mono tracking-wide">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
