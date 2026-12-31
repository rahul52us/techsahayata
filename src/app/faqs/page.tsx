"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Globe,
  Mail,
  Laptop,
  Cpu,
  Wrench,
  Shield,
  Timer,
  Settings2,
  Layers,
  BarChart3,
  Building2,
  Sparkles,
  HelpCircle,
  Search,
  MessageCircle,
  Zap,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQ {
  question: string;
  answer: string;
  category: "General" | "Services" | "Technical" | "Pricing";
  icon: React.ReactNode;
}

const faqs: FAQ[] = [
  {
    question: "What is TechSahayata?",
    answer: "TechSahayata is a personal tech lab building modular SaaS platforms, web applications, AI-based automation tools, and workflow systems for modern operations.",
    category: "General",
    icon: <Globe className="w-6 h-6 text-amber-400" />,
  },
  {
    question: "What platforms and builds are showcased here?",
    answer: "The lab showcases full-stack software platforms and web builds across HRMS, School ERP, Gym & Dental management, Travel CRM, AI-based automation, RPA workflows, and modern Next.js web architecture.",
    category: "Services",
    icon: <Laptop className="w-6 h-6 text-amber-400" />,
  },
  {
    question: "Can I explore live walkthroughs of the platforms?",
    answer: "Yes. Every product page includes live preview links and architecture details so you can explore the workflows and UI firsthand.",
    category: "Services",
    icon: <Settings2 className="w-6 h-6 text-amber-400" />,
  },
  {
    question: "What industries do you serve?",
    answer: "We work across healthcare, manufacturing, retail, finance, education, logistics, and IT services. Our adaptable solutions fit any business domain that needs digital transformation or automation.",
    category: "General",
    icon: <Building2 className="w-6 h-6 text-amber-400" />,
  },
  {
    question: "How long does it take to develop a project?",
    answer: "Project timelines depend on complexity and scope. A basic website may take 2–4 weeks, while a mobile app or custom software may take 6–12 weeks or more. We always provide a clear timeline after requirement analysis and keep clients updated throughout development.",
    category: "Technical",
    icon: <Timer className="w-6 h-6 text-amber-400" />,
  },
  {
    question: "What technologies do you use?",
    answer: "The lab builds with modern technologies, including Frontend: React, Angular, Vue.js; Backend: Node.js, PHP (Laravel), Python, .NET, Java; Mobile: Flutter, React Native, Kotlin, Swift; Database: MySQL, PostgreSQL, MongoDB; and AI/RPA Tools: Python, UiPath, Power Automate, Automation Anywhere.",
    category: "Technical",
    icon: <Cpu className="w-6 h-6 text-amber-400" />,
  },
  {
    question: "Do you provide maintenance and support after project delivery?",
    answer: "Absolutely. We offer post-launch support, maintenance, and updates to ensure your application or website remains secure, efficient, and up to date.",
    category: "Services",
    icon: <Wrench className="w-6 h-6 text-amber-400" />,
  },
  {
    question: "Can you integrate AI or automation into existing systems?",
    answer: "Yes, AI and automation modules can be integrated into existing systems without disrupting core workflows — enhancing speed, accuracy, and visibility.",
    category: "Technical",
    icon: <Layers className="w-6 h-6 text-amber-400" />,
  },
  {
    question: "How do you ensure data privacy and security?",
    answer: "We follow strict data protection standards including encryption, secure servers, and role-based access controls. All projects comply with industry best practices to protect sensitive data.",
    category: "Technical",
    icon: <Shield className="w-6 h-6 text-amber-400" />,
  },
  {
    question: "What is your pricing model?",
    answer: "Each platform in the TechSahayata suite is showcased as an interactive build. Reach out via the Connect page to explore architecture details or live walkthroughs.",
    category: "Pricing",
    icon: <BarChart3 className="w-6 h-6 text-amber-400" />,
  },
  {
    question: "How can I get started with TechSahayata?",
    answer: "You can reach out via the Connect page or email: support@techsahayata.com to ask about any platform, share feedback, or request a live walkthrough.",
    category: "General",
    icon: <Mail className="w-6 h-6 text-amber-400" />,
  },
  {
    question: "Where is TechSahayata located?",
    answer: "TechSahayata is an independent personal tech lab based in Gwalior, MP, building and showcasing cloud-native SaaS platforms and web experiences.",
    category: "General",
    icon: <Globe className="w-6 h-6 text-amber-400" />,
  },
];

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const categories = ["All", "General", "Services", "Technical", "Pricing"];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="w-full min-h-screen bg-[var(--theme-background-deep)] text-amber-50 font-sans selection:bg-amber-400 selection:text-black overflow-hidden relative">
      {/* Dynamic Background Elements / Cartoon Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ rotate: 360, scale: [1, 1.2, 1] }} 
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[500px] h-[500px] bg-amber-500/20 rounded-full blur-[100px]"
        />
        <motion.div 
          animate={{ rotate: -360, scale: [1, 1.3, 1] }} 
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute top-[40%] -right-[5%] w-[450px] h-[450px] bg-yellow-500/20 rounded-full blur-[90px]"
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-12 py-24 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-400 text-amber-950 text-sm font-black mb-6 border-4 border-amber-200 shadow-[0_6px_0_var(--theme-literal-rgba-180-83-9-1)]"
          >
            <Sparkles size={18} className="animate-bounce" />
            <span>Got Questions? We've Got Answers</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight drop-shadow-[0_8px_0_var(--theme-literal-rgba-180-83-9-1)]"
          >
            Frequently Asked <span className="text-amber-400">Questions</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-amber-100/90 max-w-2xl mx-auto font-bold leading-relaxed mb-8"
          >
            Explore instant answers regarding our tech solutions, pricing models, development workflows, and custom services! ✨
          </motion.p>

          {/* Interactive Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-xl mx-auto relative mb-8"
          >
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-amber-500">
              <Search size={22} />
            </div>
            <input 
              type="text"
              placeholder="Search your question here (e.g., pricing, timeline...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-4 bg-[var(--theme-surface-dark)] border-4 border-amber-500/60 rounded-[2rem] focus:border-amber-400 focus:outline-none text-white font-bold text-base shadow-[0_8px_0_var(--theme-literal-rgba-180-83-9-0p7)] placeholder:text-amber-700 transition-all duration-300"
            />
          </motion.div>

          {/* Category Filter Pills */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-2xl font-black text-sm transition-all duration-300 border-2 ${
                  selectedCategory === category
                    ? "bg-amber-400 text-amber-950 border-amber-200 shadow-[0_4px_0_var(--theme-literal-rgba-180-83-9-1)] scale-105"
                    : "bg-[var(--theme-surface-dark)] text-amber-200 border-amber-900/60 hover:border-amber-400 hover:text-amber-400 shadow-[0_4px_0_var(--theme-literal-rgba-120-53-15-0p6)]"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>

        {/* FAQ List */}
        <div className="space-y-6">
          {filteredFaqs.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-[var(--theme-surface-dark)] rounded-[3rem] border-4 border-amber-500/60 shadow-[0_10px_0_var(--theme-literal-rgba-180-83-9-0p8)]"
            >
              <HelpCircle size={48} className="mx-auto text-amber-400 mb-4 animate-bounce" />
              <h3 className="text-2xl font-black text-white mb-2">No matching questions found</h3>
              <p className="text-amber-200/80 font-medium">Try searching with a different keyword or reach out directly to our support team.</p>
            </motion.div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const originalIndex = faqs.indexOf(faq);
              return (
                <motion.div
                  key={originalIndex}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-[var(--theme-surface-dark)] rounded-[2.5rem] shadow-[0_10px_0_var(--theme-literal-rgba-180-83-9-0p8)] border-4 border-amber-500/60 overflow-hidden hover:border-amber-400 transition-all duration-300"
                >
                  <button
                    className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-[var(--theme-surface-dark-hover)] transition duration-200"
                    onClick={() => toggleFAQ(originalIndex)}
                  >
                    <div className="flex items-center space-x-4 pr-4">
                      <div className="w-12 h-12 bg-amber-400 text-amber-950 rounded-2xl flex items-center justify-center shrink-0 shadow-[0_4px_0_var(--theme-literal-rgba-120-53-15-1)] border-2 border-amber-200">
                        {faq.icon}
                      </div>
                      <h3 className="text-lg md:text-xl font-black text-white">
                        {faq.question}
                      </h3>
                    </div>
                    <div className={`w-10 h-10 rounded-xl bg-[var(--theme-background-deep)] border-2 border-amber-900/60 flex items-center justify-center text-amber-400 transition-transform duration-300 shrink-0 ${
                      openIndex === originalIndex ? "rotate-180 bg-amber-400 text-amber-950 border-amber-200" : ""
                    }`}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {openIndex === originalIndex && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-8 pb-8 pt-2">
                          <div className="border-t-2 border-amber-900/40 pt-4 flex flex-col gap-3">
                            <span className="self-start px-3 py-1 bg-amber-500/10 text-amber-400 text-xs font-black uppercase rounded-full border border-amber-500/30">
                              Category: {faq.category}
                            </span>
                            <p className="text-amber-100/90 font-medium leading-relaxed text-base bg-[var(--theme-background-deep)] p-6 rounded-2xl border-2 border-amber-900/30">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Contact Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-br from-[var(--theme-surface-dark-hover)] to-[var(--theme-surface-dark)] rounded-[3rem] p-10 md:p-14 shadow-[0_16px_0_var(--theme-literal-rgba-180-83-9-0p8)] border-4 border-amber-400 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-amber-400/10 pointer-events-none">
              <Zap size={140} />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                Still have questions?
              </h2>
              <p className="text-amber-200/80 mb-8 max-w-xl mx-auto font-medium text-lg">
                Our expert tech lead and support staff are ready to guide you through your requirements. 🚀
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center">
                <Link
                  href="/connect"
                  className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-amber-950 px-8 py-4 rounded-2xl font-black text-lg transition-all duration-300 shadow-[0_6px_0_var(--theme-literal-rgba-180-83-9-1)] hover:-translate-y-0.5 border-2 border-amber-200"
                >
                  <Mail size={20} /> Contact Support
                </Link>
                <a
                  href="https://wa.me/918305487970"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 px-8 py-4 rounded-2xl font-black text-lg transition-all duration-300 shadow-[0_6px_0_var(--theme-literal-rgba-6-95-70-1)] hover:-translate-y-0.5 border-2 border-emerald-300"
                >
                  <MessageCircle size={20} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modern Bottom Cartoon Accent Strip */}
      <div className="relative h-4 w-full flex border-t-4 border-amber-900/60 z-10">
        <div className="h-full flex-1 bg-amber-400"></div>
        <div className="h-full flex-1 bg-amber-500"></div>
        <div className="h-full flex-1 bg-amber-600"></div>
        <div className="h-full flex-1 bg-amber-700"></div>
      </div>
    </main>
  );
}