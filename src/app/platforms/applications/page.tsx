"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  Flame,
  Code2,
  Compass,
  Star,
  Zap,
  Cpu,
  Globe,
  Terminal,
} from "lucide-react";

interface Project {
  title: string;
  description: string;
  video?: string;
  image?: string;
  link: string;
  tag?: string;
}

const appProjects: Project[] = [
  {
    title: "HealthTrack Mobile",
    description: "A fitness and wellness app helping users track steps, calories, and daily activities with insights.",
    image: "https://res.cloudinary.com/dtlrp3fzu/image/upload/v1763594403/original-4788ae2ebc604984b82262c597d0373b_nekkxv.webp",
    link: "#",
    tag: "Health & Fitness"
  },
  {
    title: "Foodify",
    description: "A food ordering and restaurant discovery app for seamless browsing, ordering, and delivery.",
    image: "https://res.cloudinary.com/dtlrp3fzu/image/upload/v1763594403/e64a5091f8c490ce60ea9e1a6e162389_tbygpp.webp",
    link: "#",
    tag: "Food & Delivery"
  },
  {
    title: "EduVerse",
    description: "A modern e-learning platform offering courses, live classes, and student progress tracking.",
    image: "https://res.cloudinary.com/dtlrp3fzu/image/upload/v1763594404/online-learning-mobile-app-ui-kit-with-different-gui-layout-including-log-in-create-account-course-information-screen-vector_dkjgfr.jpg",
    link: "#",
    tag: "EdTech"
  },
  {
    title: "EventHub",
    description: "An all-in-one app for discovering, managing, and booking local and global events.",
    image: "https://res.cloudinary.com/dtlrp3fzu/image/upload/v1763594404/a6d5408b054a0b2e61bb8d010beac7bf_se8elu.jpg",
    link: "#",
    tag: "Events"
  },
  {
    title: "ShopEase",
    description: "An e-commerce app that delivers a smooth shopping experience with smart product recommendations.",
    image: "https://res.cloudinary.com/dtlrp3fzu/image/upload/v1763594403/original-a804252a9f6e48720934a444d60b1c52_fhjffe.webp",
    link: "#",
    tag: "E-Commerce"
  },
  {
    title: "TaskMate",
    description: "A productivity and task management app designed to help users plan, track, and achieve goals.",
    image: "https://res.cloudinary.com/dtlrp3fzu/image/upload/v1763594403/original-8d8335dca57f937f99e641efa90995fa_tvkyy4.webp",
    link: "#",
    tag: "Productivity"
  },
];

const techBadges = [
  { name: "Flutter & React Native", icon: Code2, desc: "Cross-Platform Mobile" },
  { name: "Node.js & GraphQL", icon: Terminal, desc: "Scalable Mobile APIs" },
  { name: "Cloud & Firebase", icon: Globe, desc: "Real-time Sync & Storage" },
  { name: "UI/UX & Animation", icon: Cpu, desc: "Fluid Touch Interactions" },
];

const mobileTechLogos = [
  { name: "Flutter", icon: "📱", color: "from-sky-500/20 to-blue-600/20 border-sky-400/40 text-sky-300" },
  { name: "React Native", icon: "⚛️", color: "from-cyan-500/20 to-blue-500/20 border-cyan-500/40 text-cyan-300" },
  { name: "Swift", icon: "🐦", color: "from-orange-500/20 to-amber-600/20 border-orange-500/40 text-orange-300" },
  { name: "Kotlin", icon: "🟣", color: "from-purple-500/20 to-indigo-600/20 border-purple-500/40 text-purple-300" },
  { name: "TypeScript", icon: "TS", color: "from-blue-600/20 to-indigo-600/20 border-blue-500/40 text-blue-300" },
  { name: "Firebase", icon: "🔥", color: "from-amber-500/20 to-orange-500/20 border-amber-500/40 text-amber-300" },
  { name: "Node.js", icon: "🟢", color: "from-emerald-500/20 to-green-500/20 border-emerald-500/40 text-emerald-300" },
  { name: "GraphQL", icon: "⬡", color: "from-pink-500/20 to-rose-500/20 border-pink-500/40 text-pink-300" },
  { name: "Docker", icon: "🐳", color: "from-blue-400/20 to-cyan-600/20 border-blue-400/40 text-blue-200" },
  { name: "Figma", icon: "🎯", color: "from-purple-500/20 to-pink-500/20 border-purple-500/40 text-purple-300" },
];

export default function Applications() {
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;
  const totalPages = Math.ceil(appProjects.length / projectsPerPage);
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = appProjects.slice(indexOfFirstProject, indexOfLastProject);

  const scrollToProjects = () => {
    document.getElementById("applications")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden bg-[var(--theme-literal-090402)]">
      
      {/* ===== IMMERSIVE AMBIENT DYNAMIC BACKGROUND ===== */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, var(--theme-literal-090402) 0%, var(--theme-literal-170702) 25%, var(--theme-literal-3b1103) 50%, var(--theme-literal-822703) 75%, var(--theme-primary-hover) 100%)",
          }}
        />

        {/* Honeycomb Pattern Mesh */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: "var(--theme-pattern-hexagon)",
            backgroundSize: "60px 60px",
            maskImage: "linear-gradient(to bottom, var(--theme-literal-rgba-0-0-0-0p9) 0%, var(--theme-overlay) 50%, var(--theme-literal-rgba-0-0-0-0) 85%)",
            WebkitMaskImage: "linear-gradient(to bottom, var(--theme-literal-rgba-0-0-0-0p9) 0%, var(--theme-overlay) 50%, var(--theme-literal-rgba-0-0-0-0) 85%)",
          }}
        />

        {/* Floating Pulsing Orbs */}
        <motion.div
          animate={{ x: [0, 90, -50, 0], y: [0, -90, 60, 0], scale: [1, 1.35, 0.85, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-5%] left-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-orange-500/35 via-amber-500/25 to-transparent blur-[150px]"
        />
        <motion.div
          animate={{ x: [0, -80, 60, 0], y: [0, 100, -70, 0], scale: [1, 1.25, 0.9, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[25%] right-[-10%] w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-amber-500/30 via-orange-600/20 to-transparent blur-[170px]"
        />
      </div>

      {/* ===== CONTENT CONTAINER ===== */}
      <div className="relative z-10">
        
        {/* ----- HERO SECTION ----- */}
        <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-center px-4 py-20 overflow-hidden">
          
          {/* Floating Interactive Badge Elements */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-28 left-[10%] hidden md:flex items-center gap-2 bg-stone-900/80 backdrop-blur-xl px-4 py-2.5 rounded-2xl border border-orange-500/40 shadow-2xl z-20 text-xs font-black text-orange-300"
          >
            <Zap size={14} className="text-orange-400" /> High Performance
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-36 right-[12%] hidden md:flex items-center gap-2 bg-stone-900/80 backdrop-blur-xl px-4 py-2.5 rounded-2xl border border-orange-500/40 shadow-2xl z-20 text-xs font-black text-amber-300"
          >
            <Star size={14} className="text-amber-400" /> Lovable Design
          </motion.div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[650px] h-[400px] bg-orange-600/15 blur-[140px] rounded-full -z-10" />
          </div>

          <div className="max-w-5xl mx-auto space-y-8 relative z-10">
            
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2.5 px-6 py-2.5 text-xs sm:text-sm font-black tracking-widest text-amber-200 uppercase bg-stone-900/90 backdrop-blur-2xl border border-orange-500/50 rounded-full shadow-[0_12px_30px_var(--theme-literal-rgba-249-115-22-0p4)] cursor-default"
            >
              <Sparkles className="w-4 h-4 text-orange-400 animate-spin" />
              Elite Mobile Ecosystem
            </motion.div>

            {/* Massive Heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
                <motion.span
                  className="text-5xl md:text-7xl lg:text-8xl inline-block drop-shadow-2xl"
                  animate={{ y: [0, -16, 0], rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  📱
                </motion.span>
                <h1 className="text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white drop-shadow-[0_10px_0_var(--theme-literal-rgba-154-52-18-0p6)]">
                  App <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 via-amber-300 to-yellow-400 drop-shadow-[0_0_50px_var(--theme-literal-rgba-251-191-36-0p7)]">Ecosystem</span>
                </h1>
              </div>
            </motion.div>

            {/* Description Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative bg-stone-900/80 backdrop-blur-3xl p-8 sm:p-10 rounded-[3rem] border border-orange-500/40 shadow-[0_25px_60px_var(--theme-literal-rgba-0-0-0-0p6)] max-w-3xl mx-auto"
            >
              <p className="text-lg md:text-2xl text-stone-200 font-bold leading-relaxed">
                We craft intuitive, high-performance mobile experiences that bridge the gap between imagination and reality.
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.button
                onClick={scrollToProjects}
                whileHover={{ scale: 1.06, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-stone-950 font-black text-lg md:text-xl shadow-[0_20px_50px_var(--theme-literal-rgba-249-115-22-0p5)] transition-all duration-300 cursor-pointer border border-orange-300/60"
                style={{
                  background: "linear-gradient(90deg, var(--theme-literal-f6ad55) 0%, var(--theme-primary) 50%, var(--theme-primary-hover) 100%)",
                }}
              >
                Explore Apps
                <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1.5" />
              </motion.button>
            </motion.div>

          </div>
        </section>

        {/* ----- TECH STACK EXPERTISE SHOWCASE SECTION ----- */}
        <section className="w-full py-16 px-4 sm:px-8 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {techBadges.map((tech, idx) => {
                const IconComponent = tech.icon;
                return (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="flex items-center gap-4 p-6 rounded-3xl bg-stone-900/70 backdrop-blur-2xl border border-orange-500/30 shadow-[0_15px_35px_var(--theme-overlay)]"
                  >
                    <div className="p-3.5 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/40 text-orange-400">
                      <IconComponent size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-black text-base">{tech.name}</h4>
                      <p className="text-stone-400 text-xs font-semibold">{tech.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ----- AWESOME INFINITE MOBILE TECH LOGOS SLIDER SECTION ----- */}
        <section className="w-full py-16 overflow-hidden relative z-10">
          <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
            <span className="text-orange-400 text-xs font-black uppercase tracking-widest bg-orange-950/80 px-4 py-2 rounded-full border border-orange-500/40 shadow-md">
              POWERED BY MOBILE TECH
            </span>
          </div>

          <div className="relative w-full flex overflow-x-hidden group">
            {/* Fade Out Edges */}
            <div className="absolute left-0 inset-y-0 w-32 bg-gradient-to-r from-[var(--theme-literal-090402)] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 inset-y-0 w-32 bg-gradient-to-l from-[var(--theme-literal-090402)] to-transparent z-10 pointer-events-none" />

            <motion.div
              className="flex gap-6 shrink-0 py-4 items-center"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            >
              {[...mobileTechLogos, ...mobileTechLogos].map((lang, idx) => (
                <div
                  key={`${lang.name}-${idx}`}
                  className={`flex items-center gap-3 px-6 py-4 rounded-3xl bg-gradient-to-br ${lang.color} backdrop-blur-2xl border shadow-[0_10px_30px_var(--theme-literal-rgba-0-0-0-0p4)] shrink-0 hover:scale-105 transition-transform duration-300 cursor-default`}
                >
                  <span className="text-2xl">{lang.icon}</span>
                  <span className="text-white font-black text-sm tracking-wide">{lang.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ----- APPLICATIONS GRID SECTION ----- */}
        <section id="applications" className="w-full py-20 px-4 sm:px-8 relative z-10">
          <div className="max-w-7xl mx-auto">
            
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-orange-400 text-xs font-black uppercase tracking-widest bg-orange-950/80 px-4 py-2 rounded-full border border-orange-500/40 shadow-md">
                  <Flame size={14} className="animate-bounce" /> Mobile Showcase
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight drop-shadow-md">
                  App Works
                </h2>
                <div className="h-2 w-32 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 rounded-full shadow-[0_0_15px_var(--theme-literal-rgba-249-115-22-0p8)]" />
              </div>

              <div className="px-5 py-3 rounded-2xl bg-stone-900/90 backdrop-blur-2xl border border-orange-500/40 shadow-2xl flex items-center gap-3">
                <Layers size={16} className="text-amber-400" />
                <p className="text-xs font-black text-amber-200 uppercase tracking-widest">
                  Showing <span className="text-white">{indexOfFirstProject + 1}-{Math.min(indexOfLastProject, appProjects.length)}</span> of {appProjects.length}
                </p>
              </div>
            </div>

            {/* Grid Items */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="wait">
                {currentProjects.map((project, index) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: index * 0.08, type: "spring" }}
                    whileHover={{ y: -12, scale: 1.02 }}
                    className="group relative bg-gradient-to-b from-stone-900/95 to-stone-950/95 backdrop-blur-2xl rounded-[3rem] overflow-hidden border border-orange-500/25 hover:border-orange-500/80 shadow-[0_20px_40px_var(--theme-literal-rgba-0-0-0-0p6)] hover:shadow-[0_30px_60px_var(--theme-literal-rgba-249-115-22-0p35)] transition-all duration-500 flex flex-col justify-between"
                  >
                    <div>
                      {/* Media Container */}
                      <div className="relative w-full aspect-video overflow-hidden bg-stone-950">
                        <img
                          src={project.image!}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent opacity-85" />
                        
                        {/* Tag Badge */}
                        <span className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-stone-900/95 backdrop-blur-xl text-[10px] font-black uppercase tracking-wider text-orange-300 shadow-xl border border-orange-500/40 flex items-center gap-1.5">
                          <Code2 size={11} className="text-orange-400" /> {project.tag || "Mobile App"}
                        </span>
                      </div>

                      {/* Content Container */}
                      <div className="p-8">
                        <h3 className="text-white font-black text-2xl leading-snug mb-3 group-hover:text-orange-400 transition-colors flex items-center justify-between">
                          {project.title}
                        </h3>
                        <p className="text-stone-300 text-sm leading-relaxed line-clamp-3 font-semibold">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    {/* Button Action */}
                    <div className="p-8 pt-0">
                      <motion.a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 text-white font-black text-xs uppercase tracking-widest shadow-[0_8px_20px_var(--theme-literal-rgba-249-115-22-0p4)] hover:shadow-[0_12px_25px_var(--theme-literal-rgba-249-115-22-0p7)] transition-all border border-orange-400/50 cursor-pointer"
                      >
                        Experience Demo <ExternalLink size={15} />
                      </motion.a>
                    </div>

                    {/* Bottom Glowing Border Effect */}
                    <div className="absolute bottom-0 left-6 right-6 h-1.5 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_12px_var(--theme-literal-rgba-249-115-22-0p8)]" />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Pagination Component */}
            <div className="mt-20 flex justify-center">
              <nav className="flex items-center gap-3 p-3 bg-stone-900/95 backdrop-blur-3xl rounded-[2.5rem] border border-orange-500/40 shadow-2xl">
                <button
                  onClick={() => { setCurrentPage(p => Math.max(p - 1, 1)); scrollToProjects(); }}
                  disabled={currentPage === 1}
                  className="p-3.5 rounded-2xl hover:bg-orange-500/25 disabled:opacity-25 transition-all text-orange-400 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="flex gap-2 px-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                    <button
                      key={num}
                      onClick={() => { setCurrentPage(num); scrollToProjects(); }}
                      className={`w-12 h-12 rounded-2xl text-xs font-black transition-all cursor-pointer ${
                        currentPage === num
                          ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/50 scale-110 border border-orange-300/60"
                          : "text-stone-300 hover:bg-orange-500/20 hover:text-white"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => { setCurrentPage(p => Math.min(p + 1, totalPages)); scrollToProjects(); }}
                  disabled={currentPage === totalPages}
                  className="p-3.5 rounded-2xl hover:bg-orange-500/25 disabled:opacity-25 transition-all text-orange-400 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight size={20} />
                </button>
              </nav>
            </div>

          </div>
        </section>

        {/* ----- CALL TO ACTION SECTION ----- */}
        <section className="relative z-10 w-full py-24 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-gradient-to-br from-stone-900/95 via-stone-950/95 to-stone-900/95 backdrop-blur-3xl p-12 sm:p-20 rounded-[4rem] border border-orange-500/50 shadow-[0_30px_70px_var(--theme-literal-rgba-0-0-0-0p8)] text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-10 opacity-15 rotate-12 pointer-events-none">
              <Compass size={220} className="text-orange-400" />
            </div>

            <div className="relative z-10 space-y-6">
              <span className="text-orange-400 text-xs font-black uppercase tracking-widest bg-orange-950/90 px-5 py-2 rounded-full border border-orange-500/40 inline-block shadow-md">
                COLLABORATE WITH US
              </span>
              <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight drop-shadow-sm">
                Ready to Build Something Amazing?
              </h2>
              <p className="text-stone-300 text-lg sm:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                Let's turn your mobile vision into an elite app that stands out on iOS & Android.
              </p>

              <div className="pt-6">
                <motion.button
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-3 px-12 py-5 rounded-2xl text-stone-950 font-black text-lg shadow-[0_20px_45px_var(--theme-literal-rgba-249-115-22-0p5)] transition-all cursor-pointer border border-orange-300/60"
                  style={{
                    background: "linear-gradient(90deg, var(--theme-literal-f6ad55) 0%, var(--theme-primary) 50%, var(--theme-primary-hover) 100%)",
                  }}
                >
                  Let's Talk <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </section>

        <div className="h-16" />
      </div>
    </main>
  );
}
