"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import About from "./components/About";
import Footer from "./components/Footer";
import { TABS, type TabId } from "./components/types";

function isTabId(value: string): value is TabId {
  return TABS.some((tab) => tab.id === value);
}

export default function Home() {
  const [tab, setTab] = useState<TabId>("home");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (isTabId(hash)) {
      setTab(hash);
    }
  }, []);

  const onChange = useCallback((next: TabId) => {
    setTab(next);
    window.history.replaceState(null, "", `#${next}`);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar active={tab} onChange={onChange} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-normal py-loose sm:px-relaxed sm:py-section">
        <AnimatePresence mode="wait">
          {/* Opacity only — an editorial page shouldn't slide. */}
          <motion.div
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.15, ease: "linear" }}
          >
            {tab === "home" && <Hero onNavigate={onChange} />}
            {tab === "projects" && <Projects />}
            {tab === "experience" && <Experience />}
            {tab === "about" && <About />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
