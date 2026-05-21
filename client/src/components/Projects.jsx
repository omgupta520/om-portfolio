import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import { fallbackProjects } from "../data/portfolio";
import { api } from "../lib/api";

const Projects = () => {
  const [projects, setProjects] = useState(fallbackProjects);

  useEffect(() => {
    api.getProjects()
      .then((response) => {
        if (response?.data?.length) setProjects(response.data);
      })
      .catch(() => {
        setProjects(fallbackProjects);
      });
  }, []);

  return (
    <section id="projects" className="py-24">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="section-label">Projects</p>
            <h2 className="section-title">Selected work, built with clarity and purpose.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-neutral-500 dark:text-neutral-400">
            Minimal cards, clean tags, and direct links to code or demos.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project._id || project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
