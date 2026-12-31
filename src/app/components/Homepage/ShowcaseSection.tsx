import React from 'react'
import SectionHeading from '../common/SectionHeading';
import { motion } from 'framer-motion';
interface ShowcaseItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  badgeText?: string;
}
const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "marketing",
    title: "Marketing & Sales Videos",
    description: "For ads, VSLs, product promos, and high-converting offers.",
    thumbnail:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "educational",
    title: "Educational & Tutorial Videos",
    description:
      "Make lessons visual, fun, and easy to understand for all ages.",
    thumbnail:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "documentary",
    title: "Documentary-Style Storytelling",
    description: "Accurate-world setting footage without traveling or filming.",
    thumbnail:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "small-business",
    title: "Small Business Promos",
    description:
      "Generate footage for restaurants, gyms, salons, real estate, events, and local advertising.",
    thumbnail:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "religious",
    title: "Religious & Faith-Based Media",
    description:
      "Create scripture-based animations, parables, sermon visuals, and faith-inspired stories.",
    thumbnail:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop",
  },
];

export default function ShowcaseSection() {
  return (
      <section className="relative w-full py-24 px-4 sm:px-6 lg:px-8 text-stone-900 border-t-4 border-amber-400 shadow-[0_-15px_40px_var(--theme-literal-rgba-251-191-36-0p15)]">
        {/* Subtle Decorative Glowing Orbs – light amber */}
        <div className="absolute -left-20 top-1/4 w-72 h-72 bg-amber-300/30 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -right-20 bottom-1/4 w-72 h-72 bg-amber-400/25 blur-3xl rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto space-y-16">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading
              title="Watch Real Videos"
              highlight="Generated"
              description="with ToonBee"
            />
          </motion.div>

          {/* Staggered Zigzag Showcase Grid */}
          <div className="space-y-12 md:space-y-16">
            {SHOWCASE_ITEMS.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`flex flex-col ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  } items-center justify-between gap-8 md:gap-12 bg-white/90 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border-3 border-amber-300 shadow-[0_10px_25px_var(--theme-literal-rgba-245-158-11-0p12)] hover:shadow-[0_0_30px_var(--theme-literal-rgba-250-204-21-0p4)] transition-all duration-300`}
                >
                  {/* Text Details */}
                  <div className="w-full md:w-1/2 space-y-3 text-left">
                    <div className="w-12 h-12 rounded-2xl bg-amber-400/30 text-amber-600 flex items-center justify-center font-black text-2xl border-2 border-amber-400 shadow-[0_0_15px_var(--theme-literal-rgba-251-191-36-0p5)]">
                      ⚡
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-gray-800 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base font-bold text-gray-600 leading-relaxed max-w-md">
                      {item.description}
                    </p>
                  </div>

                  {/* Video Visual Card */}
                  <div className="w-full md:w-1/2 flex justify-center">
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      className="relative w-full max-w-md bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 p-3 rounded-3xl shadow-[0_0_20px_var(--theme-literal-rgba-245-158-11-0p4)] border-3 border-amber-400 group cursor-pointer"
                    >
                      {/* Cartoon Sticker Badge Tag with Glow */}
                      <div className="absolute -top-3.5 right-6 bg-stone-950 text-amber-300 text-[11px] sm:text-xs font-black px-4 py-1 rounded-full shadow-[0_0_12px_var(--theme-literal-rgba-251-191-36-0p8)] border-2 border-amber-400 z-20 tracking-wider uppercase">
                        ✨ Made with ToonBee
                      </div>

                      {/* Video Player Box */}
                      <div className="relative aspect-video w-full bg-stone-950 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center border-2 border-amber-300/50">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500 ease-out"
                        />

                        {/* Overlay Play Button with Cartoon Glow */}
                        <div className="absolute inset-0 bg-stone-950/20 flex items-center justify-center group-hover:bg-stone-950/10 transition-colors">
                          <div className="bg-stone-950/90 text-amber-300 group-hover:bg-amber-400 group-hover:text-stone-950 transition-all font-black text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-[0_0_20px_var(--theme-literal-rgba-250-204-21-0p8)] border-2 border-amber-400 flex items-center gap-2">
                            <span className="text-xs animate-pulse">▶</span>
                            <span>Click to Play</span>
                          </div>
                        </div>

                        {/* Player Controls Mock */}
                        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent p-3 flex items-center justify-between text-white text-[11px] font-mono opacity-90">
                          <div className="flex items-center gap-2">
                            <span className="text-amber-400 font-bold">▶</span>
                            <div className="w-20 sm:w-28 h-1.5 bg-white/30 rounded-full overflow-hidden">
                              <div className="w-1/3 h-full bg-amber-400 rounded-full shadow-[0_0_8px_var(--theme-literal-facc15)]" />
                            </div>
                          </div>
                          <span className="bg-amber-500/30 text-amber-300 font-bold px-2 py-0.5 rounded border border-amber-400/50 text-[9px] shadow-[0_0_8px_var(--theme-literal-rgba-251-191-36-0p4)]">
                            HD
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
  )
}
