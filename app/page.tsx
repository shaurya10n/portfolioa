"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 sm:px-6 sm:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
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
