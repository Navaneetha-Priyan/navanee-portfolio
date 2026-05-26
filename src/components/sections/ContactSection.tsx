"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Check, Github, Linkedin, ArrowUpRight } from "lucide-react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("navaneethapriyan34@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 18 },
    },
  } as const;

  return (
    <section
      id="contact"
      className="relative py-28 bg-[#0a0a14] selection:bg-primary/30 z-10"
    >
      <div className="container relative z-10 mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="max-w-[480px] mx-auto text-center space-y-12"
        >
          {/* Section Heading */}
          <motion.div variants={itemVariants} className="space-y-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] font-mono block">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading text-white leading-tight">
              Let's connect.
            </h2>
            <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed">
              Have a question or want to work together? Feel free to reach out via email or phone.
            </p>
          </motion.div>

          {/* Direct Channels Column Card */}
          <motion.div
            variants={itemVariants}
            className="w-full text-left border-t border-b border-white/5 divide-y divide-white/5"
          >
            {/* Email Column */}
            <div className="py-6 flex items-center justify-between group">
              <a
                href="mailto:navaneethapriyan34@gmail.com"
                className="flex items-center gap-4 flex-grow cursor-pointer"
              >
                <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 text-slate-400 group-hover:text-primary transition-colors duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                    Email
                  </span>
                  <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors duration-300">
                    navaneethapriyan34@gmail.com
                  </span>
                </div>
              </a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={copyEmail}
                className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-slate-400 hover:text-white transition-all duration-300 cursor-pointer"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </motion.button>
            </div>

            {/* Phone Column */}
            <div className="py-6 flex items-center justify-between group">
              <a
                href="tel:6380010480"
                className="flex items-center gap-4 flex-grow cursor-pointer"
              >
                <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 text-slate-400 group-hover:text-primary transition-colors duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                    Phone
                  </span>
                  <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors duration-300">
                    +91 6380010480
                  </span>
                </div>
              </a>
            </div>

            {/* Location Column */}
            <div className="py-6 flex items-center justify-between group">
              <div className="flex items-center gap-4 flex-grow">
                <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 text-slate-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                    Location
                  </span>
                  <span className="text-sm font-medium text-slate-200">
                    Coimbatore, Tamil Nadu, IN
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-4"
          >
            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://github.com/Navaneetha-Priyan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-6 rounded-full bg-white/[0.02] border border-white/5 text-slate-350 hover:text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300 text-xs uppercase tracking-wider cursor-pointer"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </motion.a>

            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://www.linkedin.com/in/navaneetha-priyan-k-90a062294"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-6 rounded-full bg-white/[0.02] border border-white/5 text-slate-350 hover:text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300 text-xs uppercase tracking-wider cursor-pointer"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

