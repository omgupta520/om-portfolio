import { Github, Linkedin, Moon, Sun } from "lucide-react";
import { profile } from "../data/portfolio";

const navItems = [
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" }
];

const Navbar = ({ isDark, onToggleTheme }) => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-neutral-200/60 bg-white/70 backdrop-blur-xl dark:border-neutral-800/80 dark:bg-neutral-950/70">
      <nav className="container-shell flex h-16 items-center justify-between">
        <a href="#home" className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-white">
          Om Gupta
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-neutral-200 bg-white/80 p-1 dark:border-neutral-800 dark:bg-neutral-950 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-neutral-200 p-2 text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900" aria-label="GitHub">
            <Github size={17} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-neutral-200 p-2 text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <button onClick={onToggleTheme} className="rounded-full border border-neutral-200 p-2 text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900" aria-label="Toggle theme">
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
