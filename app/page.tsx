"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  BookOpen,
  Quote,
  ChevronDown,
  Palette,
  Mountain,
  Mic,
  Share2,
  Flame,
  Tablet,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const APP_STORE_URL = "https://apps.apple.com/ca/app/chapterly/id6755092891";

/** Crisp, realistic iPhone hardware bezel wrapping raw app screenshots */
function IPhoneFrame({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[2.6rem] bg-stone-950 p-[9px] shadow-[0_28px_70px_rgba(0,0,0,0.22)] ring-1 ring-stone-700/60",
        className,
      )}
    >
      <div className="relative rounded-[2.1rem] overflow-hidden bg-white">
        <img src={src} alt={alt} className="w-full h-auto block select-none" />
      </div>
    </div>
  );
}

/** Crisp, realistic iPad Pro hardware bezel wrapping raw iPad screenshots */
function IPadFrame({
  src,
  alt,
  landscape = false,
  className,
}: {
  src: string;
  alt: string;
  landscape?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[2rem] bg-stone-900 p-[11px] shadow-[0_30px_80px_rgba(0,0,0,0.5)] ring-1 ring-white/15",
        landscape ? "max-w-[740px] w-full" : "max-w-[460px] w-full",
        className,
      )}
    >
      <div className="relative rounded-[1.35rem] overflow-hidden bg-stone-950">
        <img src={src} alt={alt} className="w-full h-auto block select-none" />
      </div>
    </div>
  );
}

const SHOWCASE_TABS = [
  {
    id: "home",
    label: "Home",
    icon: Sparkles,
    eyebrow: "DAILY READING HUB",
    title: "Pick up right where you left off.",
    description:
      "Jump straight into your active books, log pages in one tap, browse your Up Next shelf, and shuffle Daily Wisdom highlights.",
    image: "/v12/iphone-home.png",
    bullets: [
      "One-tap page logging & live streak badge",
      "Horizontal Up Next shelf with auto-generated covers",
      "Tap-to-shuffle Daily Wisdom quotes",
    ],
  },
  {
    id: "book",
    label: "Book Details",
    icon: BookOpen,
    eyebrow: "TRACK EVERY PAGE",
    title: "Your reading progress, visualized.",
    description:
      "See live completion percentage, target finish dates, 14-day & full-year activity charts, and tap the cover to open quotes in 3D.",
    image: "/v12/iphone-book-details.png",
    bullets: [
      "Theme-matched radiant hero & progress bar",
      "14-day daily bar graph + full-year heatmap toggle",
      "Slow-motion 3D book-opening quote flipbook",
    ],
  },
  {
    id: "quotes",
    label: "Quotes & Share",
    icon: Quote,
    eyebrow: "STICKY-NOTE WISDOM",
    title: "Capture and share quotes effortlessly.",
    description:
      "Save highlights on pastel sticky-note cards with page tags and voice dictation, then export branded Square or Portrait quote cards for X and Instagram.",
    image: "/v12/iphone-share.png",
    bullets: [
      "1-tap full quote reader & branded Post Card studio",
      "Filter highlights by book or search by page number",
      "Full Light & Dark Mode sticky-note palettes",
    ],
  },
  {
    id: "focus",
    label: "Focus Trek",
    icon: Mountain,
    eyebrow: "ABC TREK POMODORO",
    title: "Climb to Annapurna Base Camp as you read.",
    description:
      "Turn every deep reading session into a visual trek from Nayapul to the 4,130m summit, complete with a Teahouse Rest & Recharge break mode.",
    image: "/v12/iphone-focus.png",
    bullets: [
      "Glowing Himalayan trail with numbered camp markers",
      "15m, 30m, 45m & 60m quick session presets",
      "Teahouse Rest mode with animated battery recharge",
    ],
  },
  {
    id: "themes",
    label: "Themes",
    icon: Palette,
    eyebrow: "5 EDITORIAL PALETTES",
    title: "Designed for morning light and midnight reading.",
    description:
      "Switch between iOS 27, Warm Paper, Forest Calm, Indigo Ink, and Rose Editorial — each handcrafted for Light, Dark, and System modes.",
    image: "/v12/iphone-themes.png",
    bullets: [
      "5 curated palettes with Light, Dark & System modes",
      "Animated radiant theme transitions",
      "Synced across every tab, sheet, and sticky note",
    ],
  },
] as const;

const FEATURE_GRID = [
  {
    icon: Mountain,
    title: "ABC Trek Focus Timer",
    text: "Climb from Nayapul to Annapurna Base Camp as you read, with 15–60 min presets and a Teahouse Rest recharge mode.",
  },
  {
    icon: BookOpen,
    title: "3D Book-Opening Quotes",
    text: "Tap any book cover to open it in slow motion and turn through your saved highlights page by page.",
  },
  {
    icon: Share2,
    title: "Shareable Quote Cards",
    text: "Export crisp Square (1:1) or Portrait (4:5) quote cards with Chapterly branding for X and Instagram.",
  },
  {
    icon: Palette,
    title: "5 Themes & Dark Mode",
    text: "Switch between iOS 27, Warm Paper, Forest Calm, Indigo Ink, and Rose Editorial in Light or Dark Mode.",
  },
  {
    icon: Flame,
    title: "Reading Activity & Streaks",
    text: "Track your daily reading habit with a 14-day bar graph and a full-year consistency heatmap on every book.",
  },
  {
    icon: Mic,
    title: "Voice-to-Text Highlights",
    text: "Dictate passages and reflections hands-free while reading, then tag them to the exact book and page.",
  },
];

const FAQS = [
  {
    q: "Is Chapterly available on both iPhone and iPad?",
    a: "Yes! Chapterly 1.2 is a universal iPhone and iPad app with full portrait and landscape support, multi-column bookshelves, and spacious 3- and 4-column sticky-note boards on iPad.",
  },
  {
    q: "Is Chapterly free to use?",
    a: "Yes — download Chapterly for free on the App Store and start building your library, saving quotes, and climbing with the ABC Trek focus timer right away.",
  },
  {
    q: "Does my library sync across my iPhone and iPad?",
    a: "Yes. Sign in with your Chapterly account and your books, reading progress, highlights, and uploaded book covers stay synced across all your devices.",
  },
  {
    q: "Can I delete my account and data anytime?",
    a: "Absolutely. You can permanently delete your account and all associated books, quotes, and activity directly inside Profile → Delete Account.",
  },
];

function ScrollReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ChapterlyLanding() {
  const [activeTab, setActiveTab] = useState(0);
  const [ipadView, setIpadView] = useState<"portrait" | "landscape" | "focus">(
    "portrait",
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const centerY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const sideY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  const currentTab = SHOWCASE_TABS[activeTab];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 selection:bg-stone-900 selection:text-white overflow-x-hidden">
      {/* --- FLOATING NAVBAR --- */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between h-14 px-4 md:px-5 rounded-full bg-white/80 backdrop-blur-xl border border-stone-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/chapterly-logo.png"
              alt="Chapterly"
              className="w-8 h-8 rounded-lg object-cover shadow-sm"
            />
            <span className="font-bold tracking-tight text-base text-stone-900">
              Chapterly
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
            <a
              href="#showcase"
              className="hover:text-stone-900 transition-colors"
            >
              Features
            </a>
            <a href="#ipad" className="hover:text-stone-900 transition-colors">
              iPad
            </a>
            <a href="#faq" className="hover:text-stone-900 transition-colors">
              FAQ
            </a>
            <Link
              href="/privacy"
              className="hover:text-stone-900 transition-colors"
            >
              Privacy
            </Link>
          </nav>

          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 active:scale-95 transition-all"
          >
            Get Chapterly
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      <main>
        {/* --- HERO SECTION --- */}
        <section
          ref={heroRef}
          className="relative pt-32 md:pt-40 pb-20 md:pb-28 px-4 overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[760px] h-[440px] rounded-full bg-gradient-to-b from-amber-100/70 via-rose-100/40 to-transparent blur-3xl" />
          </div>

          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-stone-200/90 shadow-xs text-xs font-semibold text-stone-700 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Version 1.2 · Now on iPhone &amp; iPad
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.035em] leading-[1.05] text-stone-950 max-w-4xl mx-auto mb-6"
            >
              A reading sanctuary that feels like you.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-base sm:text-lg md:text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed mb-9"
            >
              Track your library, capture sticky-note quotes, climb the ABC Trek
              focus timer, and switch between 5 editorial themes on iPhone and
              iPad.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-16 md:mb-20"
            >
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-13 px-7 py-3.5 rounded-full bg-stone-950 text-white font-semibold text-base shadow-[0_12px_30px_rgba(0,0,0,0.16)] hover:bg-stone-800 hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <img
                  src="/apple.png"
                  alt=""
                  className="w-5 h-5 object-contain"
                />
                Download on the App Store
              </a>
              <a
                href="#showcase"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-13 px-7 py-3.5 rounded-full bg-white text-stone-800 font-semibold text-base border border-stone-200 hover:bg-stone-50 active:scale-95 transition-all"
              >
                Explore v1.2
              </a>
            </motion.div>

            {/* HERO 3-DEVICE FAN (CLEAN REAL CSS IPHONE BEZELS) */}
            <div className="relative max-w-4xl mx-auto flex items-end justify-center pt-4">
              {/* Left iPhone — Sticky-Note Quotes */}
              <motion.div
                style={{ y: sideY }}
                initial={{ opacity: 0, x: 40, rotate: 0 }}
                animate={{ opacity: 1, x: 0, rotate: -7 }}
                transition={{
                  duration: 0.9,
                  delay: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="hidden sm:block w-[210px] md:w-[248px] -mr-8 mb-4 origin-bottom-right"
              >
                <IPhoneFrame
                  src="/v12/iphone-quotes.png"
                  alt="Chapterly Sticky-Note Quotes"
                />
              </motion.div>

              {/* Center iPhone — Home Dashboard */}
              <motion.div
                style={{ y: centerY }}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-20 w-[240px] sm:w-[258px] md:w-[290px]"
              >
                <IPhoneFrame
                  src="/v12/iphone-home.png"
                  alt="Chapterly Home Dashboard"
                />
              </motion.div>

              {/* Right iPhone — ABC Trek Focus Timer */}
              <motion.div
                style={{ y: sideY }}
                initial={{ opacity: 0, x: -40, rotate: 0 }}
                animate={{ opacity: 1, x: 0, rotate: 7 }}
                transition={{
                  duration: 0.9,
                  delay: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="hidden sm:block w-[210px] md:w-[248px] -ml-8 mb-4 origin-bottom-left"
              >
                <IPhoneFrame
                  src="/v12/iphone-focus.png"
                  alt="Chapterly ABC Trek Focus Timer"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- INTERACTIVE SHOWCASE TABS --- */}
        <section
          id="showcase"
          className="py-20 md:py-28 px-4 bg-white border-y border-stone-200/60"
        >
          <ScrollReveal className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-stone-400 mb-3">
                Crafted for Deep Readers
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-stone-950 mb-4">
                Every screen, thoughtfully designed.
              </h2>
              <p className="text-stone-600 text-base md:text-lg">
                Tap through Chapterly 1.2 to explore how your books, highlights,
                focus climbs, and themes work together.
              </p>
            </div>

            {/* Animated Segmented Pill */}
            <div className="flex justify-center mb-12">
              <div className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-full bg-stone-100 border border-stone-200/70">
                {SHOWCASE_TABS.map((tab, idx) => {
                  const Icon = tab.icon;
                  const active = idx === activeTab;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(idx)}
                      className={cn(
                        "relative flex items-center gap-2 px-4 md:px-5 py-2.5 rounded-full text-sm font-semibold transition-colors",
                        active
                          ? "text-stone-950"
                          : "text-stone-500 hover:text-stone-800",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="activeFeaturePill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-white shadow-sm border border-stone-200/80"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Split Showcase Card */}
            <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center rounded-[2.25rem] bg-[#FAF9F6] border border-stone-200/80 p-6 sm:p-10 md:p-12">
              <div className="flex justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.96 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="w-[235px] sm:w-[265px]"
                  >
                    <IPhoneFrame
                      src={currentTab.image}
                      alt={currentTab.title}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="text-left"
                >
                  <span className="inline-block text-xs font-bold tracking-[0.16em] uppercase text-stone-500 mb-3">
                    {currentTab.eyebrow}
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 mb-4">
                    {currentTab.title}
                  </h3>
                  <p className="text-stone-600 text-base md:text-lg leading-relaxed mb-7">
                    {currentTab.description}
                  </p>
                  <ul className="space-y-3">
                    {currentTab.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-sm md:text-base text-stone-700 font-medium"
                      >
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-stone-900 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </section>

        {/* --- DESIGNED FOR IPAD SECTION --- */}
        <section id="ipad" className="py-20 md:py-28 px-4">
          <ScrollReveal className="max-w-5xl mx-auto">
            <div className="rounded-[2.5rem] bg-stone-950 text-white p-7 sm:p-12 md:p-14 overflow-hidden relative shadow-2xl">
              <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl" />

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 relative z-10">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-stone-200 mb-4">
                    <Tablet className="w-3.5 h-3.5" />
                    Universal iPadOS Support
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
                    Designed for iPad, portrait &amp; landscape.
                  </h2>
                  <p className="text-stone-400 text-base md:text-lg">
                    Enjoy spacious multi-column bookshelves, 4-column sticky
                    notes, and immersive focus climbs that adapt smoothly as you
                    rotate.
                  </p>
                </div>

                {/* Orientation & View Switcher */}
                <div className="inline-flex p-1 rounded-full bg-white/10 border border-white/10 self-start md:self-auto">
                  {(
                    [
                      { id: "portrait", label: "Portrait" },
                      { id: "landscape", label: "Landscape" },
                      { id: "focus", label: "Focus Trek" },
                    ] as const
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setIpadView(mode.id)}
                      className={cn(
                        "px-4 py-2 rounded-full text-xs font-semibold transition-all",
                        ipadView === mode.id
                          ? "bg-white text-stone-950 shadow-sm"
                          : "text-stone-300 hover:text-white",
                      )}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={ipadView}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full flex justify-center"
                  >
                    <IPadFrame
                      src={
                        ipadView === "portrait"
                          ? "/v12/ipad-books.png"
                          : ipadView === "landscape"
                            ? "/v12/ipad-landscape-quotes.png"
                            : "/v12/ipad-focus.png"
                      }
                      alt={`Chapterly on iPad (${ipadView})`}
                      landscape={ipadView === "landscape"}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* --- FEATURE GRID --- */}
        <section className="py-16 md:py-24 px-4 bg-white border-y border-stone-200/60">
          <ScrollReveal className="max-w-5xl mx-auto">
            <div className="max-w-xl mb-12 md:mb-16">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-stone-400 mb-3">
                Everything Included
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-stone-950">
                Thoughtful tools for every chapter.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {FEATURE_GRID.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-5%" }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#F4F1EC] border border-stone-200/70 flex items-center justify-center shrink-0 text-stone-900">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-stone-950 mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-stone-600 text-sm md:text-base leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </ScrollReveal>
        </section>

        {/* --- FAQ --- */}
        <section id="faq" className="py-20 md:py-24 px-4">
          <ScrollReveal className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-stone-950">
                Common Questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-white border border-stone-200/80 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left font-semibold text-base md:text-lg text-stone-900 hover:bg-stone-50/70 transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-stone-400 shrink-0 transition-transform duration-300",
                          isOpen && "rotate-180 text-stone-900",
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 md:px-6 pb-6 text-stone-600 text-sm md:text-base leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-stone-950 text-white pt-20 pb-12 px-4 rounded-t-[2.5rem] mt-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-5">
              Start your next chapter.
            </h2>
            <p className="text-stone-400 text-base md:text-lg mb-9">
              Available now on iPhone and iPad. Free to download on the App
              Store.
            </p>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 h-14 px-8 rounded-full bg-white text-stone-950 font-bold text-base hover:bg-stone-200 active:scale-95 transition-all"
            >
              <img
                src="/apple-logo.png"
                alt=""
                className="w-5 h-5 object-contain"
              />
              Download on the App Store
            </a>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-stone-400">
            <div className="flex items-center gap-2.5">
              <img
                src="/chapterly-logo.png"
                alt="Chapterly"
                className="w-7 h-7 rounded-md object-cover"
              />
              <span className="font-bold text-white">Chapterly</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/privacy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms of Use
              </Link>
              <Link
                href="/support"
                className="hover:text-white transition-colors"
              >
                Support
              </Link>
              <a
                href="https://x.com/Chapterly_"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                X / Twitter
              </a>
            </div>

            <p>© {new Date().getFullYear()} Chapterly. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
