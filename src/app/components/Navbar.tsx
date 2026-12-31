"use client";

import { PRODUCT_PORTFOLIO } from "@/app/platforms/productsData";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  Compass,
  Globe,
  Home,
  Info,
  Layers,
  Menu,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FC, useEffect, useMemo, useRef, useState } from "react";

const QUICK_PAGES = [
  { name: "Websites Showcase", subtitle: "Interactive web & UI projects", href: "/platforms/websites" },
  { name: "All Platforms", subtitle: "Explore full software showcase", href: "/platforms" },
  { name: "Interactive Sandbox", subtitle: "Explore live system previews", href: "/connect" },
  { name: "About TechSahayata", subtitle: "Lab overview & architecture", href: "/about" },
  { name: "Connect", subtitle: "Quick chat & notes", href: "/connect" },
];

const Navbar: FC = () => {
  const [isCompanyOpen, setCompanyOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchScope, setSearchScope] = useState<"all" | "Platform" | "Page">("all");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const pathname = usePathname();
  const router = useRouter();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });
  const isWebsitesActive = pathname.startsWith("/platforms/websites");
  const isProductsActive =
    pathname.startsWith("/platforms") && !isWebsitesActive;

  const companyTimer = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setCompanyOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setCompanyOpen(false);
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    } else {
      setQuery("");
    }
  }, [isSearchOpen]);

  const { allPlatformsCount, allPagesCount, searchResults } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const activePlatforms = PRODUCT_PORTFOLIO.filter(
      (p) => p.slug !== "vendorflow"
    );
    const productHits = activePlatforms
      .filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .map((p) => ({
        name: p.name,
        subtitle: p.subtitle,
        description: p.description,
        highlights: p.features.slice(0, 3),
        href: p.route,
        tag: p.category,
        kind: "Platform" as const,
        accent: p.accentGradient,
      }));

    const pageHits = QUICK_PAGES.filter(
      (pg) =>
        !q ||
        pg.name.toLowerCase().includes(q) ||
        pg.subtitle.toLowerCase().includes(q)
    ).map((pg) => ({
      name: pg.name,
      subtitle: pg.subtitle,
      description: pg.subtitle,
      highlights: [] as string[],
      href: pg.href,
      tag: "Page",
      kind: "Page" as const,
      accent: "from-cyan-500 to-blue-600",
    }));

    const combined = [
      ...(searchScope === "Page" ? [] : productHits),
      ...(searchScope === "Platform" ? [] : pageHits),
    ];
    return {
      allPlatformsCount: activePlatforms.length,
      allPagesCount: QUICK_PAGES.length,
      searchResults: combined.slice(0, 9),
    };
  }, [query, searchScope]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, searchScope, isSearchOpen]);

  const handleMouseEnter = () => {
    if (companyTimer.current) clearTimeout(companyTimer.current);
    setCompanyOpen(true);
  };

  const handleMouseLeave = () => {
    companyTimer.current = setTimeout(() => setCompanyOpen(false), 150);
  };

  const toggleMobileSection = (section: string) => {
    setMobileExpanded((prev) => (prev === section ? null : section));
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Platforms", href: "/platforms" },
    { name: "Websites", href: "/platforms/websites" },
  ];

  const companyLinks = [
    { name: "Interactive Sandbox", desc: "Live module previews", href: "/connect", dot: "#06b6d4" },
    { name: "Privacy Policy", desc: "Data & privacy notes", href: "/privacy", dot: "#10b981" },
    { name: "Terms & Notes", desc: "Usage guidelines", href: "/terms", dot: "#8b5cf6" },
  ];

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[120] h-[2.5px] origin-left bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-400"
      />
      <header className="pointer-events-none sticky top-3 z-[100] w-full px-3 sm:px-6">
        <div className="pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-slate-200/80 bg-white/85 px-3.5 shadow-[0_12px_36px_rgb(15,23,42,0.08)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-shadow hover:shadow-[0_14px_40px_rgb(79,70,229,0.1)] sm:px-5">
          {/* BRAND */}
          <Link
            href="/"
            className="group flex shrink-0 items-center"
            aria-label="TechSahayata Home"
          >
            <img
              src="/assets/techsahayata-logo.png"
              alt="TechSahayata — Your Partner in Technology"
              className="h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-11"
            />
          </Link>

          {/* DESKTOP NAV WITH SLIDING PILL */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active =
                link.href === "/platforms"
                  ? isProductsActive
                  : link.href === "/platforms/websites"
                    ? isWebsitesActive
                    : pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-slate-950 shadow-sm"
                    />
                  )}
                  {link.name}
                </Link>
              );
            })}

            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={isCompanyOpen}
                onClick={() => setCompanyOpen((prev) => !prev)}
                className="flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
              >
                Resources
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    isCompanyOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {isCompanyOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-[calc(100%+12px)] w-60 overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-1.5 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 backdrop-blur-xl"
                  >
                    {companyLinks.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="group flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-slate-50"
                      >
                        <span
                          className="h-2 w-2 shrink-0 rounded-full shadow-[0_0_6px_currentColor]"
                          style={{ backgroundColor: item.dot, color: item.dot }}
                        />
                        <div>
                          <span className="block text-xs font-semibold text-slate-800 group-hover:text-slate-950">
                            {item.name}
                          </span>
                          <span className="block text-[10px] text-slate-400">
                            {item.desc}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/connect"
              className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                pathname === "/connect"
                  ? "text-white"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              {pathname === "/connect" && (
                <motion.span
                  layoutId="navbar-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full bg-slate-950 shadow-sm"
                />
              )}
              Connect
            </Link>
          </nav>

          {/* DESKTOP SEARCH + CTA */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-50/90 px-3 py-1.5 text-xs font-medium text-slate-500 transition-all hover:border-indigo-300 hover:bg-white hover:text-slate-900"
            >
              <Search size={13} />
              <span>Search</span>
              <kbd className="rounded bg-white px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-slate-400 shadow-xs">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/platforms"
              className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-4 py-1.5 text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(79,70,229,0.55)] transition-all hover:brightness-110"
            >
              Explore Suite
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700"
            >
              <Search size={16} />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-50"
            >
              {isMobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0, y: -6 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="pointer-events-auto relative mx-auto mt-2.5 max-w-6xl overflow-hidden rounded-[26px] border border-slate-200/90 bg-white/95 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] ring-1 ring-slate-900/5 backdrop-blur-2xl lg:hidden"
            >
              {/* Top Gradient Accent */}
              <div
                aria-hidden
                className="h-[3px] w-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400"
              />

              <div className="space-y-1.5 p-3.5 sm:p-4">
                {[
                  { name: "Home", href: "/", icon: Home, accent: "text-indigo-600 bg-indigo-50" },
                  { name: "Platforms", href: "/platforms", icon: Layers, accent: "text-blue-600 bg-blue-50" },
                  { name: "Websites", href: "/platforms/websites", icon: Globe, accent: "text-cyan-600 bg-cyan-50" },
                  { name: "About", href: "/about", icon: Info, accent: "text-violet-600 bg-violet-50" },
                  { name: "Connect", href: "/connect", icon: MessageCircle, accent: "text-emerald-600 bg-emerald-50" },
                ].map((link) => {
                  const Icon = link.icon;
                  const active =
                    link.href === "/platforms"
                      ? isProductsActive
                      : link.href === "/platforms/websites"
                        ? isWebsitesActive
                        : pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`group flex min-h-11 items-center justify-between rounded-2xl px-3 py-2 text-sm font-semibold transition-all ${
                        active
                          ? "bg-slate-950 text-white shadow-sm"
                          : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-xl transition-colors ${
                            active
                              ? "bg-white/15 text-cyan-300"
                              : `${link.accent}`
                          }`}
                        >
                          <Icon size={15} />
                        </span>
                        {link.name}
                      </span>
                      {active ? (
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                      ) : (
                        <ArrowRight
                          size={14}
                          className="text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-500"
                        />
                      )}
                    </Link>
                  );
                })}

                {/* Resources Accordion */}
                <div className="overflow-hidden rounded-2xl border border-slate-200/75 bg-slate-50/60">
                  <button
                    type="button"
                    onClick={() => toggleMobileSection("company")}
                    className="flex min-h-11 w-full items-center justify-between px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-slate-950"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                        <Compass size={15} />
                      </span>
                      Resources
                    </span>
                    <ChevronDown
                      size={15}
                      className={`text-slate-400 transition-transform duration-200 ${
                        mobileExpanded === "company" ? "rotate-180 text-slate-700" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {mobileExpanded === "company" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="space-y-1 overflow-hidden border-t border-slate-200/70 bg-white/80 px-2.5 py-2"
                      >
                        {companyLinks.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between rounded-xl px-2.5 py-2 transition-colors hover:bg-slate-50"
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: item.dot }}
                              />
                              <div>
                                <div className="text-xs font-semibold text-slate-900">
                                  {item.name}
                                </div>
                                <div className="text-[11px] text-slate-500">
                                  {item.desc}
                                </div>
                              </div>
                            </div>
                            <ArrowUpRight size={13} className="text-slate-400" />
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Primary CTA */}
                <div className="pt-2">
                  <Link
                    href="/platforms"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,235,0.28)] transition-all hover:brightness-110 active:scale-[0.99]"
                  >
                    Explore Suite
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* CMD+K QUICK-JUMP SEARCH MODAL */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-[200] flex items-start justify-center bg-slate-900/35 px-4 pt-20 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -10 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[26px] border border-slate-200/90 bg-white/95 shadow-[0_32px_90px_-20px_rgba(15,23,42,0.3)] ring-1 ring-white/90 backdrop-blur-2xl"
            >
              {/* Soft Ambient Corner Aura */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-gradient-to-br from-indigo-400/20 via-blue-400/15 to-cyan-400/20 blur-3xl"
              />

              {/* Top Gradient Accent */}
              <div
                aria-hidden
                className="pointer-events-none relative z-10 h-[3px] w-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400"
              />

              {/* Clean Search Input */}
              <div className="relative z-10 flex items-center gap-3 px-5 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-sm">
                  <Search size={16} />
                </span>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setSelectedIndex((prev) =>
                        searchResults.length > 0
                          ? (prev + 1) % searchResults.length
                          : 0
                      );
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setSelectedIndex((prev) =>
                        searchResults.length > 0
                          ? (prev - 1 + searchResults.length) %
                            searchResults.length
                          : 0
                      );
                    } else if (
                      e.key === "Enter" &&
                      searchResults[selectedIndex]
                    ) {
                      e.preventDefault();
                      setSearchOpen(false);
                      router.push(searchResults[selectedIndex].href);
                    }
                  }}
                  placeholder="Search platforms, websites, or pages..."
                  className="w-full bg-transparent text-[15px] font-medium text-slate-950 outline-none placeholder:text-slate-400"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800"
                  >
                    <X size={13} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
                >
                  ESC
                </button>
              </div>

              {/* Clean Filter Tabs + Quick Chips Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-y border-slate-100 bg-slate-50/70 px-5 py-2.5">
                <div className="flex items-center gap-1 rounded-full border border-slate-200/80 bg-white p-0.5 shadow-2xs">
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "Platform", label: "Platforms" },
                      { id: "Page", label: "Pages" },
                    ] as const
                  ).map((tab) => {
                    const active = searchScope === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setSearchScope(tab.id);
                          if (tab.id === "all") setQuery("");
                        }}
                        className={`relative cursor-pointer rounded-full px-3.5 py-1 text-[11.5px] font-semibold transition-colors ${
                          active
                            ? "text-white"
                            : "text-slate-600 hover:text-slate-950"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="navbar-search-scope"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 shadow-2xs"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="hidden items-center gap-1.5 sm:flex">
                  {["HRMS", "Gym", "Websites", "Connect"].map((label) => {
                    const isChipActive =
                      query.trim().toLowerCase() === label.toLowerCase();
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => {
                          setSearchScope("all");
                          setQuery(isChipActive ? "" : label);
                        }}
                        className={`cursor-pointer rounded-full px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10.5px] font-medium transition-all ${
                          isChipActive
                            ? "bg-indigo-600 text-white shadow-2xs"
                            : "text-slate-500 hover:bg-white hover:text-indigo-700 hover:shadow-2xs"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Spacious Clean Results List */}
              <div className="max-h-[360px] space-y-1 overflow-y-auto p-3">
                {searchResults.length === 0 ? (
                  <div className="px-4 py-10 text-center">
                    <p className="text-sm font-semibold text-slate-700">
                      No matching platforms or pages found.
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try &ldquo;HRMS&rdquo;, &ldquo;Gym&rdquo;,
                      &ldquo;Websites&rdquo;, or &ldquo;Connect&rdquo;.
                    </p>
                  </div>
                ) : (
                  searchResults.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    const isPage = item.kind === "Page";
                    return (
                      <button
                        key={`${item.href}-${item.name}`}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={() => {
                          setSearchOpen(false);
                          router.push(item.href);
                        }}
                        className={`group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-all ${
                          isSelected
                            ? "bg-indigo-50/85 ring-1 ring-indigo-200/90"
                            : "hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all ${
                              isSelected
                                ? `bg-gradient-to-br ${item.accent} text-white shadow-xs`
                                : isPage
                                  ? "bg-cyan-50 text-cyan-600 ring-1 ring-cyan-200/70"
                                  : "bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200/70"
                            }`}
                          >
                            {isPage ? (
                              <Compass size={16} />
                            ) : (
                              <Layers size={16} />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`truncate text-sm font-bold ${
                                isSelected ? "text-indigo-950" : "text-slate-900"
                              }`}
                            >
                              {item.name}
                            </p>
                            <p className="truncate text-xs font-medium text-slate-500">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold ${
                              isSelected
                                ? "bg-white text-indigo-700 ring-1 ring-indigo-200/80"
                                : "bg-slate-100/80 text-slate-500"
                            }`}
                          >
                            {item.tag}
                          </span>
                          <ArrowRight
                            size={14}
                            className={`transition-all ${
                              isSelected
                                ? "translate-x-0.5 text-indigo-600 opacity-100"
                                : "text-slate-400 opacity-0 group-hover:opacity-100"
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Minimalist Footer */}
              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/75 px-5 py-2.5 font-[family-name:var(--font-mono)] text-[10px] font-medium text-slate-400">
                <div className="flex items-center gap-3">
                  <span>↑↓ Navigate</span>
                  <span>↵ Open</span>
                  <span>ESC Close</span>
                </div>
                <span className="font-semibold text-indigo-600">
                  {searchResults.length === 1
                    ? "1 result"
                    : `${searchResults.length} results`}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
