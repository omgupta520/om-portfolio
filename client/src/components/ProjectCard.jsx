import { ExternalLink, Github } from "lucide-react";

const ProjectCard = ({ project }) => {
  return (
    <article className="card card-hover group p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-medium tracking-tight text-neutral-950 dark:text-white">{project.title}</h3>
          <p className="mt-3 text-sm leading-7 text-neutral-500 dark:text-neutral-400">{project.description}</p>
        </div>

        <div className="flex shrink-0 gap-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="rounded-full border border-neutral-200 p-2 text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900" aria-label={`${project.title} GitHub`}>
              <Github size={17} />
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="rounded-full border border-neutral-200 p-2 text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900" aria-label={`${project.title} Live Demo`}>
              <ExternalLink size={17} />
            </a>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {project.tech?.map((tag) => (
          <span key={tag} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600 dark:bg-neutral-900 dark:text-neutral-300">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
};

export default ProjectCard;
