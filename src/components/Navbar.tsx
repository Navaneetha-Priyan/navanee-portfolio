"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Menu, X, ArrowRight, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Handle scroll trigger highlights (Scrollspy) & header shrinkage
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section Scrollspy Tracking logic
      const sections = navItems
        .map((item) => item.href.replace("#", ""))
        .filter(Boolean);

      let currentSection = "";
      const scrollPosition = window.scrollY + 180;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = `#${sectionId}`;
            break;
          }
        }
      }

      if (!currentSection && window.scrollY < 100) {
        setActiveSection("#");
      } else if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial invoke on load

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Strict Framer Motion Variants Definitions
  const headerVariants: Variants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    }
  } as const;

  const drawerVariants: Variants = {
    hidden: { x: "100%", opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1, 
      transition: { type: "spring", bounce: 0, duration: 0.45 } 
    },
    exit: { 
      x: "100%", 
      opacity: 0, 
      transition: { duration: 0.3, ease: "easeInOut" } 
    }
  } as const;

  const itemVariants: Variants = {
    hidden: { x: 30, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1, 
      transition: { type: "spring", stiffness: 120, damping: 15 } 
    }
  } as const;

  return (
    <>
      <motion.header
        variants={headerVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-400 ${
          isScrolled
            ? "py-3 bg-background/60 backdrop-blur-xl border-b border-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          
          {/* Logo brand signature - Replacing with "navanee.io" */}
          <a href="#" className="relative group flex items-center gap-1 z-50">
            <span className="text-xl sm:text-2xl font-bold font-heading tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent lowercase">
              navanee.io
            </span>
            <div className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
          </a>

          {/* Desktop Capsule-Style Scrollspy Navigation */}
          <nav className="hidden xl:flex items-center gap-1.5 bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-full backdrop-blur-md relative z-40">
            {navItems.map((item) => {
              const isActive = activeSection === item.href || (item.href === "#" && activeSection === "");
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`relative px-4.5 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-colors duration-300 ${
                    isActive ? "text-white font-semibold" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {/* Sliding capsule indicator background */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavTabCapsule"
                      className="absolute inset-0 bg-primary/25 border border-primary/40 rounded-full -z-10 shadow-[0_0_15px_rgba(124,106,239,0.2)]"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Direct CTA vectors & profiles */}
          <div className="hidden xl:flex items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              href="https://github.com/Navaneetha-Priyan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300"
              aria-label="GitHub Profile Access"
            >
              <Github className="w-5 h-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              href="https://www.linkedin.com/in/navaneetha-priyan-k-90a062294"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-300"
              aria-label="LinkedIn Profile Access"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
            
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Button
                asChild
                className="relative group bg-primary text-white hover:bg-primary/90 rounded-full px-6.5 h-10 font-bold shadow-[0_0_15px_rgba(124,106,239,0.35)] transition-all duration-300 border border-primary/40 text-xs tracking-wider uppercase cursor-pointer"
              >
                <a href="#contact">
                  Hire Me <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Hamburger Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="xl:hidden p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors z-50 cursor-pointer"
            aria-label="Toggle Mobile Menu Drawer"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.header>

      {/* Frosted Mobile Navigation Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Dark glass backdrop blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-background/80 backdrop-blur-md z-50 xl:hidden"
            />

            {/* Menu container */}
            <motion.div
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-background/95 border-l border-white/5 p-8 flex flex-col justify-between z-50 shadow-[0_0_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl xl:hidden"
            >
              <div className="flex flex-col">
                {/* Header row in mobile screen */}
                <div className="flex items-center justify-between mb-12">
                  <span className="text-2xl font-bold font-heading tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent lowercase">
                    navanee.io
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-355 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    aria-label="Close Mobile Menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Mobile staggered links matrix */}
                <nav className="flex flex-col gap-3">
                  {navItems.map((item, idx) => {
                    const isActive = activeSection === item.href || (item.href === "#" && activeSection === "");
                    return (
                      <motion.a
                        key={item.name}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: idx * 0.05 }}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`px-5 py-3.5 rounded-2xl text-base font-semibold tracking-wider uppercase transition-all border flex items-center justify-between group ${
                          isActive
                            ? "bg-primary/10 border-primary/30 text-white shadow-[0_0_15px_rgba(124,106,239,0.15)]"
                            : "border-transparent text-slate-400 hover:text-white hover:bg-white/5 hover:border-white/5"
                        }`}
                      >
                        <span>{item.name}</span>
                        <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300 text-primary" />
                      </motion.a>
                    );
                  })}
                </nav>
              </div>

              {/* Mobile CTA footer triggers */}
              <div className="flex flex-col gap-6 pt-8 border-t border-white/5">
                <div className="flex justify-center gap-4">
                  <motion.a
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    href="https://github.com/Navaneetha-Priyan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-2xl glass hover:bg-white/5 text-slate-350 hover:text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/5"
                  >
                    <Github className="w-4.5 h-4.5" /> GitHub
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    href="https://www.linkedin.com/in/navaneetha-priyan-k-90a062294"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-2xl glass hover:bg-white/5 text-slate-355 hover:text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/5"
                  >
                    <Linkedin className="w-4.5 h-4.5" /> LinkedIn
                  </motion.a>
                </div>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    onClick={() => setMobileMenuOpen(false)}
                    asChild
                    className="w-full py-6 rounded-2xl bg-primary text-white font-bold text-sm tracking-wider uppercase cursor-pointer border border-primary/50"
                  >
                    <a href="#contact">Hire Me</a>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
