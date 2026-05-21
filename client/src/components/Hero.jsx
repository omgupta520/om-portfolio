import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "../data/portfolio";

const Hero = () => {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="absolute inset-x-0 top-0 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-neutral-100 blur-3xl dark:bg-neutral-900" />

      <div className="container-shell">
        <div className="max-w-5xl">
          <p className="section-label">Software Engineer · GenAI · Full Stack</p>

          <h1 className="mt-6 text-6xl font-medium leading-[0.9] tracking-[-0.06em] text-neutral-950 dark:text-white md:text-8xl lg:text-9xl">
            {profile.name}
          </h1>

          <h2 className="mt-8 max-w-4xl text-3xl font-medium tracking-tight text-neutral-700 dark:text-neutral-200 md:text-5xl">
            Building minimal, intelligent and scalable software experiences.
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-500 dark:text-neutral-400">
            {profile.bio}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:scale-[1.02] dark:bg-white dark:text-neutral-950">
              View Projects
            </a>
            <a href="#contact" className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900">
              Contact Me
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-neutral-300 p-3 text-neutral-800 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900">
              <Github size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-neutral-300 p-3 text-neutral-800 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900">
              <Linkedin size={18} />
            </a>
          </div>

          <div className="mt-20 flex items-center gap-2 border-t border-neutral-200 pt-6 text-sm text-neutral-500 dark:border-neutral-800">
            <ArrowUpRight size={16} />
            Available for software engineering, MERN, and GenAI projects.
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
