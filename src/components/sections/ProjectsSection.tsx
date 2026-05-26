"use client";

import { motion, Variants } from "framer-motion";
import { projectList } from "@/lib/data";
import { Github, ArrowUpRight } from "lucide-react";
import React from "react";

// Isometric SVG illustrations mapped to projects (neon dark cyber theme)
function ChatbotTicketingIllustration() {
  return (
    <svg className="w-full h-full max-h-[140px] sm:max-h-[160px]" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 150 L200 75 L350 150 L200 225 Z" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" strokeDasharray="4 4" />
      <path d="M50 180 L200 105 L350 180" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" strokeDasharray="4 4" />
      
      {/* Floating Chat Screen Card */}
      <g transform="translate(125, 45)">
        <path d="M0 40 L80 0 L150 35 L70 75 Z" fill="#121225" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        <path d="M0 40 L0 100 L70 135 L70 75 Z" fill="#0f0f1c" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        <path d="M70 75 L70 135 L150 95 L150 35 Z" fill="#16162a" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        
        {/* Green top section indicator */}
        <path d="M8 36 L70 5 L135 37 L73 68 Z" fill="rgba(34, 197, 94, 0.1)" stroke="rgba(34, 197, 94, 0.3)" strokeWidth="1" />
        <circle cx="25" cy="30" r="3.5" fill="#22c55e" />
        <path d="M35 30 L70 13" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
        
        {/* Chat message bars */}
        <path d="M15 65 L45 50 L55 55 L25 70 Z" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
        <path d="M40 90 L100 60 L110 65 L50 95 Z" fill="rgba(34, 197, 94, 0.15)" stroke="rgba(34, 197, 94, 0.3)" strokeWidth="1" />
      </g>
      
      {/* Seat booking grid chart */}
      <g transform="translate(60, 140)">
        <path d="M0 25 L50 0 L90 20 L40 45 Z" fill="#121225" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        <path d="M0 25 L0 35 L40 55 L40 45 Z" fill="#0f0f1c" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        <path d="M40 45 L40 55 L90 30 L90 20 Z" fill="#16162a" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        {/* Highlighted seats */}
        <circle cx="25" cy="18" r="2.5" fill="#22c55e" />
        <circle cx="45" cy="20" r="2.5" fill="#22c55e" />
        <circle cx="65" cy="22" r="2.5" fill="rgba(255, 255, 255, 0.2)" />
      </g>
    </svg>
  );
}

function LivestockHealthIllustration() {
  return (
    <svg className="w-full h-full max-h-[140px] sm:max-h-[160px]" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 150 L200 75 L350 150 L200 225 Z" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" strokeDasharray="4 4" />
      <path d="M50 120 L200 45 L350 120" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" strokeDasharray="4 4" />

      {/* Central Prediction Dashboard Platform */}
      <g transform="translate(125, 75)">
        <path d="M0 30 L75 0 L150 30 L75 60 Z" fill="#121225" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1" />
        <path d="M0 30 L0 42 L75 72 L75 60 Z" fill="#0f0f1c" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1" />
        <path d="M75 60 L75 72 L150 42 L150 30 Z" fill="#16162a" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1" />
        
        <path d="M15 15 L75 -10 L135 15 L75 40 Z" fill="#121225" stroke="#22c55e" strokeWidth="1.5" />
        
        <circle cx="75" cy="15" r="8" fill="rgba(34, 197, 94, 0.1)" stroke="#22c55e" strokeWidth="1.5" />
        <path d="M72 15 L78 15" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
        <path d="M75 12 L75 18" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
      </g>
      
      {/* Surrounding Node metrics */}
      <g transform="translate(60, 60)">
        <path d="M0 15 L35 0 L55 10 L20 25 Z" fill="#121225" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
        <line x1="25" y1="12" x2="110" y2="50" stroke="#22c55e" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="27" cy="12" r="3" fill="#22c55e" />
      </g>
      <g transform="translate(260, 140)">
        <path d="M0 15 L35 0 L55 10 L20 25 Z" fill="#121225" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
        <line x1="25" y1="12" x2="-60" y2="-20" stroke="#22c55e" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="27" cy="12" r="3" fill="#22c55e" />
      </g>
    </svg>
  );
}

function CRMECommerceIllustration() {
  return (
    <svg className="w-full h-full max-h-[140px] sm:max-h-[160px]" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 150 L200 75 L350 150 L200 225 Z" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" strokeDasharray="4 4" />
      <path d="M50 180 L200 105 L350 180" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" strokeDasharray="4 4" />

      {/* Main CRM sales database board */}
      <g transform="translate(130, 50)">
        <path d="M0 40 L80 0 L140 30 L60 70 Z" fill="#121225" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        <path d="M0 40 L0 95 L60 125 L60 70 Z" fill="#0f0f1c" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        <path d="M60 70 L60 125 L140 95 L140 30 Z" fill="#16162a" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        
        <ellipse cx="70" cy="35" rx="20" ry="10" fill="rgba(34, 197, 94, 0.1)" stroke="#22c55e" strokeWidth="1.5" />
        
        {/* Sales metric column blocks */}
        <path d="M20 50 L35 42 L35 62 L20 70 Z" fill="rgba(255, 255, 255, 0.05)" />
        <path d="M20 50 L20 35 L35 27 L35 42 Z" fill="#86efac" />
        
        <path d="M45 62 L60 54 L60 74 L45 82 Z" fill="rgba(255, 255, 255, 0.05)" />
        <path d="M45 62 L45 42 L60 34 L60 54 Z" fill="#22c55e" />
      </g>
      
      {/* Floating cart graphic */}
      <g transform="translate(60, 130)">
        <path d="M0 20 L40 0 L70 15 L30 35 Z" fill="#121225" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
        <circle cx="35" cy="18" r="4" fill="#22c55e" />
      </g>
    </svg>
  );
}

function EventManagementIllustration() {
  return (
    <svg className="w-full h-full max-h-[140px] sm:max-h-[160px]" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 150 L200 75 L350 150 L200 225 Z" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" strokeDasharray="4 4" />
      <path d="M50 180 L200 105 L350 180" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" strokeDasharray="4 4" />
      
      {/* Floating Calendar Sheet */}
      <g transform="translate(130, 50)">
        <path d="M0 30 L60 0 L120 25 L60 55 Z" fill="#121225" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        <path d="M0 30 L0 80 L60 105 L60 55 Z" fill="#0f0f1c" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        <path d="M60 55 L60 105 L120 80 L120 25 Z" fill="#16162a" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        
        {/* Calendar header row */}
        <path d="M5 27 L60 0 L115 22 L60 50 Z" fill="rgba(239, 68, 68, 0.1)" stroke="rgba(239, 68, 68, 0.3)" strokeWidth="1" />
        <circle cx="35" cy="40" r="2.5" fill="#22c55e" />
        <circle cx="55" cy="45" r="2.5" fill="rgba(255, 255, 255, 0.2)" />
        <circle cx="75" cy="50" r="2.5" fill="#22c55e" />
      </g>
    </svg>
  );
}

function GroceryShopIllustration() {
  return (
    <svg className="w-full h-full max-h-[140px] sm:max-h-[160px]" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 150 L200 75 L350 150 L200 225 Z" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" strokeDasharray="4 4" />
      <path d="M50 180 L200 105 L350 180" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" strokeDasharray="4 4" />
      
      {/* Shopping store pipeline panels */}
      <g transform="translate(120, 50)">
        <path d="M0 40 L80 0 L140 30 L60 70 Z" fill="#121225" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        <path d="M0 40 L0 90 L60 120 L60 70 Z" fill="#0f0f1c" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        <path d="M60 70 L60 120 L140 90 L140 30 Z" fill="#16162a" stroke="rgba(124, 106, 239, 0.4)" strokeWidth="1.5" />
        
        {/* Shopping bag */}
        <path d="M40 45 L60 35 L80 45 L60 55 Z" fill="rgba(34, 197, 94, 0.15)" stroke="#22c55e" strokeWidth="1" />
        <line x1="30" y1="65" x2="60" y2="50" stroke="#cbd5e1" strokeWidth="2.5" />
        <line x1="40" y1="75" x2="80" y2="55" stroke="#22c55e" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

export function ProjectsSection() {
  // Strict Framer Motion Animation Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  } as const;

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  } as const;

  const illustrations = [
    <ChatbotTicketingIllustration key="chatbot" />,
    <LivestockHealthIllustration key="livestock" />,
    <CRMECommerceIllustration key="crm" />,
    <EventManagementIllustration key="event" />,
    <GroceryShopIllustration key="grocery" />,
  ];

  const badges = ["API & Web", "AI / ML", "Full Stack", "API / Backend", "Web App"];

  return (
    <section
      id="projects"
      className="relative py-28 bg-[#0a0a14] selection:bg-primary/30 z-10 overflow-hidden"
    >
      {/* Premium Glowing Top Divider Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/25 to-transparent pointer-events-none" />

      {/* Subtle Background Radial Gradient Glimmers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-10">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-transparent rounded-full blur-[130px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] bg-primary/5 rounded-full blur-[120px] opacity-70" />
      </div>

      <div className="container relative z-10 mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Heading aligned LEFT exactly like About / Skills */}
        <div className="mb-20 max-w-2xl">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] font-mono block mb-4">
            SELECTED WORK
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading text-white leading-tight">
            Featured Projects.
          </h2>
          <p className="text-slate-400 font-light leading-relaxed mt-4 text-sm sm:text-base">
            A collection of projects focused on full-stack development, APIs, scalable systems, and real-world problem solving.
          </p>
        </div>

        {/* Premium Dark Glassmorphic Card Grid (Desktop: 3, Tablet: 2, Mobile: 1) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projectList.map((project, index) => {
            const tags = project.techStack.split(" · ").map((t) => t.trim().toLowerCase());

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative flex flex-col h-full rounded-[2rem] bg-white/[0.02] border border-white/5 p-5 sm:p-6 hover:bg-white/[0.04] hover:border-purple-500/30 transition-all duration-300 shadow-2xl overflow-hidden"
              >
                {/* Soft gradient neon glow backdrop on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10 pointer-events-none" />

                {/* Top Blueprint Illustration (Exactly like before!) */}
                <div className="w-full h-36 sm:h-40 rounded-[1.2rem] bg-black/40 border border-white/5 relative overflow-hidden flex items-center justify-center p-4 group-hover:bg-black/60 group-hover:border-purple-500/10 transition-all duration-300 shadow-inner mb-5 select-none">
                  {/* Category Accent Badge inside the image box */}
                  <span className="absolute top-4 right-4 text-[9px] font-bold px-3 py-1.5 rounded-xl bg-primary/10 text-primary border border-primary/20 tracking-wider uppercase font-mono z-10">
                    {badges[index] || "Web"}
                  </span>
                  <span className="absolute bottom-4 right-4 text-xs font-mono text-slate-500 font-medium z-10">
                    {project.number}
                  </span>
                  
                  {illustrations[index]}
                </div>

                {/* Left-Aligned Title */}
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight mb-2 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description Text */}
                <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack Pills with animated scale/glow hover effects */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {tags.map((tag, tagIdx) => (
                    <motion.span
                      key={tagIdx}
                      whileHover={{ 
                        y: -2, 
                        scale: 1.05, 
                        backgroundColor: "rgba(124, 106, 239, 0.1)", 
                        borderColor: "rgba(124, 106, 239, 0.3)",
                        color: "#ffffff"
                      }}
                      className="text-[9px] font-semibold px-2.5 py-1 rounded bg-white/5 text-slate-350 border border-white/5 lowercase font-mono tracking-wide transition-all duration-200 cursor-default"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* Bottom: GitHub button ONLY (Sleek full-width wide button with glowing accents) */}
                <div className="pt-4 border-t border-white/5 mt-auto w-full">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/[0.03] hover:bg-gradient-to-r hover:from-primary/20 hover:to-accent/20 border border-white/5 hover:border-purple-500/30 text-slate-350 hover:text-white transition-all duration-300 font-semibold text-xs tracking-wider uppercase cursor-pointer group/btn"
                  >
                    <Github className="w-4 h-4 text-slate-400 group-hover/btn:text-white transition-colors duration-300" />
                    <span>View Repository</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-55 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all duration-300" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
