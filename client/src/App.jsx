import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechBento from "./components/TechBento";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";

const App = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <div className="min-h-screen bg-white text-neutral-950 antialiased dark:bg-[#050505] dark:text-white">
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
      <main>
        <Hero />
        <TechBento />
        <Projects />
        <Timeline />
        <Contact />
      </main>
      <footer className="border-t border-neutral-200 py-8 dark:border-neutral-800">
        <div className="container-shell flex flex-col justify-between gap-3 text-sm text-neutral-500 md:flex-row">
          <p>© {new Date().getFullYear()} Om Gupta. All rights reserved.</p>
          <p>Built with React, Tailwind, Node.js, Express and MongoDB.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
