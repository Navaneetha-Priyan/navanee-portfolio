"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-12 z-10 bg-[#0a0a14] overflow-hidden border-t border-white/[0.02]">
      {/* Subtle Glowing Top Divider */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <p className="text-xs text-slate-500 font-mono tracking-widest leading-relaxed">
          &copy; 2026 Navaneetha Priyan K &middot; Built with{" "}
          <motion.a 
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ color: "#6366f1", scale: 1.05 }} 
            className="text-slate-400 hover:text-primary font-semibold cursor-pointer transition-all duration-200 inline-block"
          >
            Next.js
          </motion.a>{" "}
          &amp;{" "}
          <motion.a 
            href="https://tailwindcss.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ color: "#ec4899", scale: 1.05 }} 
            className="text-slate-400 hover:text-accent font-semibold cursor-pointer transition-all duration-200 inline-block"
          >
            Tailwind CSS
          </motion.a>
        </p>
      </div>
    </footer>
  );
}
