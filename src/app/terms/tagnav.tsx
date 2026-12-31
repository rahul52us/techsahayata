"use client";
import React, { useState, useEffect } from "react";

interface TagItem {
  label: string;
  target: string;
}

interface TagNavProps {
  items: TagItem[];
}

const TagNav: React.FC<TagNavProps> = ({ items }) => {
  const [activeTag, setActiveTag] = useState<string>("");

  // Scroll listener to highlight the active section
  useEffect(() => {
    const handleScroll = () => {
      // Offset slightly to account for fixed headers if any
      const scrollPos = window.scrollY + window.innerHeight / 3;

      for (let i = items.length - 1; i >= 0; i--) {
        const section = document.getElementById(items[i].target);
        if (section && section.offsetTop <= scrollPos) {
          setActiveTag(items[i].target);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initialize on load

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [items]);

  // Smooth scroll to section
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      // Scroll to section with a small offset for better visibility
      const offset = 80; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = section.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      setActiveTag(id);
    }
  };

  return (
    <nav className="flex flex-wrap justify-center gap-3 py-6">
      {items.map((item) => (
        <button
          key={item.target}
          onClick={() => scrollToSection(item.target)}
          className={`px-5 py-2.5 rounded-2xl text-sm md:text-base font-black transition-all duration-300 border-2 ${
            activeTag === item.target
              ? "bg-amber-400 text-amber-950 border-amber-200 shadow-[0_6px_0_var(--theme-literal-rgba-180-83-9-1)] scale-105 -translate-y-0.5"
              : "bg-[var(--theme-surface-dark)] text-amber-100/80 border-amber-900/60 hover:border-amber-400 hover:text-amber-400 hover:bg-[var(--theme-surface-dark-hover)] shadow-[0_4px_0_var(--theme-literal-rgba-120-53-15-0p6)]"
          }`}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
};

export default TagNav;